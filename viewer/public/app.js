/* ==========================================================================
   Research Dossier & Executive Presentation Deck — Client Runtime
   3 Modes: Editorial Index | Monograph Document | 16:9 Keynote Presentation
   3 Themes: Deep Dark (Default) | WCAG High Contrast | Editorial Light
   ========================================================================== */

const VALID_THEMES = new Set(['dark', 'contrast', 'light']);
const savedTheme = localStorage.getItem('dossierTheme');

const state = {
  docs: [],
  totals: { docs: 0, words: 0, lines: 0, diagrams: 0, tables: 0, minutes: 0 },
  workspaceRoot: '',
  mode: 'index', // 'index' | 'document' | 'slides'
  activeDocId: null,
  activeDocMeta: null,
  activeDocRaw: '',
  slides: [],
  slideIdx: 0,
  searchSections: null,
  theme: VALID_THEMES.has(savedTheme) ? savedTheme : 'dark',
  fontScale: Number(localStorage.getItem('dossierScale') || 1),
  diagramZoom: 1,
  speaking: false,
  paused: false,
  speechQueue: [],
  speechIdx: 0,
  speechSessionId: 0,
  audioPlayer: null,
  selectedVoice: localStorage.getItem('dossierVoice') || 'en-GB-RyanNeural',
  voicestudioUrl: localStorage.getItem('voicestudioUrl') || 'http://127.0.0.1:3900',
  playbackRate: 1,
  recording: false,
  mediaRecorder: null,
  speechRecog: null,
  editorMode: 'edit'
};

const el = {
  grid: document.getElementById('workspace-grid'),
  leftRail: document.getElementById('left-rail'),
  rightRail: document.getElementById('right-rail'),
  sidebarToggle: document.getElementById('sidebar-toggle'),
  brandHome: document.getElementById('brand-home'),
  headerContextTitle: document.getElementById('header-context-title'),
  segBtns: Array.from(document.querySelectorAll('.seg-btn')),
  themeChips: Array.from(document.querySelectorAll('[data-set-theme]')),
  syncIndicator: document.getElementById('sync-indicator'),
  syncText: document.getElementById('sync-text'),
  railDocCount: document.getElementById('rail-doc-count'),
  railDocList: document.getElementById('rail-doc-list'),
  railNewDoc: document.getElementById('rail-new-doc'),
  workspacePath: document.getElementById('workspace-path-display'),

  // Views
  viewIndex: document.getElementById('view-index'),
  editorialMetaBar: document.getElementById('editorial-meta-bar'),
  dossierRows: document.getElementById('dossier-rows'),

  viewDocument: document.getElementById('view-document'),
  docSheetHeader: document.getElementById('doc-sheet-header'),
  markdownBody: document.getElementById('markdown-body'),
  docSheetFooter: document.getElementById('doc-sheet-footer'),
  tocList: document.getElementById('toc-list'),

  viewSlides: document.getElementById('view-slides'),
  slideDocKicker: document.getElementById('slide-doc-kicker'),
  slideCounter: document.getElementById('slide-counter'),
  slideContent: document.getElementById('slide-content'),
  deckDocSwitcher: document.getElementById('deck-doc-switcher'),
  deckDots: document.getElementById('deck-dots'),
  slidePrev: document.getElementById('slide-prev'),
  slideNext: document.getElementById('slide-next'),
  deckFullscreen: document.getElementById('deck-fullscreen'),

  // Popover & Toolbar
  narrateTopBtn: document.getElementById('narrate-top-btn'),
  narrateTopLabel: document.getElementById('narrate-top-label'),
  micTopBtn: document.getElementById('mic-top-btn'),
  micTopLabel: document.getElementById('mic-top-label'),
  displayMenuBtn: document.getElementById('display-menu-btn'),
  displayPopover: document.getElementById('display-popover'),
  voicePersonaSelect: document.getElementById('voice-persona-select'),
  voicestudioUrlInput: document.getElementById('voicestudio-url-input'),
  voiceEngineBadge: document.getElementById('voice-engine-badge'),
  fontDec: document.getElementById('font-dec'),
  fontInc: document.getElementById('font-inc'),
  fontScaleReadout: document.getElementById('font-scale-readout'),
  ttsBtn: document.getElementById('tts-btn'),
  fullscreenBtn: document.getElementById('fullscreen-btn'),

  // Voice Dock
  voiceDock: document.getElementById('voice-dock'),
  voiceDockEngine: document.getElementById('voice-dock-engine'),
  voiceDockCaption: document.getElementById('voice-dock-caption'),
  voicePrevSeg: document.getElementById('voice-prev-seg'),
  voicePlayPause: document.getElementById('voice-play-pause'),
  voiceNextSeg: document.getElementById('voice-next-seg'),
  voiceRateSelect: document.getElementById('voice-rate-select'),
  voiceStopBtn: document.getElementById('voice-stop-btn'),

  // Search
  openSearchBtn: document.getElementById('open-search-btn'),
  searchModal: document.getElementById('search-modal'),
  searchInput: document.getElementById('search-input'),
  searchResults: document.getElementById('search-results'),
  closeSearchBtn: document.getElementById('close-search-btn'),

  // Editor
  editCurrentBtn: document.getElementById('edit-current-btn'),
  editBtnLabel: document.getElementById('edit-btn-label'),
  editorModal: document.getElementById('editor-modal'),
  editorModalTitle: document.getElementById('editor-modal-title'),
  editorFilename: document.getElementById('editor-filename'),
  editorTextarea: document.getElementById('editor-textarea'),
  editorDictateBtn: document.getElementById('editor-dictate-btn'),
  cancelEditorBtn: document.getElementById('cancel-editor-btn'),
  saveEditorBtn: document.getElementById('save-editor-btn'),

  // Schematic Lightbox
  diagramModal: document.getElementById('diagram-modal'),
  diagramCanvas: document.getElementById('diagram-modal-canvas'),
  diagZoomIn: document.getElementById('diag-zoom-in'),
  diagZoomOut: document.getElementById('diag-zoom-out'),
  diagZoomReset: document.getElementById('diag-zoom-reset'),
  closeDiagramBtn: document.getElementById('close-diagram-btn'),

  toastRegion: document.getElementById('toast-region')
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[`*_~[\]()<>!?:;.,/\\|"'@#$%^&+=]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function formatIndexNum(idx, filename = '') {
  const m = filename.match(/^(\d{2})[_-\s]/);
  if (m) return m[1];
  return String(idx).padStart(2, '0');
}

function notify(msg) {
  const note = document.createElement('div');
  note.className = 'toast-note';
  note.textContent = msg;
  el.toastRegion.appendChild(note);
  setTimeout(() => note.remove(), 2800);
}

// --- Custom Architectural Mermaid Theme Configuration (Zero Default Cartoon Colors) ---
function configureMermaidForTheme(theme) {
  if (!window.mermaid) return;

  const palettes = {
    dark: {
      background: '#070708',
      primaryColor: '#161619',
      primaryTextColor: '#f4f4f5',
      primaryBorderColor: '#52525b',
      lineColor: '#a1a1aa',
      secondaryColor: '#0e0e10',
      tertiaryColor: '#121215',
      clusterBkg: '#0e0e10',
      clusterBorder: '#3f3f46',
      edgeLabelBackground: '#161619'
    },
    contrast: {
      background: '#000000',
      primaryColor: '#0a0a0a',
      primaryTextColor: '#ffffff',
      primaryBorderColor: '#facc15',
      lineColor: '#facc15',
      secondaryColor: '#000000',
      tertiaryColor: '#000000',
      clusterBkg: '#000000',
      clusterBorder: '#ffffff',
      edgeLabelBackground: '#000000'
    },
    light: {
      background: '#f6f5f1',
      primaryColor: '#ffffff',
      primaryTextColor: '#141413',
      primaryBorderColor: '#141413',
      lineColor: '#57534e',
      secondaryColor: '#efeee8',
      tertiaryColor: '#f6f5f1',
      clusterBkg: '#efeee8',
      clusterBorder: '#a8a29e',
      edgeLabelBackground: '#f6f5f1'
    }
  };

  const vars = palettes[theme] || palettes.dark;

  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    flowchart: { htmlLabels: true, curve: 'linear', padding: 14 },
    themeVariables: {
      fontFamily: '"Inter", -apple-system, sans-serif',
      fontSize: '13px',
      ...vars
    }
  });
}

function setTheme(theme) {
  if (!VALID_THEMES.has(theme)) theme = 'dark';
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('dossierTheme', theme);

  el.themeChips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.setTheme === theme);
  });

  configureMermaidForTheme(theme);

  if (state.mode === 'document' && state.activeDocRaw) {
    renderDocumentSheet({ preserveScroll: true });
  } else if (state.mode === 'slides' && state.slides.length) {
    renderCurrentSlide();
  }
}

function setFontScale(next) {
  state.fontScale = Math.min(1.35, Math.max(0.85, Number(next.toFixed(2))));
  document.documentElement.style.setProperty('--doc-scale', String(state.fontScale));
  el.fontScaleReadout.textContent = `${Math.round(state.fontScale * 100)}%`;
  localStorage.setItem('dossierScale', String(state.fontScale));
}

// --- Rich Markdown -> HTML + KaTeX + Mermaid Compiler ---
let mermaidUidCounter = 0;

function compileMarkdownFragment(rawMd) {
  const codeBlocks = [];
  const mermaidBlocks = [];
  const inlineCodes = [];
  const mathDisplays = [];
  const mathInlines = [];

  // 1. Protect fenced code blocks
  let text = rawMd.replace(/^([ \t]*)(`{3,}|~{3,})([^\n]*)\n([\s\S]*?)\n\1\2[ \t]*$/gm, (_m, _ind, _fence, info, body) => {
    const lang = (info || '').trim().split(/\s+/)[0].toLowerCase();
    if (lang === 'mermaid') {
      const idx = mermaidBlocks.push(body.trim()) - 1;
      return `\n\n@@MERMAIDBLOCK_${idx}@@\n\n`;
    }
    const idx = codeBlocks.push({ lang: lang || 'text', code: body }) - 1;
    return `\n\n@@CODEBLOCK_${idx}@@\n\n`;
  });

  // 2. Protect inline code spans (`...`) before math & tables
  text = text.replace(/(`+)([^`\n]+?)\1/g, (_m, _ticks, code) => {
    const idx = inlineCodes.push(code) - 1;
    return `@@INLINECODE_${idx}@@`;
  });

  const renderKatex = (tex, displayMode) => {
    const cleaned = tex.trim();
    if (!window.katex) return `<code>${escapeHtml(cleaned)}</code>`;
    try {
      return window.katex.renderToString(cleaned, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: true
      });
    } catch {
      return `<code>${escapeHtml(cleaned)}</code>`;
    }
  };

  // 3. Protect Display Math
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_m, tex) => {
    const idx = mathDisplays.push(renderKatex(tex, true)) - 1;
    return `\n\n@@MATHDISPLAY_${idx}@@\n\n`;
  });
  text = text.replace(/\\\[([\s\S]+?)\\\]/g, (_m, tex) => {
    const idx = mathDisplays.push(renderKatex(tex, true)) - 1;
    return `\n\n@@MATHDISPLAY_${idx}@@\n\n`;
  });

  // 4. Protect Inline Math
  text = text.replace(/\\\(([^\n]+?)\\\)/g, (_m, tex) => {
    const idx = mathInlines.push(renderKatex(tex, false)) - 1;
    return `@@MATHINLINE_${idx}@@`;
  });
  text = text.replace(/(?<!\\)\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g, (_m, tex) => {
    if (/^\d[\d,.]*$/.test(tex)) return _m;
    const idx = mathInlines.push(renderKatex(tex, false)) - 1;
    return `@@MATHINLINE_${idx}@@`;
  });
  text = text.replace(/\\\$/g, '$');

  // 5. GFM Markdown Parse
  let html = window.marked ? window.marked.parse(text, { gfm: true, breaks: false }) : escapeHtml(text);

  // 6. Restore placeholders
  html = html.replace(/<p>\s*@@MERMAIDBLOCK_(\d+)@@\s*<\/p>|@@MERMAIDBLOCK_(\d+)@@/g, (_m, a, b) => {
    const idx = Number(a ?? b);
    const encoded = encodeURIComponent(mermaidBlocks[idx] || '');
    return `
      <figure class="schematic-figure" data-mermaid-idx="${idx}" data-mermaid-src="${encoded}">
        <div class="schematic-bar">
          <span>FIG. ARCHITECTURE SCHEMATIC</span>
          <div class="schematic-bar-btns">
            <button type="button" class="schematic-btn mmd-copy-btn" data-src="${encoded}">Copy Source</button>
            <button type="button" class="schematic-btn mmd-zoom-btn">Inspect Fullscreen</button>
          </div>
        </div>
        <div class="schematic-render" data-mmd-slot="${idx}">Rendering schematic…</div>
      </figure>
    `;
  });

  html = html.replace(/<p>\s*@@CODEBLOCK_(\d+)@@\s*<\/p>|@@CODEBLOCK_(\d+)@@/g, (_m, a, b) => {
    const idx = Number(a ?? b);
    const block = codeBlocks[idx] || { lang: 'text', code: '' };
    const encoded = encodeURIComponent(block.code);
    return `
      <div class="code-figure">
        <div class="code-figure-head">
          <span>${escapeHtml(block.lang.toUpperCase())}</span>
          <button type="button" class="mini-action-btn code-copy-btn" data-src="${encoded}">Copy</button>
        </div>
        <pre><code>${escapeHtml(block.code)}</code></pre>
      </div>
    `;
  });

  html = html.replace(/<p>\s*@@MATHDISPLAY_(\d+)@@\s*<\/p>|@@MATHDISPLAY_(\d+)@@/g, (_m, a, b) => {
    const idx = Number(a ?? b);
    return `<div class="math-block">${mathDisplays[idx] || ''}</div>`;
  });

  html = html.replace(/@@MATHINLINE_(\d+)@@/g, (_m, idx) => mathInlines[Number(idx)] || '');
  html = html.replace(/@@INLINECODE_(\d+)@@/g, (_m, idx) => `<code>${escapeHtml(inlineCodes[Number(idx)] || '')}</code>`);

  return { html, mermaidBlocks };
}

async function hydrateRenderedContainer(container, mermaidBlocks) {
  // Wrap tables in clean scroll wrapper
  container.querySelectorAll('table').forEach((tbl) => {
    if (!tbl.parentElement.classList.contains('table-scroll')) {
      const wrap = document.createElement('div');
      wrap.className = 'table-scroll';
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    }
  });

  // Transform GitHub alerts (> [!IMPORTANT])
  container.querySelectorAll('blockquote').forEach((bq) => {
    const firstP = bq.querySelector('p');
    if (!firstP) return;
    const match = firstP.innerHTML.match(/^\s*\[!(IMPORTANT|TIP|NOTE|WARNING|CAUTION)\]\s*(?:<br\s*\/?>)?\s*/i);
    if (match) {
      const kind = match[1];
      firstP.innerHTML = firstP.innerHTML.slice(match[0].length);
      const callout = document.createElement('div');
      callout.className = 'editorial-callout';
      callout.setAttribute('role', 'note');
      callout.innerHTML = `<div class="editorial-callout-kicker">${kind}</div>${bq.innerHTML}`;
      bq.replaceWith(callout);
    }
  });

  // Copy buttons
  container.querySelectorAll('.code-copy-btn, .mmd-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const raw = decodeURIComponent(btn.dataset.src || '');
      await navigator.clipboard.writeText(raw);
      const prev = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = prev; }, 1200);
    });
  });

  // Cross-document .md links
  container.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const mdMatch = decodeURIComponent(href).match(/([^/\\]+\.md)(?:#(.+))?$/i);
    if (mdMatch) {
      const targetDoc = state.docs.find(
        (d) => d.filename.toLowerCase() === mdMatch[1].toLowerCase() || d.id.toLowerCase() === mdMatch[1].toLowerCase()
      );
      if (targetDoc) {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          loadAndOpenDocument(targetDoc.id, { mode: 'document', sectionSlug: mdMatch[2] || '' });
        });
      }
    }
  });

  // Render Mermaid diagrams with architectural theme
  if (window.mermaid && mermaidBlocks.length > 0) {
    for (let i = 0; i < mermaidBlocks.length; i++) {
      const slot = container.querySelector(`[data-mmd-slot="${i}"]`);
      if (!slot) continue;
      try {
        mermaidUidCounter += 1;
        const safeMermaid = mermaidBlocks[i]
          .replace(/`([^`\n]+)`/g, "'$1'")
          .replace(/<(?!\/?br\b)([a-zA-Z][^>\n]*)>/g, '&lt;$1&gt;');
        const { svg } = await window.mermaid.render(`mmd-arch-${mermaidUidCounter}`, safeMermaid);
        slot.innerHTML = svg;
      } catch (err) {
        slot.innerHTML = `<pre style="font-size:12px;color:var(--accent);">${escapeHtml(mermaidBlocks[i])}</pre>`;
      }
    }
  }

  // Wire Schematic Lightbox
  container.querySelectorAll('.mmd-zoom-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fig = btn.closest('.schematic-figure');
      const svg = fig?.querySelector('.schematic-render svg');
      if (!svg) return;
      state.diagramZoom = 1;
      el.diagramCanvas.innerHTML = svg.outerHTML;
      el.diagramModal.hidden = false;
      applySchematicZoom();
    });
  });
}

// --- Compile Any Markdown File into Presentation Slides Automatically ---
function buildSlidesFromMarkdown(meta, rawMd) {
  const lines = rawMd.split(/\r?\n/);
  const slides = [];
  const docIdx = state.docs.findIndex((d) => d.id === meta.id);
  const numStr = formatIndexNum(docIdx >= 0 ? docIdx : 0, meta.filename);

  // Slide 1: Executive Title Slide
  slides.push({
    type: 'cover',
    kicker: `MONOGRAPH ${numStr}  ·  ${meta.badge.label.toUpperCase()}`,
    title: meta.title,
    subtitle: meta.subtitle || 'System Architecture, Deep Research & Implementation Specification',
    meta
  });

  // Partition body into clean presentation slides by ## and long ### blocks
  let currentH2 = '';
  let chunkLines = [];
  let inFence = false;

  const flushChunk = (headingTitle) => {
    const body = chunkLines
      .join('\n')
      .replace(/^\s*---+\s*$/gm, '')
      .trim();
    chunkLines = [];
    if (!body) return;
    slides.push({
      type: 'content',
      kicker: `${meta.title}`,
      sectionTitle: headingTitle,
      markdown: body
    });
  };

  let activeSlideHeading = '';
  for (const line of lines) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) {
      inFence = !inFence;
      chunkLines.push(line);
      continue;
    }
    if (!inFence) {
      // Skip top H1 and immediate subtitle H2 already on cover slide
      if (/^#\s+/.test(line)) continue;
      if (/^##\s+Proposed System Name:/i.test(line)) continue;

      const h2Match = line.match(/^##\s+(.+?)\s*$/);
      if (h2Match) {
        flushChunk(activeSlideHeading || currentH2);
        currentH2 = h2Match[1].replace(/\*\*/g, '').trim();
        activeSlideHeading = currentH2;
        chunkLines.push(`## ${currentH2}`);
        continue;
      }

      // Split into sub-slide on ### when current slide already has substantial content (>14 non-empty lines)
      const h3Match = line.match(/^###\s+(.+?)\s*$/);
      const nonEmptyCount = chunkLines.filter((l) => l.trim().length > 0).length;
      if (h3Match && nonEmptyCount > 14) {
        flushChunk(activeSlideHeading || currentH2);
        const subTitle = h3Match[1].replace(/\*\*/g, '').trim();
        activeSlideHeading = currentH2 ? `${currentH2} — ${subTitle}` : subTitle;
        chunkLines.push(`## ${subTitle}`);
        continue;
      }
    }
    chunkLines.push(line);
  }
  flushChunk(activeSlideHeading || currentH2);

  return slides;
}

async function renderCurrentSlide() {
  if (!state.slides.length) return;
  state.slideIdx = Math.max(0, Math.min(state.slides.length - 1, state.slideIdx));
  const slide = state.slides[state.slideIdx];
  const total = state.slides.length;

  el.slideDocKicker.textContent = slide.kicker || '';
  el.slideCounter.textContent = `${String(state.slideIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  if (slide.type === 'cover') {
    el.slideContent.innerHTML = `
      <div class="slide-cover">
        <div class="slide-cover-num">${escapeHtml(slide.kicker)}</div>
        <h1>${escapeHtml(slide.title)}</h1>
        <p class="slide-cover-sub">${escapeHtml(slide.subtitle)}</p>
        <div class="slide-cover-meta">
          <span>SOURCE: ${escapeHtml(slide.meta.id)}</span>
          <span>${slide.meta.wordCount.toLocaleString()} WORDS</span>
          <span>${total} SLIDES</span>
          <span>USE ← / → KEYS TO PRESENT</span>
        </div>
      </div>
    `;
  } else {
    const { html, mermaidBlocks } = compileMarkdownFragment(slide.markdown);
    el.slideContent.innerHTML = html;
    await hydrateRenderedContainer(el.slideContent, mermaidBlocks);
    el.slideContent.scrollTop = 0;
  }

  // Update slide progress rail
  el.deckDots.innerHTML = state.slides
    .map(
      (s, idx) =>
        `<button type="button" class="deck-dot ${idx === state.slideIdx ? 'active' : ''}" data-slide="${idx}" title="Slide ${idx + 1}: ${escapeHtml(s.sectionTitle || s.title || '')}" aria-label="Slide ${idx + 1}"></button>`
    )
    .join('');

  el.deckDots.querySelectorAll('.deck-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.slideIdx = Number(dot.dataset.slide);
      renderCurrentSlide();
    });
  });

  el.slidePrev.disabled = state.slideIdx === 0;
  el.slideNext.disabled = state.slideIdx === total - 1;
}

// --- Mode Switching: Index | Document | Presentation ---
async function switchViewMode(mode) {
  stopSpeech();

  // If entering Document or Slides mode without an active doc, load the first doc
  if ((mode === 'document' || mode === 'slides') && !state.activeDocId && state.docs.length > 0) {
    await loadAndOpenDocument(state.docs[0].id, { mode });
    return;
  }

  state.mode = mode;
  el.segBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === mode));

  el.grid.classList.remove('mode-index', 'mode-document', 'mode-slides');
  el.grid.classList.add(`mode-${mode}`);

  el.viewIndex.hidden = mode !== 'index';
  el.viewDocument.hidden = mode !== 'document';
  el.viewSlides.hidden = mode !== 'slides';

  if (mode === 'index') {
    el.rightRail.hidden = true;
    el.headerContextTitle.textContent = 'STEM Accessibility Research';
    el.editBtnLabel.textContent = 'New .md';
    history.replaceState(null, '', '#overview');
  } else if (mode === 'document') {
    el.headerContextTitle.textContent = state.activeDocMeta?.title || 'Document';
    el.editBtnLabel.textContent = 'Edit .md';
    await renderDocumentSheet({ preserveScroll: false });
    history.replaceState(null, '', `#mode=document&doc=${encodeURIComponent(state.activeDocId)}`);
  } else if (mode === 'slides') {
    el.rightRail.hidden = true;
    el.headerContextTitle.textContent = state.activeDocMeta?.title || 'Presentation';
    el.editBtnLabel.textContent = 'Edit .md';
    state.slides = buildSlidesFromMarkdown(state.activeDocMeta, state.activeDocRaw);
    populateDeckSwitcher();
    await renderCurrentSlide();
    history.replaceState(null, '', `#mode=slides&doc=${encodeURIComponent(state.activeDocId)}`);
  }

  renderLeftRail();
}

function populateDeckSwitcher() {
  el.deckDocSwitcher.innerHTML = state.docs
    .map((d, i) => {
      const num = formatIndexNum(i, d.filename);
      return `<option value="${escapeHtml(d.id)}" ${d.id === state.activeDocId ? 'selected' : ''}>${num} — ${escapeHtml(d.title)}</option>`;
    })
    .join('');
}

// --- Document Sheet Renderer ---
async function renderDocumentSheet({ preserveScroll = false, targetSlug = '' } = {}) {
  if (!state.activeDocMeta) return;
  const prevY = window.scrollY;
  const meta = state.activeDocMeta;
  const docIdx = state.docs.findIndex((d) => d.id === meta.id);
  const num = formatIndexNum(docIdx >= 0 ? docIdx : 0, meta.filename);
  const savedTime = new Date(meta.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  el.docSheetHeader.innerHTML = `
    <div class="sheet-eyebrow">
      <span class="sheet-tag">MONOGRAPH ${num} · ${escapeHtml(meta.badge.label)}</span>
      <div class="sheet-actions-inline">
        <span>${meta.wordCount.toLocaleString()} words · ${meta.readingMinutes} min</span>
        <span>·</span>
        <span>Updated ${escapeHtml(savedTime)}</span>
        <span>·</span>
        <button type="button" id="inline-present-btn" class="inline-link-btn">Launch Slide Deck →</button>
      </div>
    </div>
    <div style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);">${escapeHtml(meta.id)}</div>
  `;

  document.getElementById('inline-present-btn')?.addEventListener('click', () => {
    state.slideIdx = 0;
    switchViewMode('slides');
  });

  const { html, mermaidBlocks } = compileMarkdownFragment(state.activeDocRaw);
  el.markdownBody.innerHTML = html;
  await hydrateRenderedContainer(el.markdownBody, mermaidBlocks);

  // Heading IDs & Right-Rail Outline
  const slugCounts = new Map();
  const outline = [];
  el.markdownBody.querySelectorAll('h1, h2, h3, h4').forEach((h) => {
    const lvl = Number(h.tagName.slice(1));
    let slug = slugify(h.textContent || '');
    const c = slugCounts.get(slug) || 0;
    slugCounts.set(slug, c + 1);
    if (c > 0) slug = `${slug}-${c}`;
    h.id = slug;
    if (lvl === 2 || lvl === 3) {
      outline.push({ level: lvl, text: h.textContent.trim(), slug });
    }
  });
  renderRightOutline(outline);
  renderSheetFooterNav(meta.id);

  if (targetSlug) {
    document.getElementById(targetSlug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (preserveScroll) {
    window.scrollTo({ top: prevY, behavior: 'instant' });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function renderRightOutline(outline) {
  if (!outline.length || state.mode !== 'document') {
    el.rightRail.hidden = true;
    el.grid.classList.add('no-outline');
    return;
  }
  el.rightRail.hidden = false;
  el.grid.classList.remove('no-outline');
  el.tocList.innerHTML = outline
    .map((o) => `<a href="#${escapeHtml(o.slug)}" class="toc-link lvl-${o.level}" data-slug="${escapeHtml(o.slug)}">${escapeHtml(o.text)}</a>`)
    .join('');

  el.tocList.querySelectorAll('.toc-link').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(a.dataset.slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  syncOutlineScrollSpy();
}

function syncOutlineScrollSpy() {
  if (state.mode !== 'document' || el.rightRail.hidden) return;
  const nodes = Array.from(el.markdownBody.querySelectorAll('h2[id], h3[id]'));
  if (!nodes.length) return;
  let active = nodes[0].id;
  for (const n of nodes) {
    if (n.getBoundingClientRect().top <= 110) active = n.id;
    else break;
  }
  el.tocList.querySelectorAll('.toc-link').forEach((a) => {
    a.classList.toggle('active', a.dataset.slug === active);
  });
}

window.addEventListener('scroll', syncOutlineScrollSpy, { passive: true });

function renderSheetFooterNav(docId) {
  const idx = state.docs.findIndex((d) => d.id === docId);
  const prev = idx > 0 ? state.docs[idx - 1] : null;
  const next = idx >= 0 && idx < state.docs.length - 1 ? state.docs[idx + 1] : null;

  el.docSheetFooter.innerHTML = `
    <div>
      ${prev ? `<button type="button" class="sheet-nav-link" data-go="${escapeHtml(prev.id)}">
        <span class="sheet-nav-dir">← PREVIOUS MONOGRAPH</span>
        <span class="sheet-nav-title">${escapeHtml(prev.title)}</span>
      </button>` : ''}
    </div>
    <div>
      ${next ? `<button type="button" class="sheet-nav-link right" data-go="${escapeHtml(next.id)}">
        <span class="sheet-nav-dir">NEXT MONOGRAPH →</span>
        <span class="sheet-nav-title">${escapeHtml(next.title)}</span>
      </button>` : ''}
    </div>
  `;
  el.docSheetFooter.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => loadAndOpenDocument(btn.dataset.go, { mode: 'document' }));
  });
}

// --- Load Document & Workspace Metadata ---
async function loadAndOpenDocument(docId, { mode = 'document', sectionSlug = '', preserveScroll = false } = {}) {
  const res = await fetch(`/api/doc?id=${encodeURIComponent(docId)}`);
  if (!res.ok) {
    notify(`Unable to load ${docId}`);
    return;
  }
  const { meta, content } = await res.json();
  const docChanged = state.activeDocId !== meta.id;
  state.activeDocId = meta.id;
  state.activeDocMeta = meta;
  state.activeDocRaw = content;

  if (docChanged) state.slideIdx = 0;

  if (mode === 'slides') {
    state.mode = 'slides';
    el.segBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === 'slides'));
    el.grid.classList.remove('mode-index', 'mode-document');
    el.grid.classList.add('mode-slides');
    el.viewIndex.hidden = true;
    el.viewDocument.hidden = true;
    el.viewSlides.hidden = false;
    el.rightRail.hidden = true;
    el.headerContextTitle.textContent = meta.title;
    el.editBtnLabel.textContent = 'Edit .md';
    state.slides = buildSlidesFromMarkdown(meta, content);
    populateDeckSwitcher();
    await renderCurrentSlide();
    renderLeftRail();
    history.replaceState(null, '', `#mode=slides&doc=${encodeURIComponent(meta.id)}`);
    return;
  }

  state.mode = 'document';
  el.segBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === 'document'));
  el.grid.classList.remove('mode-index', 'mode-slides');
  el.grid.classList.add('mode-document');
  el.viewIndex.hidden = true;
  el.viewSlides.hidden = true;
  el.viewDocument.hidden = false;
  el.headerContextTitle.textContent = meta.title;
  el.editBtnLabel.textContent = 'Edit .md';
  renderLeftRail();
  await renderDocumentSheet({ preserveScroll, targetSlug: sectionSlug });
  history.replaceState(null, '', `#mode=document&doc=${encodeURIComponent(meta.id)}`);
}

async function fetchWorkspaceDocs() {
  const res = await fetch('/api/docs');
  const data = await res.json();
  state.docs = data.docs || [];
  state.totals = data.totals || state.totals;
  state.workspaceRoot = data.workspaceRoot || '';
  state.searchSections = null;

  el.railDocCount.textContent = String(state.docs.length);
  el.workspacePath.textContent = state.workspaceRoot;

  renderLeftRail();
  renderEditorialIndex();

  if (state.activeDocId && !state.docs.some((d) => d.id === state.activeDocId)) {
    state.activeDocId = null;
    state.activeDocMeta = null;
    state.activeDocRaw = '';
    switchViewMode('index');
  }
}

function renderLeftRail() {
  el.railDocList.innerHTML = state.docs
    .map((doc, i) => {
      const num = formatIndexNum(i, doc.filename);
      const isActive = state.mode !== 'index' && doc.id === state.activeDocId;
      return `
        <button type="button" class="rail-item ${isActive ? 'active' : ''}" data-doc-id="${escapeHtml(doc.id)}">
          <span class="rail-num">${escapeHtml(num)}</span>
          <span>
            <span class="rail-title">${escapeHtml(doc.title)}</span>
            <span class="rail-submeta">${doc.wordCount.toLocaleString()}w · ${doc.readingMinutes}m</span>
          </span>
        </button>
      `;
    })
    .join('');

  el.railDocList.querySelectorAll('.rail-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetMode = state.mode === 'slides' ? 'slides' : 'document';
      loadAndOpenDocument(btn.dataset.docId, { mode: targetMode });
    });
  });
}

function renderEditorialIndex() {
  const t = state.totals;
  el.editorialMetaBar.innerHTML = `
    <span><strong>${t.docs}</strong> MONOGRAPHS</span>
    <span><strong>${t.words.toLocaleString()}</strong> WORDS</span>
    <span><strong>${t.diagrams}</strong> SYSTEM SCHEMATICS</span>
    <span><strong>${t.tables}</strong> SPECIFICATION TABLES</span>
    <span><strong>~${t.minutes} MIN</strong> FULL DOSSIER</span>
  `;

  el.dossierRows.innerHTML = state.docs
    .map((doc, i) => {
      const num = formatIndexNum(i, doc.filename);
      return `
        <div class="dossier-row">
          <div class="row-index">${escapeHtml(num)}</div>
          <div class="row-main">
            <h2 data-open-doc="${escapeHtml(doc.id)}">${escapeHtml(doc.title)}</h2>
            <p class="row-sub">${escapeHtml(doc.subtitle || `${doc.headings.length} sections detailing research forensics, architecture, and implementation.`)}</p>
            <div class="row-metrics">${doc.wordCount.toLocaleString()} WORDS  ·  ${doc.headings.length} SECTIONS  ·  ~${doc.readingMinutes} MIN READ</div>
          </div>
          <div class="row-file">${escapeHtml(doc.id)}</div>
          <div class="row-actions">
            <button type="button" class="row-btn" data-read-doc="${escapeHtml(doc.id)}">Read</button>
            <button type="button" class="row-btn" data-present-doc="${escapeHtml(doc.id)}">Present</button>
          </div>
        </div>
      `;
    })
    .join('');

  el.dossierRows.querySelectorAll('[data-open-doc], [data-read-doc]').forEach((node) => {
    node.addEventListener('click', () => {
      const id = node.dataset.openDoc || node.dataset.readDoc;
      loadAndOpenDocument(id, { mode: 'document' });
    });
  });

  el.dossierRows.querySelectorAll('[data-present-doc]').forEach((node) => {
    node.addEventListener('click', () => {
      state.slideIdx = 0;
      loadAndOpenDocument(node.dataset.presentDoc, { mode: 'slides' });
    });
  });
}

// --- Real-Time SSE Filesystem Sync ---
function startLiveSync() {
  const es = new EventSource('/api/events');
  es.onopen = () => {
    el.syncIndicator.classList.add('live');
    el.syncText.textContent = `Live · ${state.docs.length} .md`;
  };
  es.onmessage = async (ev) => {
    try {
      const msg = JSON.parse(ev.data);
      if (msg.type === 'connected') {
        el.syncIndicator.classList.add('live');
        el.syncText.textContent = `Live · ${msg.docCount} .md`;
      } else if (msg.type === 'fs-change') {
        await fetchWorkspaceDocs();
        el.syncText.textContent = `Live · ${state.docs.length} .md`;

        if (msg.added?.length) notify(`Added: ${msg.added.join(', ')}`);
        if (msg.removed?.length) notify(`Removed: ${msg.removed.join(', ')}`);
        if (msg.modified?.length) {
          if (state.activeDocId && msg.modified.includes(state.activeDocId)) {
            await loadAndOpenDocument(state.activeDocId, {
              mode: state.mode === 'slides' ? 'slides' : 'document',
              preserveScroll: true
            });
          }
          notify(`Synced: ${msg.modified.join(', ')}`);
        }
      }
    } catch {
      // ignore
    }
  };
  es.onerror = () => {
    el.syncIndicator.classList.remove('live');
    el.syncText.textContent = 'Reconnecting…';
  };
}

// --- Search Command Palette ---
async function openSearch() {
  el.searchModal.hidden = false;
  el.searchInput.value = '';
  el.searchInput.focus();
  if (!state.searchSections) {
    const res = await fetch('/api/search');
    const data = await res.json();
    state.searchSections = data.sections || [];
  }
  renderSearchHits('');
}

function renderSearchHits(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const sections = state.searchSections || [];
  let hits;

  if (!q) {
    hits = sections.slice(0, 16);
  } else {
    const terms = q.split(/\s+/).filter(Boolean);
    hits = sections
      .map((s) => {
        const h = s.heading.toLowerCase();
        const t = s.text.toLowerCase();
        let score = 0;
        for (const term of terms) {
          if (h.includes(term)) score += 6;
          if (t.includes(term)) score += 2;
          if (!h.includes(term) && !t.includes(term)) return null;
        }
        return { ...s, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 24);
  }

  if (!hits.length) {
    el.searchResults.innerHTML = `<div style="padding:18px;font-size:13px;color:var(--ink-muted);">No matching passages for "${escapeHtml(rawQuery)}".</div>`;
    return;
  }

  el.searchResults.innerHTML = hits
    .map((m) => {
      let snippet = m.text.slice(0, 165);
      if (q) {
        const first = q.split(/\s+/)[0];
        const pos = m.text.toLowerCase().indexOf(first);
        if (pos > 36) snippet = '…' + m.text.slice(pos - 30, pos + 135) + '…';
      }
      let safe = escapeHtml(snippet);
      if (q) {
        for (const term of q.split(/\s+/).filter((w) => w.length >= 2)) {
          const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          safe = safe.replace(new RegExp(`(${esc})`, 'ig'), '<mark>$1</mark>');
        }
      }
      return `
        <button type="button" class="palette-item" data-doc="${escapeHtml(m.docId)}" data-slug="${escapeHtml(m.slug)}">
          <div class="palette-item-head">
            <span class="palette-doc-tag">${escapeHtml(m.badge.label.toUpperCase())}</span>
            <span class="palette-sec-title">${escapeHtml(m.heading)}</span>
          </div>
          <div class="palette-snippet">${safe}</div>
        </button>
      `;
    })
    .join('');

  el.searchResults.querySelectorAll('.palette-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      el.searchModal.hidden = true;
      loadAndOpenDocument(btn.dataset.doc, { mode: 'document', sectionSlug: btn.dataset.slug });
    });
  });
}

// --- Markdown Editor Modal ---
function openEditor(mode) {
  state.editorMode = mode;
  el.editorModal.hidden = false;
  if (mode === 'create' || !state.activeDocId) {
    state.editorMode = 'create';
    el.editorModalTitle.textContent = 'NEW MARKDOWN FILE';
    el.editorFilename.disabled = false;
    el.editorFilename.value = '05_Presentation_Brief.md';
    el.editorTextarea.value = `# Executive Pitch Brief — Prof. Volker Sorge\n\n## 1. Core Thesis\nNeuro-symbolic verification paired directly with \`Speech Rule Engine (SRE)\`, \`MathJax\`, W3C MathML 4 \`intent\`, and \`DIAGcess\`.\n\n## 2. Live Demonstration Plan\n- Show real-world failure mode on official prompt examples.\n- Run live pipeline and demonstrate screen-reader keyboard exploration.\n`;
    el.editorFilename.focus();
  } else {
    el.editorModalTitle.textContent = `EDIT SOURCE — ${state.activeDocId}`;
    el.editorFilename.disabled = true;
    el.editorFilename.value = state.activeDocId;
    el.editorTextarea.value = state.activeDocRaw;
    el.editorTextarea.focus();
  }
}

async function saveEditor() {
  const id = el.editorFilename.value.trim();
  const content = el.editorTextarea.value;
  if (!id) return notify('Filename required');

  const res = await fetch('/api/doc', {
    method: state.editorMode === 'create' ? 'POST' : 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, content })
  });
  const data = await res.json();
  if (!res.ok) return notify(data.error || 'Save failed');

  el.editorModal.hidden = true;
  await fetchWorkspaceDocs();
  await loadAndOpenDocument(data.meta.id, {
    mode: state.mode === 'slides' ? 'slides' : 'document',
    preserveScroll: state.editorMode === 'edit'
  });
  notify(`Saved ${data.meta.id}`);
}

// --- Neural VoiceStudio + SRE Narrator & OpenWhispr Voice Dictation Engine ---
const prefetchedAudioUrls = new Map();

async function discoverVoiceEngines() {
  try {
    el.voicestudioUrlInput.value = state.voicestudioUrl;
    const res = await fetch(`/api/voice/status?voicestudioUrl=${encodeURIComponent(state.voicestudioUrl)}`);
    const data = await res.json();
    const voices = data.voices || [];

    el.voicePersonaSelect.innerHTML = voices
      .map((v) => `<option value="${escapeHtml(v.id)}" ${v.id === state.selectedVoice ? 'selected' : ''}>${escapeHtml(v.label)}</option>`)
      .join('');

    // Auto-select VoiceStudio OmniVoice if running locally and user hasn't picked another
    if (data.voicestudio?.online && !localStorage.getItem('dossierVoice') && voices[0]) {
      state.selectedVoice = voices[0].id;
      el.voicePersonaSelect.value = state.selectedVoice;
    }

    if (data.voicestudio?.online) {
      el.voiceEngineBadge.textContent = `VoiceStudio ONLINE (${data.voicestudio.baseUrl}) · SRE ${data.sreEnabled ? 'Active' : 'Ready'}`;
    } else {
      el.voiceEngineBadge.textContent = `24kHz Studio Neural Active · (Start VoiceStudio on :3900 for local OmniVoice)`;
    }
  } catch {
    el.voiceEngineBadge.textContent = '24kHz Studio Neural Voice Ready';
  }
}

function clearSpeakingHighlights() {
  document.querySelectorAll('.speaking-active-block').forEach((n) => n.classList.remove('speaking-active-block'));
}

function collectSpeakableBlocks() {
  const root =
    state.mode === 'slides' ? el.slideContent : state.mode === 'document' ? el.markdownBody : el.viewIndex;
  const candidates = Array.from(root.querySelectorAll('h1, h2, h3, p, li, .editorial-callout, .dossier-row'));
  const blocks = [];
  for (const node of candidates) {
    // Avoid duplicating nested elements
    if (node.tagName === 'P' && node.closest('.editorial-callout, li, .dossier-row')) continue;
    const text = (node.innerText || '').replace(/\s+/g, ' ').trim();
    if (text.length >= 4) {
      blocks.push({ node, text: text.slice(0, 900) });
    }
  }
  return blocks;
}

async function fetchSegmentAudioBlobUrl(text) {
  const key = `${state.selectedVoice}|${state.voicestudioUrl}|${text}`;
  if (prefetchedAudioUrls.has(key)) return prefetchedAudioUrls.get(key);

  const promise = (async () => {
    const res = await fetch('/api/voice/speak', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        voice: state.selectedVoice,
        voicestudioUrl: state.voicestudioUrl
      })
    });
    if (!res.ok) throw new Error('Synthesis failed');
    const engineHeader = res.headers.get('X-Voice-Engine') || '24kHz Neural Voice';
    const blob = await res.blob();
    return { url: URL.createObjectURL(blob), engine: engineHeader };
  })();

  prefetchedAudioUrls.set(key, promise);
  if (prefetchedAudioUrls.size > 40) {
    const firstKey = prefetchedAudioUrls.keys().next().value;
    prefetchedAudioUrls.delete(firstKey);
  }
  return promise;
}

function stopSpeech() {
  state.speechSessionId += 1;
  state.speaking = false;
  state.paused = false;
  if (state.audioPlayer) {
    state.audioPlayer.pause();
    state.audioPlayer.src = '';
    state.audioPlayer = null;
  }
  clearSpeakingHighlights();
  el.voiceDock.hidden = true;
  el.narrateTopLabel.textContent = 'Narrate';
  el.ttsBtn.textContent = 'Start Neural Narration';
}

async function playCurrentSpeechSegment(sessionId) {
  if (sessionId !== state.speechSessionId || !state.speaking) return;
  if (state.speechIdx < 0 || state.speechIdx >= state.speechQueue.length) {
    stopSpeech();
    return;
  }

  const current = state.speechQueue[state.speechIdx];
  clearSpeakingHighlights();
  if (current.node) {
    current.node.classList.add('speaking-active-block');
    current.node.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  el.voiceDock.hidden = false;
  el.voiceDockCaption.textContent = `[${state.speechIdx + 1}/${state.speechQueue.length}] ${current.text}`;
  el.voicePlayPause.textContent = 'Loading…';

  // Prefetch next paragraph in parallel so transitions have zero gap
  if (state.speechIdx + 1 < state.speechQueue.length) {
    fetchSegmentAudioBlobUrl(state.speechQueue[state.speechIdx + 1].text).catch(() => {});
  }

  try {
    const { url, engine } = await fetchSegmentAudioBlobUrl(current.text);
    if (sessionId !== state.speechSessionId || !state.speaking) return;

    el.voiceDockEngine.textContent = `${engine} · SRE Math Enabled`;
    el.voicePlayPause.textContent = 'Pause';

    const audio = new Audio(url);
    audio.playbackRate = state.playbackRate;
    state.audioPlayer = audio;

    audio.onended = () => {
      if (sessionId !== state.speechSessionId || !state.speaking) return;
      state.speechIdx += 1;
      playCurrentSpeechSegment(sessionId);
    };
    audio.onerror = () => {
      if (sessionId !== state.speechSessionId) return;
      state.speechIdx += 1;
      playCurrentSpeechSegment(sessionId);
    };

    await audio.play();
  } catch (err) {
    notify('Neural audio stream interrupted');
    stopSpeech();
  }
}

function toggleSpeech() {
  if (state.speaking) {
    stopSpeech();
    return;
  }

  const selectedText = window.getSelection()?.toString().replace(/\s+/g, ' ').trim();
  if (selectedText && selectedText.length > 3) {
    state.speechQueue = [{ node: null, text: selectedText.slice(0, 1500) }];
  } else {
    state.speechQueue = collectSpeakableBlocks();
  }

  if (!state.speechQueue.length) return notify('No text on current view to narrate');

  state.speechSessionId += 1;
  state.speaking = true;
  state.paused = false;
  state.speechIdx = 0;
  el.narrateTopLabel.textContent = 'Stop';
  el.ttsBtn.textContent = 'Stop Neural Narration';
  playCurrentSpeechSegment(state.speechSessionId);
}

function togglePauseResumeSpeech() {
  if (!state.speaking || !state.audioPlayer) return;
  if (state.paused) {
    state.audioPlayer.play();
    state.paused = false;
    el.voicePlayPause.textContent = 'Pause';
  } else {
    state.audioPlayer.pause();
    state.paused = true;
    el.voicePlayPause.textContent = 'Resume';
  }
}

// --- OpenWhispr / VoiceStudio Voice Dictation & Hands-Free Command Engine ---
function handleSpokenTranscript(transcript, sourceLabel = 'Voice') {
  const cleaned = (transcript || '').trim();
  if (!cleaned) return;

  // 1. If Markdown Editor is open, dictate directly into cursor position (OpenWhispr workflow)
  if (!el.editorModal.hidden) {
    const ta = el.editorTextarea;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const prefix = start > 0 && !/\s$/.test(ta.value.slice(0, start)) ? ' ' : '';
    ta.value = ta.value.slice(0, start) + prefix + cleaned + ta.value.slice(end);
    const nextPos = start + prefix.length + cleaned.length;
    ta.selectionStart = ta.selectionEnd = nextPos;
    ta.focus();
    notify(`Dictated (${sourceLabel}): "${cleaned.slice(0, 48)}"`);
    return;
  }

  // 2. Hands-Free Presentation & Navigation Voice Commands
  const cmd = cleaned.toLowerCase();
  notify(`${sourceLabel}: "${cleaned}"`);

  if (/\b(next slide|forward|advance)\b/.test(cmd) && state.mode === 'slides') {
    state.slideIdx += 1;
    renderCurrentSlide();
  } else if (/\b(previous slide|prev slide|go back|back)\b/.test(cmd) && state.mode === 'slides') {
    state.slideIdx -= 1;
    renderCurrentSlide();
  } else if (/\b(presentation|slide mode|slides|present)\b/.test(cmd)) {
    switchViewMode('slides');
  } else if (/\b(overview|home|index)\b/.test(cmd)) {
    switchViewMode('index');
  } else if (/\b(document mode|reading mode|read view)\b/.test(cmd)) {
    switchViewMode('document');
  } else if (/\b(high contrast|contrast mode)\b/.test(cmd)) {
    setTheme('contrast');
  } else if (/\b(light mode|light theme|paper)\b/.test(cmd)) {
    setTheme('light');
  } else if (/\b(dark mode|dark theme)\b/.test(cmd)) {
    setTheme('dark');
  } else if (/\b(playbook|volker|profile)\b/.test(cmd)) {
    const doc = state.docs.find((d) => /^00/.test(d.filename));
    if (doc) loadAndOpenDocument(doc.id, { mode: state.mode === 'slides' ? 'slides' : 'document' });
  } else if (/\bproject\s*(1|one)\b/.test(cmd)) {
    const doc = state.docs.find((d) => /^01/.test(d.filename));
    if (doc) loadAndOpenDocument(doc.id, { mode: state.mode === 'slides' ? 'slides' : 'document' });
  } else if (/\bproject\s*(2|two)\b/.test(cmd)) {
    const doc = state.docs.find((d) => /^02/.test(d.filename));
    if (doc) loadAndOpenDocument(doc.id, { mode: state.mode === 'slides' ? 'slides' : 'document' });
  } else if (/\bproject\s*(3|three)\b/.test(cmd)) {
    const doc = state.docs.find((d) => /^03/.test(d.filename));
    if (doc) loadAndOpenDocument(doc.id, { mode: state.mode === 'slides' ? 'slides' : 'document' });
  } else if (/\bproject\s*(4|four)\b/.test(cmd)) {
    const doc = state.docs.find((d) => /^04/.test(d.filename));
    if (doc) loadAndOpenDocument(doc.id, { mode: state.mode === 'slides' ? 'slides' : 'document' });
  } else if (/\b(narrate|read aloud|speak|start reading)\b/.test(cmd)) {
    if (!state.speaking) toggleSpeech();
  } else if (/\b(stop|quiet|mute|pause)\b/.test(cmd)) {
    if (state.speaking) stopSpeech();
  } else {
    // Open global search with spoken query
    openSearch().then(() => {
      el.searchInput.value = cleaned;
      renderSearchHits(cleaned);
    });
  }
}

async function toggleVoiceDictation() {
  if (state.recording) {
    state.recording = false;
    el.micTopBtn.classList.remove('recording');
    el.micTopBtn.setAttribute('aria-pressed', 'false');
    el.micTopLabel.textContent = 'Voice';
    el.editorDictateBtn.textContent = 'Dictate Mic';
    if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') {
      state.mediaRecorder.stop();
    }
    if (state.speechRecog) {
      try { state.speechRecog.stop(); } catch {}
    }
    return;
  }

  let browserInterimTranscript = '';
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.recording = true;
    el.micTopBtn.classList.add('recording');
    el.micTopBtn.setAttribute('aria-pressed', 'true');
    el.micTopLabel.textContent = 'Listening…';
    el.editorDictateBtn.textContent = 'Stop Dictation';
    notify('Listening… Speak a command or dictate markdown (click again to finish)');

    // Start parallel browser SpeechRecognition as zero-config fallback if local :3900 Whisper isn't running
    if (SpeechRec) {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.continuous = true;
      rec.onresult = (ev) => {
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          if (ev.results[i].isFinal) {
            browserInterimTranscript += ' ' + ev.results[i][0].transcript;
          }
        }
      };
      try { rec.start(); state.speechRecog = rec; } catch {}
    }

    const chunks = [];
    const recorder = new MediaRecorder(stream);
    state.mediaRecorder = recorder;
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      try {
        const asrUrl = `${state.voicestudioUrl.replace(/\/+$/, '')}/v1/audio/transcriptions`;
        const res = await fetch(`/api/voice/transcribe?asrUrl=${encodeURIComponent(asrUrl)}`, {
          method: 'POST',
          headers: { 'Content-Type': blob.type || 'audio/webm' },
          body: blob
        });
        if (res.ok) {
          const data = await res.json();
          if (data.text) {
            handleSpokenTranscript(data.text, 'Local Whisper/Parakeet');
            return;
          }
        }
      } catch {
        // Fall back to live browser transcript
      }
      if (browserInterimTranscript.trim()) {
        handleSpokenTranscript(browserInterimTranscript.trim(), 'Live Voice');
      } else {
        notify('No speech detected (start VoiceStudio/OpenWhispr on :3900 for offline Whisper ASR)');
      }
    };
    recorder.start();
  } catch {
    notify('Microphone permission denied or unavailable');
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

function applySchematicZoom() {
  const svg = el.diagramCanvas.querySelector('svg');
  if (svg) svg.style.transform = `scale(${state.diagramZoom})`;
  el.diagZoomReset.textContent = `${Math.round(state.diagramZoom * 100)}%`;
}

// --- Event Listeners ---
el.sidebarToggle.addEventListener('click', () => el.grid.classList.toggle('rail-collapsed'));
el.brandHome.addEventListener('click', () => switchViewMode('index'));

el.segBtns.forEach((btn) => {
  btn.addEventListener('click', () => switchViewMode(btn.dataset.mode));
});

el.themeChips.forEach((chip) => {
  chip.addEventListener('click', () => setTheme(chip.dataset.setTheme));
});

el.displayMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const nextHidden = !el.displayPopover.hidden;
  el.displayPopover.hidden = nextHidden;
  el.displayMenuBtn.setAttribute('aria-expanded', String(!nextHidden));
});
document.addEventListener('click', (e) => {
  if (!el.displayPopover.hidden && !el.displayPopover.contains(e.target) && e.target !== el.displayMenuBtn) {
    el.displayPopover.hidden = true;
    el.displayMenuBtn.setAttribute('aria-expanded', 'false');
  }
});

el.fontDec.addEventListener('click', () => setFontScale(state.fontScale - 0.08));
el.fontInc.addEventListener('click', () => setFontScale(state.fontScale + 0.08));
el.ttsBtn.addEventListener('click', toggleSpeech);
el.narrateTopBtn.addEventListener('click', toggleSpeech);
el.micTopBtn.addEventListener('click', toggleVoiceDictation);
el.editorDictateBtn.addEventListener('click', toggleVoiceDictation);

el.voicePersonaSelect.addEventListener('change', (e) => {
  state.selectedVoice = e.target.value;
  localStorage.setItem('dossierVoice', state.selectedVoice);
  notify(`Voice set: ${e.target.options[e.target.selectedIndex]?.text || state.selectedVoice}`);
  if (state.speaking) {
    playCurrentSpeechSegment(state.speechSessionId);
  }
});

el.voicestudioUrlInput.addEventListener('change', (e) => {
  state.voicestudioUrl = e.target.value.trim() || 'http://127.0.0.1:3900';
  localStorage.setItem('voicestudioUrl', state.voicestudioUrl);
  discoverVoiceEngines();
});

el.voicePlayPause.addEventListener('click', togglePauseResumeSpeech);
el.voicePrevSeg.addEventListener('click', () => {
  if (!state.speaking) return;
  state.speechIdx = Math.max(0, state.speechIdx - 1);
  playCurrentSpeechSegment(state.speechSessionId);
});
el.voiceNextSeg.addEventListener('click', () => {
  if (!state.speaking) return;
  state.speechIdx = Math.min(state.speechQueue.length - 1, state.speechIdx + 1);
  playCurrentSpeechSegment(state.speechSessionId);
});
el.voiceRateSelect.addEventListener('change', (e) => {
  state.playbackRate = Number(e.target.value || 1);
  if (state.audioPlayer) state.audioPlayer.playbackRate = state.playbackRate;
});
el.voiceStopBtn.addEventListener('click', stopSpeech);

el.fullscreenBtn.addEventListener('click', toggleFullscreen);
el.deckFullscreen.addEventListener('click', toggleFullscreen);

el.deckDocSwitcher.addEventListener('change', (e) => {
  state.slideIdx = 0;
  loadAndOpenDocument(e.target.value, { mode: 'slides' });
});
el.slidePrev.addEventListener('click', () => { state.slideIdx -= 1; renderCurrentSlide(); });
el.slideNext.addEventListener('click', () => { state.slideIdx += 1; renderCurrentSlide(); });

el.openSearchBtn.addEventListener('click', openSearch);
el.closeSearchBtn.addEventListener('click', () => { el.searchModal.hidden = true; });
el.searchInput.addEventListener('input', (e) => renderSearchHits(e.target.value));

el.editCurrentBtn.addEventListener('click', () => openEditor(state.mode === 'index' ? 'create' : 'edit'));
el.railNewDoc.addEventListener('click', () => openEditor('create'));
el.cancelEditorBtn.addEventListener('click', () => { el.editorModal.hidden = true; });
el.saveEditorBtn.addEventListener('click', saveEditor);

el.diagZoomIn.addEventListener('click', () => { state.diagramZoom = Math.min(3, state.diagramZoom + 0.25); applySchematicZoom(); });
el.diagZoomOut.addEventListener('click', () => { state.diagramZoom = Math.max(0.4, state.diagramZoom - 0.25); applySchematicZoom(); });
el.diagZoomReset.addEventListener('click', () => { state.diagramZoom = 1; applySchematicZoom(); });
el.closeDiagramBtn.addEventListener('click', () => { el.diagramModal.hidden = true; });

[el.searchModal, el.editorModal, el.diagramModal].forEach((m) => {
  m.addEventListener('click', (e) => {
    if (e.target === m) m.hidden = true;
  });
});

window.addEventListener('keydown', (e) => {
  const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
    return;
  }
  if (e.key === 'Escape') {
    el.searchModal.hidden = true;
    el.editorModal.hidden = true;
    el.diagramModal.hidden = true;
    el.displayPopover.hidden = true;
    return;
  }
  if (inField) return;

  if (e.key === '/') {
    e.preventDefault();
    openSearch();
  } else if (e.key === '\\') {
    el.grid.classList.toggle('rail-collapsed');
  } else if (e.key.toLowerCase() === 'f') {
    toggleFullscreen();
  } else if (state.mode === 'slides') {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      if (state.slideIdx < state.slides.length - 1) {
        state.slideIdx += 1;
        renderCurrentSlide();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (state.slideIdx > 0) {
        state.slideIdx -= 1;
        renderCurrentSlide();
      }
    }
  }
});

// --- Initialize ---
async function boot() {
  setFontScale(state.fontScale);
  setTheme(state.theme);
  discoverVoiceEngines();
  await fetchWorkspaceDocs();
  startLiveSync();

  const rawHash = window.location.hash.slice(1);
  if (rawHash.includes('doc=')) {
    const params = new URLSearchParams(rawHash);
    const doc = params.get('doc');
    const mode = params.get('mode') === 'slides' ? 'slides' : 'document';
    if (doc && state.docs.some((d) => d.id === doc)) {
      await loadAndOpenDocument(doc, { mode });
      return;
    }
  }
  switchViewMode('index');
}

boot();
