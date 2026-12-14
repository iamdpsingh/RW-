import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import srePkg from 'speech-rule-engine';
const sre = srePkg.default || srePkg;

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(__dirname, 'public');
const NODE_MODULES_DIR = path.join(__dirname, 'node_modules');
const PORT = Number(process.env.PORT || 3000);

let DEFAULT_VOICESTUDIO_URL = process.env.VOICESTUDIO_URL || 'http://127.0.0.1:3900';
let DEFAULT_OPENWHISPR_URL = process.env.OPENWHISPR_ASR_URL || 'http://127.0.0.1:3900/v1/audio/transcriptions';

const IGNORED_DIRS = new Set(['viewer', 'node_modules', '.git', '.gemini', '.vscode', '.idea', 'dist', 'build']);

// Initialize Prof. Volker Sorge's Speech Rule Engine for MathML-to-Speech enrichment
let sreReady = false;
try {
  await sre.setupEngine({ domain: 'clearspeak', style: 'default', locale: 'en' });
  await sre.engineReady();
  sreReady = true;
} catch {
  sreReady = false;
}

const STUDIO_NEURAL_VOICES = [
  { id: 'en-GB-RyanNeural', label: 'Ryan — UK Academic (24kHz Neural)', lang: 'en-GB', provider: 'neural' },
  { id: 'en-GB-SoniaNeural', label: 'Sonia — UK Studio (24kHz Neural)', lang: 'en-GB', provider: 'neural' },
  { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew — Multilingual Studio (24kHz Neural)', lang: 'en-US', provider: 'neural' },
  { id: 'en-IN-NeerjaNeural', label: 'Neerja — India English Academic (24kHz Neural)', lang: 'en-IN', provider: 'neural' },
  { id: 'hi-IN-SwaraNeural', label: 'Swara — Hindi Devanagari (24kHz Neural)', lang: 'hi-IN', provider: 'neural' },
  { id: 'te-IN-ShrutiNeural', label: 'Shruti — Telugu (24kHz Neural)', lang: 'te-IN', provider: 'neural' }
];

// In-memory LRU cache for instant 0ms replay of synthesized neural audio segments
const audioCache = new Map();
const MAX_AUDIO_CACHE = 80;

function cacheAudio(key, buffer, contentType) {
  if (audioCache.size >= MAX_AUDIO_CACHE) {
    const oldest = audioCache.keys().next().value;
    audioCache.delete(oldest);
  }
  audioCache.set(key, { buffer, contentType });
}

// Convert STEM Markdown + LaTeX + MathML into natural spoken technical prose
function prepareStemSpeechText(raw) {
  let t = String(raw || '');

  // 1. Voice explicit <math>...</math> blocks using Volker Sorge's Speech Rule Engine (SRE)
  if (sreReady) {
    t = t.replace(/<math[\s\S]*?<\/math>/gi, (mml) => {
      try {
        return ' ' + sre.toSpeech(mml) + ' ';
      } catch {
        return ' mathematical expression ';
      }
    });
  }

  // 2. Translate common STEM LaTeX patterns into natural professor narration
  t = t
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\\ce\{([^}]+)\}/g, '$1')
    .replace(/\\pu\{([^}]+)\}/g, '$1')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, ' $1 over $2 ')
    .replace(/\\cancelto\{([^{}]+)\}\{([^{}]+)\}/g, ' $2 reduces to $1 ')
    .replace(/\\not\{?([a-zA-Z0-9])\}?/g, ' cancelled $1 ')
    .replace(/\^\{-([0-9]+)\}/g, ' to the negative $1 ')
    .replace(/\^\{([0-9]+)\}/g, ' to the power of $1 ')
    .replace(/\^2\b/g, ' squared ')
    .replace(/\^3\b/g, ' cubed ')
    .replace(/_\{([^{}]+)\}/g, ' sub $1 ')
    .replace(/_([a-zA-Z0-9])\b/g, ' sub $1 ')
    .replace(/\\rightleftharpoons/g, ' is in equilibrium with ')
    .replace(/\\rightarrow|\\to|⟶|→/g, ' yields ')
    .replace(/\\leftrightarrow|↔/g, ' maps bidirectionally to ')
    .replace(/\\implies|\\Rightarrow|⇒/g, ' implies ')
    .replace(/\\le|\\leq|≤/g, ' is less than or equal to ')
    .replace(/\\ge|\\geq|≥/g, ' is greater than or equal to ')
    .replace(/\\neq|≠/g, ' does not equal ')
    .replace(/\\approx|≈/g, ' is approximately ')
    .replace(/\\times|×/g, ' times ')
    .replace(/\\pm|±/g, ' plus or minus ')
    .replace(/\\alpha/g, ' alpha ')
    .replace(/\\beta/g, ' beta ')
    .replace(/\\tau/g, ' tau ')
    .replace(/\\theta/g, ' theta ')
    .replace(/\\lambda/g, ' lambda ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[$`*_#>{}[\]|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return t.slice(0, 2400);
}

async function probeVoiceStudio(baseUrl = DEFAULT_VOICESTUDIO_URL) {
  const cleanUrl = baseUrl.replace(/\/+$/, '');
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 900);
    const res = await fetch(`${cleanUrl}/.well-known/voicestudio-speech`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return { online: false, baseUrl: cleanUrl, voices: [] };
    const info = await res.json().catch(() => ({}));

    // Also probe ElevenLabs-compatible voices list on VoiceStudio (:3900/elevenlabs/v1/voices)
    let voices = [
      { id: 'vs:default', voiceId: 'default', label: 'VoiceStudio — OmniVoice Default (Local)', provider: 'voicestudio' }
    ];
    try {
      const vRes = await fetch(`${cleanUrl}/elevenlabs/v1/voices`);
      if (vRes.ok) {
        const vJson = await vRes.json();
        if (Array.isArray(vJson.voices) && vJson.voices.length > 0) {
          voices = vJson.voices.map((v) => ({
            id: `vs:${v.voice_id || v.name || 'default'}`,
            voiceId: v.voice_id || 'default',
            label: `VoiceStudio — ${v.name || v.voice_id} (Local OmniVoice)`,
            provider: 'voicestudio'
          }));
        }
      }
    } catch {
      // keep default OmniVoice profile
    }
    return { online: true, baseUrl: cleanUrl, protocol: info.protocol || 'voicestudio.speech.v1', voices };
  } catch {
    return { online: false, baseUrl: cleanUrl, voices: [] };
  }
}

async function synthesizeWithVoiceStudio(text, voiceKey, baseUrl = DEFAULT_VOICESTUDIO_URL) {
  const cleanUrl = baseUrl.replace(/\/+$/, '');
  const voiceId = voiceKey.startsWith('vs:') ? voiceKey.slice(3) : voiceKey || 'default';

  // Primary: VoiceStudio OpenAI-compatible /v1/audio/speech (OmniVoice)
  const oaRes = await fetch(`${cleanUrl}/v1/audio/speech`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'omnivoice',
      voice: voiceId,
      input: text,
      response_format: 'mp3'
    })
  });
  if (oaRes.ok) {
    const arr = await oaRes.arrayBuffer();
    return { buffer: Buffer.from(arr), contentType: oaRes.headers.get('content-type') || 'audio/mpeg', engine: 'VoiceStudio OmniVoice (Local)' };
  }

  // Secondary: VoiceStudio ElevenLabs-compatible endpoint
  const elRes = await fetch(`${cleanUrl}/elevenlabs/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2' })
  });
  if (!elRes.ok) throw new Error(`VoiceStudio returned HTTP ${elRes.status}`);
  const arr = await elRes.arrayBuffer();
  return { buffer: Buffer.from(arr), contentType: 'audio/mpeg', engine: 'VoiceStudio ElevenLabs-API (Local)' };
}

async function synthesizeWithNeuralEdge(text, voiceId = 'en-GB-RyanNeural', rate = '+0%') {
  const validVoice = STUDIO_NEURAL_VOICES.some((v) => v.id === voiceId) ? voiceId : 'en-GB-RyanNeural';
  const tts = new MsEdgeTTS();
  await tts.setMetadata(validVoice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text, { rate });
  const chunks = [];
  for await (const chunk of audioStream) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const buffer = Buffer.concat(chunks);
  if (!buffer.length) throw new Error('Empty neural stream');
  return { buffer, contentType: 'audio/mpeg', engine: `24kHz Studio Neural (${validVoice})` };
}

async function synthesizeWithMacSayFallback(text) {
  const tmpFile = path.join(os.tmpdir(), `dossier-tts-${Date.now()}-${Math.random().toString(36).slice(2)}.wav`);
  try {
    await execFileAsync('/usr/bin/say', ['-v', 'Daniel', '-o', tmpFile, '--data-format=LEI16@22050', text]);
    const buffer = await fsp.readFile(tmpFile);
    return { buffer, contentType: 'audio/wav', engine: 'macOS Offline Neural Fallback' };
  } finally {
    fsp.unlink(tmpFile).catch(() => {});
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon'
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()<>!?:;.,/\\|"'@#$%^&+=]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function inferBadge(relPath) {
  const base = path.basename(relPath);
  if (/^00[_-\s]/i.test(base)) return { label: 'Playbook & Profile', color: 'amber' };
  const projMatch = base.match(/^0?([1-4])[_-\s]|project\s*([1-4])/i);
  if (projMatch) {
    const num = projMatch[1] || projMatch[2];
    const colors = { '1': 'indigo', '2': 'emerald', '3': 'sky', '4': 'rose' };
    return { label: `Project ${num}`, color: colors[num] || 'violet' };
  }
  if (/sota|literature/i.test(base)) return { label: 'Global SOTA Review', color: 'violet' };
  if (/audit|example|forensic/i.test(base)) return { label: 'Linear URL Audit', color: 'sky' };
  const dir = path.dirname(relPath);
  if (dir && dir !== '.') return { label: dir, color: 'violet' };
  return { label: 'Research Monograph', color: 'slate' };
}

function humanizeFilename(relPath) {
  return path
    .basename(relPath, '.md')
    .replace(/^\d+[_-\s]+/, '')
    .replace(/[_-]+/g, ' ')
    .trim();
}

function parseMarkdownMetadata(relPath, rawContent, stat) {
  const lines = rawContent.split(/\r?\n/);
  let title = '';
  let subtitle = '';
  const headings = [];
  let inCodeFence = false;
  let mermaidCount = 0;

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      if (!inCodeFence && /mermaid/i.test(fenceMatch[2] || '')) {
        mermaidCount += 1;
      }
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const hMatch = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const cleanText = hMatch[2].replace(/\*\*/g, '').replace(/`/g, '').trim();
      if (level === 1 && !title) {
        title = cleanText;
      } else if (level === 2 && !subtitle) {
        subtitle = cleanText;
      }
      headings.push({
        level,
        text: cleanText,
        slug: slugify(cleanText)
      });
    }
  }

  if (!title) title = humanizeFilename(relPath);

  const words = rawContent
    .replace(/```[\s\S]*?```/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const tableCount = (rawContent.match(/\n\|[-:\s|]+\|\n/g) || []).length;

  return {
    id: relPath,
    filename: path.basename(relPath),
    folder: path.dirname(relPath) === '.' ? '' : path.dirname(relPath),
    title,
    subtitle,
    badge: inferBadge(relPath),
    wordCount: words,
    lineCount: lines.length,
    readingMinutes: Math.max(1, Math.round(words / 210)),
    mermaidCount,
    tableCount,
    headings,
    mtimeMs: stat.mtimeMs,
    updatedAt: stat.mtime.toISOString()
  };
}

async function collectMarkdownPaths(dir, baseDir = dir, results = []) {
  let entries;
  try {
    entries = await fsp.readdir(dir, { withFileTypes: true });
  } catch {
    return results;
  }

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      await collectMarkdownPaths(fullPath, baseDir, results);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      const rel = path.relative(baseDir, fullPath).split(path.sep).join('/');
      results.push({ rel, fullPath });
    }
  }
  return results;
}

async function scanAllDocs() {
  const files = await collectMarkdownPaths(WORKSPACE_ROOT);
  files.sort((a, b) => a.rel.localeCompare(b.rel, undefined, { numeric: true, sensitivity: 'base' }));

  const docs = [];
  for (const file of files) {
    try {
      const [stat, content] = await Promise.all([
        fsp.stat(file.fullPath),
        fsp.readFile(file.fullPath, 'utf8')
      ]);
      docs.push({
        meta: parseMarkdownMetadata(file.rel, content, stat),
        content
      });
    } catch {
      // Skip transient atomic save states
    }
  }
  return docs;
}

function resolveSafeMarkdownPath(relId) {
  if (!relId || typeof relId !== 'string') return null;
  const cleaned = relId.replace(/^\/+/, '');
  if (!cleaned.toLowerCase().endsWith('.md')) return null;
  const resolved = path.resolve(WORKSPACE_ROOT, cleaned);
  if (!resolved.startsWith(WORKSPACE_ROOT + path.sep)) return null;
  const relParts = path.relative(WORKSPACE_ROOT, resolved).split(path.sep);
  if (relParts.some((p) => IGNORED_DIRS.has(p) || p.startsWith('.'))) return null;
  return resolved;
}

function buildSearchSections(doc) {
  const lines = doc.content.split(/\r?\n/);
  const sections = [];
  let currentHeading = doc.meta.title;
  let currentSlug = '';
  let buffer = [];
  let inFence = false;

  const flush = () => {
    const text = buffer
      .join(' ')
      .replace(/[`*#_>|[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (text) {
      sections.push({
        docId: doc.meta.id,
        docTitle: doc.meta.title,
        badge: doc.meta.badge,
        heading: currentHeading,
        slug: currentSlug,
        text
      });
    }
    buffer = [];
  };

  for (const line of lines) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) {
      inFence = !inFence;
      continue;
    }
    const hMatch = !inFence && line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (hMatch) {
      flush();
      currentHeading = hMatch[2].replace(/\*\*/g, '').replace(/`/g, '').trim();
      currentSlug = slugify(currentHeading);
    } else {
      buffer.push(line);
    }
  }
  flush();
  return sections;
}

function sendJson(res, status, payload) {
  const data = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(data);
}

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

async function readJsonBody(req) {
  const buf = await readRawBody(req);
  return JSON.parse(buf.toString('utf8') || '{}');
}

async function serveStaticFile(res, fullPath) {
  try {
    const stat = await fsp.stat(fullPath);
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(fullPath).pipe(res);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
}

// --- Real-Time SSE File Watcher ---
const sseClients = new Set();
let snapshotMap = new Map();
let isCheckingSnapshot = false;

function broadcastSse(payload) {
  const frame = `data: ${JSON.stringify(payload)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(frame);
    } catch {
      sseClients.delete(res);
    }
  }
}

async function buildSnapshot() {
  const files = await collectMarkdownPaths(WORKSPACE_ROOT);
  const next = new Map();
  for (const f of files) {
    try {
      const st = await fsp.stat(f.fullPath);
      next.set(f.rel, `${Math.round(st.mtimeMs)}:${st.size}`);
    } catch {
      // ignore transient atomic write
    }
  }
  return next;
}

async function checkWorkspaceChanges() {
  if (isCheckingSnapshot) return;
  isCheckingSnapshot = true;
  try {
    const next = await buildSnapshot();
    const added = [];
    const modified = [];
    const removed = [];

    for (const [rel, sig] of next.entries()) {
      if (!snapshotMap.has(rel)) added.push(rel);
      else if (snapshotMap.get(rel) !== sig) modified.push(rel);
    }
    for (const rel of snapshotMap.keys()) {
      if (!next.has(rel)) removed.push(rel);
    }

    if (added.length || modified.length || removed.length) {
      snapshotMap = next;
      broadcastSse({
        type: 'fs-change',
        added,
        modified,
        removed,
        timestamp: new Date().toISOString()
      });
    }
  } finally {
    isCheckingSnapshot = false;
  }
}

snapshotMap = await buildSnapshot();
setInterval(checkWorkspaceChanges, 600);

try {
  fs.watch(WORKSPACE_ROOT, { persistent: false }, (_eventType, filename) => {
    if (!filename || filename.endsWith('.md') || !filename.includes('.')) {
      setTimeout(checkWorkspaceChanges, 80);
    }
  });
} catch {
  // Polling handles mounted /Volumes cleanly
}

setInterval(() => {
  for (const res of sseClients) {
    try {
      res.write(': heartbeat\n\n');
    } catch {
      sseClients.delete(res);
    }
  }
}, 20000);

const VENDOR_MAP = {
  '/vendor/marked.js': path.join(NODE_MODULES_DIR, 'marked', 'lib', 'marked.umd.js'),
  '/vendor/katex.js': path.join(NODE_MODULES_DIR, 'katex', 'dist', 'katex.min.js'),
  '/vendor/katex.css': path.join(NODE_MODULES_DIR, 'katex', 'dist', 'katex.min.css'),
  '/vendor/mermaid.js': path.join(NODE_MODULES_DIR, 'mermaid', 'dist', 'mermaid.min.js'),
  '/vendor/hljs.css': path.join(NODE_MODULES_DIR, 'highlight.js', 'styles', 'github-dark.min.css')
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  // 1. SSE live-reload endpoint
  if (req.method === 'GET' && pathname === '/api/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no'
    });
    res.write(`data: ${JSON.stringify({ type: 'connected', docCount: snapshotMap.size })}\n\n`);
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  // 2. VoiceStudio + OpenWhispr + Neural TTS Discovery Endpoint
  if (req.method === 'GET' && pathname === '/api/voice/status') {
    const customVsUrl = url.searchParams.get('voicestudioUrl') || DEFAULT_VOICESTUDIO_URL;
    const vs = await probeVoiceStudio(customVsUrl);
    return sendJson(res, 200, {
      sreEnabled: sreReady,
      voicestudio: vs,
      openwhisprUrl: DEFAULT_OPENWHISPR_URL,
      voices: [...vs.voices, ...STUDIO_NEURAL_VOICES]
    });
  }

  // 3. Neural Speech Synthesis Endpoint (VoiceStudio OmniVoice -> 24kHz Studio Neural -> macOS Offline Fallback)
  if (req.method === 'POST' && pathname === '/api/voice/speak') {
    try {
      const body = await readJsonBody(req);
      const cleanText = prepareStemSpeechText(body.text || '');
      if (!cleanText) return sendJson(res, 400, { error: 'No speakable text in segment.' });

      const voice = body.voice || 'en-GB-RyanNeural';
      const vsUrl = body.voicestudioUrl || DEFAULT_VOICESTUDIO_URL;
      const rate = body.rate || '+0%';
      const cacheKey = crypto.createHash('sha1').update(`${voice}|${rate}|${vsUrl}|${cleanText}`).digest('hex');

      if (audioCache.has(cacheKey)) {
        const cached = audioCache.get(cacheKey);
        res.writeHead(200, {
          'Content-Type': cached.contentType,
          'Content-Length': cached.buffer.length,
          'X-Voice-Engine': 'Cached-Neural',
          'Cache-Control': 'no-store'
        });
        res.end(cached.buffer);
        return;
      }

      let result;
      if (voice.startsWith('vs:')) {
        try {
          result = await synthesizeWithVoiceStudio(cleanText, voice, vsUrl);
        } catch {
          result = await synthesizeWithNeuralEdge(cleanText, 'en-GB-RyanNeural', rate);
        }
      } else {
        try {
          result = await synthesizeWithNeuralEdge(cleanText, voice, rate);
        } catch {
          result = await synthesizeWithMacSayFallback(cleanText);
        }
      }

      cacheAudio(cacheKey, result.buffer, result.contentType);
      res.writeHead(200, {
        'Content-Type': result.contentType,
        'Content-Length': result.buffer.length,
        'X-Voice-Engine': result.engine,
        'Cache-Control': 'no-store'
      });
      res.end(result.buffer);
      return;
    } catch (err) {
      return sendJson(res, 500, { error: err.message || 'Neural speech synthesis failed.' });
    }
  }

  // 4. OpenWhispr / VoiceStudio Local Whisper/Parakeet Audio Transcription Proxy
  if (req.method === 'POST' && pathname === '/api/voice/transcribe') {
    try {
      const audioBytes = await readRawBody(req);
      const targetAsrUrl = url.searchParams.get('asrUrl') || DEFAULT_OPENWHISPR_URL;
      const mime = req.headers['content-type'] || 'audio/webm';
      const ext = mime.includes('wav') ? 'wav' : 'webm';

      const form = new FormData();
      form.append('file', new Blob([audioBytes], { type: mime }), `dictation.${ext}`);
      form.append('model', 'whisper-1');

      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      const asrRes = await fetch(targetAsrUrl, { method: 'POST', body: form, signal: ctrl.signal });
      clearTimeout(timer);

      if (!asrRes.ok) {
        return sendJson(res, 502, {
          localOffline: true,
          error: `Local ASR server at ${targetAsrUrl} not reachable (HTTP ${asrRes.status}).`
        });
      }
      const data = await asrRes.json();
      return sendJson(res, 200, {
        text: data.text || '',
        engine: 'Local Whisper / Parakeet (VoiceStudio / OpenWhispr)'
      });
    } catch {
      return sendJson(res, 502, {
        localOffline: true,
        error: 'Local VoiceStudio/OpenWhispr ASR daemon (:3900) not active; using live browser speech stream.'
      });
    }
  }

  // 5. List all .md documents dynamically
  if (req.method === 'GET' && pathname === '/api/docs') {
    const docs = await scanAllDocs();
    const metas = docs.map((d) => d.meta);
    const totals = metas.reduce(
      (acc, m) => {
        acc.words += m.wordCount;
        acc.lines += m.lineCount;
        acc.diagrams += m.mermaidCount;
        acc.tables += m.tableCount;
        acc.minutes += m.readingMinutes;
        return acc;
      },
      { docs: metas.length, words: 0, lines: 0, diagrams: 0, tables: 0, minutes: 0 }
    );
    return sendJson(res, 200, {
      workspaceRoot: WORKSPACE_ROOT,
      totals,
      docs: metas
    });
  }

  // 6. Full-text search index across all .md files
  if (req.method === 'GET' && pathname === '/api/search') {
    const docs = await scanAllDocs();
    const sections = docs.flatMap(buildSearchSections);
    return sendJson(res, 200, { sections });
  }

  // 7. Read single .md document
  if (req.method === 'GET' && pathname === '/api/doc') {
    const id = url.searchParams.get('id') || '';
    const fullPath = resolveSafeMarkdownPath(id);
    if (!fullPath) return sendJson(res, 400, { error: 'Invalid markdown document path.' });
    try {
      const [stat, content] = await Promise.all([
        fsp.stat(fullPath),
        fsp.readFile(fullPath, 'utf8')
      ]);
      const rel = path.relative(WORKSPACE_ROOT, fullPath).split(path.sep).join('/');
      return sendJson(res, 200, {
        meta: parseMarkdownMetadata(rel, content, stat),
        content
      });
    } catch {
      return sendJson(res, 404, { error: 'Document not found.' });
    }
  }

  // 8. Save or create a .md document directly in workspace
  if ((req.method === 'PUT' || req.method === 'POST') && pathname === '/api/doc') {
    try {
      const body = await readJsonBody(req);
      let rawId = (body.id || '').trim();
      if (!rawId) return sendJson(res, 400, { error: 'Filename is required.' });
      if (!rawId.toLowerCase().endsWith('.md')) rawId += '.md';
      const fullPath = resolveSafeMarkdownPath(rawId);
      if (!fullPath) return sendJson(res, 400, { error: 'Unsafe or invalid .md path.' });

      if (req.method === 'POST') {
        try {
          await fsp.access(fullPath);
          return sendJson(res, 409, { error: 'A markdown file with that name already exists.' });
        } catch {
          // ok
        }
      }

      await fsp.mkdir(path.dirname(fullPath), { recursive: true });
      await fsp.writeFile(fullPath, String(body.content ?? ''), 'utf8');
      await checkWorkspaceChanges();

      const stat = await fsp.stat(fullPath);
      const rel = path.relative(WORKSPACE_ROOT, fullPath).split(path.sep).join('/');
      return sendJson(res, 200, {
        ok: true,
        meta: parseMarkdownMetadata(rel, String(body.content ?? ''), stat)
      });
    } catch (err) {
      return sendJson(res, 500, { error: err.message || 'Failed to write document.' });
    }
  }

  // 9. Local vendor assets
  if (VENDOR_MAP[pathname]) {
    return serveStaticFile(res, VENDOR_MAP[pathname]);
  }
  if (pathname.startsWith('/vendor/fonts/')) {
    const fontName = path.basename(pathname);
    return serveStaticFile(res, path.join(NODE_MODULES_DIR, 'katex', 'dist', 'fonts', fontName));
  }
  if (pathname.startsWith('/vendor/chunks/') || pathname.endsWith('.mjs')) {
    const relVendor = pathname.replace(/^\/vendor\//, '');
    const candidate = path.resolve(NODE_MODULES_DIR, 'mermaid', 'dist', relVendor);
    if (candidate.startsWith(path.join(NODE_MODULES_DIR, 'mermaid', 'dist'))) {
      return serveStaticFile(res, candidate);
    }
  }

  // 10. Public static files
  const staticTarget = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolvedPublic = path.resolve(PUBLIC_DIR, staticTarget);
  if (resolvedPublic.startsWith(PUBLIC_DIR)) {
    try {
      const st = await fsp.stat(resolvedPublic);
      if (st.isFile()) return serveStaticFile(res, resolvedPublic);
    } catch {
      // fall through
    }
  }

  return serveStaticFile(res, path.join(PUBLIC_DIR, 'index.html'));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Research & Pitch Portal live at http://localhost:${PORT}`);
  console.log(`Speech Rule Engine (SRE) initialized: ${sreReady}`);
  console.log(`Watching workspace markdown files in: ${WORKSPACE_ROOT}`);
});
