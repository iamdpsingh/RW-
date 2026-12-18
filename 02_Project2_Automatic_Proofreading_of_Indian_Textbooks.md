# Project 2: Automatic Proofreading of Indian Textbooks
## Proposed System Name: **Pramana-STEM** (*Impact-Weighted Neuro-Symbolic Multi-Agent Verification & Conformal Triage Workbench for Multilingual Indian STEM Textbooks*)

---

## 1. Deep Problem Forensics: Why Indian STEM Textbook Proofreading Is Uniquely Hard

### 1.1 The Real Production Context (TS-SCERT & Maharashtra Balbharati)
Across India, organizations digitizing textbooks for blind and low-vision students (such as IIT Delhi Assistech, Raised Lines Foundation, Bookshare/Benetech, DAISY Forum of India, and Progressive Accessibility Solutions) convert state board PDFs—such as **Telangana SCERT (`ts-scert`, Telugu, Hindi, Urdu, English)** and **Maharashtra State Board (`Balbharati`, Marathi, Hindi, English, Urdu, Gujarati, Kannada, Telugu)**—into accessible **HTML + MathML/LaTeX**.

Notice two crucial clues in Prof. Volker Sorge's specification:
1. **"Electronic versions of the transcriptions can be provided."** — The system is **not** merely an OCR engine from scratch; it ingests **existing noisy HTML transcriptions** (alongside the source PDF when available, or operating standalone on HTML) and must **verify, score reliability, prioritize errors, auto-accept safe passages, and route high-risk sections to human proofreaders**.
2. **"Not all errors are equally significant: a minor typo in an introduction may be relatively unimportant, whereas an error in a scientific formula could fundamentally change its meaning."** — Standard spellcheckers or uniform CER/WER metrics treat every character equally. In STEM accessibility, **1 wrong character in an exponent (`10^{-19}` $\to$ `10^{19}`) is 1,000x more catastrophic than 3 typos in a historical preface**.

### 1.2 Forensic Taxonomy of Real Failure Modes in Indian State Board HTML Transcriptions

| Failure Category | Concrete Real-World Examples (Marathi / Hindi / Telugu / English STEM) | Semantic & Screen-Reader Impact | Severity Weight ($W_c$) |
| :--- | :--- | :--- | :--- |
| **1. Formula Sign, Exponent & Operator Corruption** | `F = G \frac{m_1 m_2}{r^2}` transcribed as `r2` or `r^3`; `1.6 \times 10^{-19}\text{ C}` flattened to `1.6 x 10-19 C` or `1019 C`; `=` vs `\neq`; `\rightarrow` vs `\rightleftharpoons`; `\text{H}_2\text{SO}_3` vs `\text{H}_2\text{SO}_4`. | **Catastrophic:** Teaches factually false physics/chemistry/math laws to blind students who cannot cross-check a printed page. | **10.0 (Critical)** |
| **2. Un-Delimited / Broken Math Markup (SRE Blindness)** | Equation left as plain HTML text `x2 + 2xy + y2 = (x+y)2` outside `<math>` or `\(...\)`, or fractured across tags `\(v = u +\)` `<br/>` `\(at\)`, or unbalanced braces `\frac{a+b}{c`. | **Severe Accessibility Break:** MathJax fails to render and **Speech Rule Engine (SRE)** never voices it as math—screen reader reads *"x two plus two x y"*! | **9.0 (Critical-A11y)** |
| **3. Legacy Non-Unicode Indic Font Mojibake** | Older Maharashtra (`Shree-Lipi`, `Kruti Dev`, `APS`) & Telangana (`Anu Script Manager`) PDFs copy-pasted or partially OCR'd into Latin/broken Unicode garbage (`Ö²Ö×ŸÖÛú¿ÖÖÃ¡Ö`) mixed inside valid HTML. | **Severe:** Screen reader TTS reads meaningless ASCII punctuation bursts aloud. | **8.5 (High)** |
| **4. Indic Akshara, Matra & Technical Term Substitution** | Telugu *ottulu* (subscript consonant conjuncts like `క్ష`, `జ్ఞ`, `త్ర`) or Marathi/Hindi *shirorekha* & *matra* drops turning technical terms into different words (e.g., Marathi `त्वरण` [acceleration] vs `तारण`; Hindi `अवतल` [concave] vs `उत्तल` [convex]!). | **High Domain Shift:** `अवतल` $\leftrightarrow$ `उत्तल` flips *concave lens* to *convex lens*—inverting focal length signs! | **8.0 (High-Domain)** |
| **5. Structural Table, List & Figure-Anchor Corruption** | Periodic table or stoichiometry data table missing `<th>` column alignment (shifted cells due to `rowspan`/`colspan` loss); exercise options `(a), (b), (c), (d)` merged; missing `alt` description on circuit diagram. | **Medium-High:** Screen reader announces wrong column header for numerical values in a table. | **6.5 (Structural)** |
| **6. Narrative / Introductory Prose Minor Typo** | Dropped *anusvara* (`ं`) or minor spelling slip in a chapter's motivational story / biography of Newton where sentence meaning remains unambiguous. | **Low:** Minor listening hiccup; zero scientific distortion. | **1.0 (Cosmetic)** |

---

## 2. Our Unique World-First Innovation (Why This Wins)

Almost every competing team will propose: *"Prompt an LLM to find errors in the HTML text and show them in a React app."*
**Why that loses:**
1. LLMs suffer from **miscalibrated overconfidence** and **hallucinated rewrites** (silently altering textbook wording or missing a subtle `r^2` vs `r^3` in a long HTML file).
2. Pure NLP ignores **deterministic scientific truth** (`SymPy`, `Pint`, `RDKit`, `SRE` parse trees) and **visual cross-checking** against the source PDF bounding box.

### Our 4 Core Innovations (`Pramana-STEM`)
1. **Formal Decision-Theoretic Priority Engine (`Expected Semantic Risk`) + Split Conformal Risk Control:**
   - Every passage $s_i$ (paragraph, equation block, table, exercise item) receives a mathematically calibrated **Priority Risk Score**:
     $$\text{Risk}(s_i) = P_{\text{cal}}(\text{Error} \mid s_i) \times \text{Impact}(s_i) \times \text{A11yMultiplier}(s_i)$$
   - Using **Split Conformal Risk Control** on a small calibrated validation set of Indian textbook pages, we partition passages into three provably bounded triage tiers:
     - **GREEN — Auto-Accept with Confidence ($\le \alpha = 0.5\%$ critical false-negative risk):** Clean prose and deterministically verified equations (~65–75% of textbook volume) — **zero human time spent**.
     - **AMBER — Fast Batch Spot-Check:** Minor Indic matra/orthographic uncertainties or medium-confidence formatting (~15–20% of volume, reviewable via 1-click keyboard accept/reject).
     - **RED — Critical Human Intervention Queue:** Ranked strictly by $\text{Risk}(s_i)$ descending—scientific formula discrepancies, dimensional/stoichiometric mismatches, SRE voicing failures, and concave/convex domain antonym risks (~8–12% of volume).
2. **5-Agent Neuro-Symbolic Verification Council (`LangGraph` Orchestration):**
   - Combines **Multimodal PDF-to-HTML Visual Diffing** + **Indic Akshara Language Modeling (`IndicBERT v2` / `MuRIL`)** + **Symbolic Science Verifiers (`SymPy` algebraic step checker, `Pint` physical unit/dimensional homogeneity checker, `RDKit`/stoichiometric atom-and-charge balance checker)** + **Live `Speech Rule Engine (SRE)` Accessibility Audit Agent**!
   - *Think about the `SymPy` + `Pint` + Stoichiometry Agent:* If a Class 10 Maharashtra Science textbook has a worked derivation where Step 2 says $2x + 6 = 10 \implies 2x = 16$ (OCR turned `-` into `+`!), **`SymPy` mathematically proves Step 1 $\not\Rightarrow$ Step 2 even if the source PDF isn't available**! If a Physics formula says $v^2 = u^2 + 2as^2$, **`Pint` catches `[L^2 T^-2] != [L^3 T^-2]`**! If a Chemistry equation says $\text{CH}_4 + \text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O}$, **the Stoichiometry Verifier catches Oxygen imbalance ($2 \neq 4$)**!
3. **Indic STEM Confusion-Matrix & Antonym Guardrail (Telugu, Marathi, Hindi, Urdu, English):**
   - Models akshara-level OCR glyph confusions (*ottulu* in Telugu, *juktaksharas* & *matras* in Devanagari) weighted by **NCERT/SCERT Multilingual STEM Glossary Embeddings** so dangerous scientific near-homographs (like `अवतल`/`उत्तल`, `समस्थानिक`/`समभारिक`, `ఆమ్లం`/`క్షారం`) trigger critical alerts while harmless stylistic spelling variants do not spam proofreaders.
4. **3-Pane Keyboard-First Proofreader Workbench with Live SRE Audio Preview:**
   - Synchronized **Source PDF Crop** $\leftrightarrow$ **Semantic HTML/LaTeX Diff Editor** $\leftrightarrow$ **Live MathJax Render + 1-Click `Speech Rule Engine` Voice Preview** (so a sighted or visually impaired proofreader can *hear* how a screen reader will voice the corrected equation before committing to the backend!).

---

## 3. Complete Multi-Agent System Architecture

```mermaid
flowchart TD
    subgraph Ingestion["1. Document Ingestion & Alignment Layer"]
        PDF["Source Textbook PDF<br/>(TS-SCERT / Balbharati)"]
        HTML["Transcribed HTML + MathML/LaTeX"]
        ALIGN["DOM-to-PDF Spatial Aligner<br/>(DocLayout-YOLO + Surya Line Boxes + Fuzzy Cross-Script Anchor Matching)"]
    end

    subgraph AgentCouncil["2. LangGraph 5-Agent Neuro-Symbolic Verification Council"]
        A1["Agent 1: Visual-DOM Cross-Modal Inspector<br/>(Headless MathJax Render vs PDF Crop VLM + Perceptual Glyph Diff)"]
        A2["Agent 2: Indic Akshara & STEM Lexicon Agent<br/>(MuRIL / IndicBERT v2 MLM Perplexity + Legacy Font Detector + STEM Glossary Guard)"]
        A3["Agent 3: Symbolic Science Verifier<br/>(SymPy Step-Equivalence + Pint Dimensional Check + Chem Stoichiometry/Valency)"]
        A4["Agent 4: Accessibility & SRE Voicing Auditor<br/>(Un-delimited Math Detector + SRE Parse/Speech Sanity + axe-core Table/Heading Check)"]
        A5["Agent 5: Conformal Risk Arbiter & Fix Synthesizer<br/>(Computes Calibrated P(err) × SemanticImpact -> GREEN / AMBER / RED + Candidate Patch)"]
    end

    subgraph Storage["3. Backend State & Active Learning Store"]
        DB[("PostgreSQL + pgvector<br/>Passages, Issue Queue, Audit Trail, Calibrator Stats")]
        GIT["Git-Backed HTML DOM Patch Engine<br/>(Lossless XPath / Node-ID Atomic Commits)"]
    end

    subgraph Workbench["4. Human-in-the-Loop Proofreader Workbench (Next.js + React)"]
        QUEUE["Risk-Prioritized Triage Queue<br/>(Auto-Accepted Collapsed | RED Critical First)"]
        PANE1["Pane 1: Synced Source PDF Bounding-Box Zoom"]
        PANE2["Pane 2: Inline HTML/LaTeX Diff & 1-Key Patch Editor"]
        PANE3["Pane 3: Live MathJax + SRE Screen-Reader Audio Preview"]
    end

    PDF --> ALIGN
    HTML --> ALIGN
    ALIGN --> A1 & A2 & A3 & A4
    A1 & A2 & A3 & A4 --> A5
    A5 --> DB
    DB --> QUEUE
    QUEUE --> PANE1 & PANE2 & PANE3
    PANE2 -->|Approve / Edit Patch| GIT
    GIT -->|Recalibrate Conformal Thresholds| DB
```

---

## 4. Deep Dive Into Every Verification Agent & Mathematical Formulation

### 4.1 DOM Decomposition & PDF-to-HTML Alignment (Works With OR Without Source PDF!)
- **DOM Parser:** Parses incoming HTML into atomic **`PassageUnits`** (`id`, `xpath`, `section_role` $\in \{\text{preface}, \text{definition}, \text{theorem\_law}, \text{worked\_example}, \text{formula\_block}, \text{table}, \text{exercise\_mcq}, \text{narrative}\}$, `script_lang` $\in \{\text{te}, \text{mr}, \text{hi}, \text{ur}, \text{en}\}$).
- **Dual Operating Modes:**
  1. *Paired Mode (PDF + HTML provided):* Runs `DocLayout-YOLO` (fine-tuned on `AI4Bharat IndicDLP`) + `Surya` line detection on the PDF and aligns every HTML `PassageUnit` to its exact `(page, [x1, y1, x2, y2])` bounding box via dynamic programming (`Smith-Waterman` over normalized Indic akshara n-grams + equation skeleton hashes). Any unaligned PDF region (dropped equation/paragraph!) or duplicated HTML block is immediately flagged as a **Structural Omission/Duplication Error**.
  2. *Standalone Mode (Only HTML transcription provided):* Agents 2, 3, 4, and 5 operate at 100% capability without requiring the source PDF!

### 4.2 Agent 1: Visual-DOM Cross-Modal Inspector (Paired Mode)
- Crops the exact equation or table region from the source PDF at 300 DPI.
- Renders the HTML's transcribed LaTeX/MathML using headless `MathJax` to an SVG/PNG normalized canvas.
- Runs **Two-Stage Comparison**:
  1. *Fast Structural Density Check (<5ms):* Compares connected-component counts, superscript/subscript vertical bands, fraction bars, and radical signs. Instantly catches flattened exponents (`10^{-19}` $\to$ `10-19`) or dropped minus signs at near-zero cost!
  2. *Targeted Multimodal VLM Verification (`Qwen2.5-VL-7B-Instruct` / Gemini Flash VLM):* Invoked **only** when structural check diverges or on high-impact `formula_block` / `table` regions, prompting strictly for structured JSON token-level discrepancies between the PDF crop and the transcribed LaTeX/Indic text.

### 4.3 Agent 2: Indic Akshara, Legacy-Font & STEM Lexicon Agent
1. **Legacy Non-Unicode Font Detector (<0.5ms):**
   - Detects characteristic byte/character entropy signatures of `Shree-Lipi`, `Kruti Dev`, `Chanakya`, and `Anu Script` mojibake (e.g., high frequency of extended Latin/punctuation inside Devanagari/Telugu paragraphs or suspicious ASCII inside Indic spans) and can even suggest deterministic **Font-Transcoder Recovery** (`KrutiDev-to-Unicode` / `ShreeLipi-to-Unicode`)!
2. **Akshara-Aware Masked Pseudo-Log-Likelihood (PLL):**
   - Segments Marathi, Hindi, and Telugu words into orthographic **aksharas** (`indic_nlp_library`) rather than raw UTF-8 codepoints.
   - Uses `AI4Bharat IndicBERT v2` / `MuRIL` to score token pseudo-perplexity. Words exceeding local perplexity thresholds are checked against an **Akshara Visual Confusion Graph** (e.g., Devanagari `भ` $\leftrightarrow$ `म`, `घ` $\leftrightarrow$ `ध`, `व` $\leftrightarrow$ `ब`, dropped `े`/`ै`/`ु`/`ू` matras; Telugu `వ` $\leftrightarrow$ `ప`, `న` $\leftrightarrow$ `స`, dropped *ottulu*).
3. **Bilingual NCERT/SCERT STEM Concept Guard:**
   - Maintains a curated multilingual STEM terminology dictionary (`Marathi/Telugu/Hindi <-> English canonical concept`). If a sentence discusses focal length $f < 0$ alongside the word `उत्तल दर्पण` (convex mirror, where $f > 0$!), the cross-concept semantic consistency check flags a **High-Priority Domain Contradiction**!

### 4.4 Agent 3: Deterministic Neuro-Symbolic Science Verifier (`SymPy` + `Pint` + `RDKit`)
This is our crown-jewel differentiator that **zero purely LLM-based competitors will have**:
1. **Algebraic Derivation Step-Equivalence (`latex2sympy2` + `SymPy` with Custom Symbol Isolation):**
   - In textbook `worked_example` blocks containing sequential equations $E_1, E_2, \dots, E_k$, parses adjacent steps into `SymPy` expressions using an **explicit `local_dict` symbol table** (crucial implementation guard: in raw `SymPy`, `E` defaults to Euler's constant $e$, `I` defaults to $\sqrt{-1}$, and `S`/`N`/`O`/`Q` are built-in objects—which silently corrupts Physics equations like $E = mc^2$ or $I = V/R$ unless isolated!). Checks whether $E_{t} \equiv E_{t+1}$ under algebraic simplification or substitution of declared givens (`Given: m = 5 kg, a = 2 m/s^2`). If $E_1: 2x - 4 = 10$ and $E_2: 2x = 6$, `SymPy` flags an **Algebraic Step Contradiction** with the exact counterfactual discrepancy!
2. **Physical Dimensional Homogeneity (`Pint`):**
   - Extracts symbol-to-unit bindings from chapter context ($F \to \text{N}$, $m \to \text{kg}$, $v, u \to \text{m/s}$, $a \to \text{m/s}^2$, $t \to \text{s}$, $R \to \Omega$). Verifies every additive term and LHS/RHS of physics equations has identical `[M^a L^b T^c I^d \Theta^e N^f]` dimensions! Catches dropped exponents ($s$ vs $s^2$, $r^2$ vs $r^3$) deterministically.
3. **Chemical Valency & Stoichiometry Balance (`chempy` / `RDKit`):**
   - Parses chemical reactions (`\ce{...}` or plain `A + B -> C + D`). Checks **elemental atom conservation** across reactants and products, **net ionic charge conservation**, and **valid chemical formula valency** (e.g., flagging `H3O` neutral or `NaCl2` in a balanced equation unless marked as an unbalanced exercise prompt!).

### 4.5 Agent 4: Accessibility & Speech Rule Engine (`SRE`) Voicing Auditor
- **Un-Delimited Math Regex + AST Scanner:** Scans plain HTML text nodes outside `<math>` / `\(...\)` for silent math leaks (e.g., `H2SO4`, `x2 + y2`, `10-5 m/s`, `sin θ = 1/2`, Unicode `±`, `×`, `÷`, `√` sitting in raw `<p>` text). Proposes 1-click wrapping into proper LaTeX/MathML!
- **Headless `speech-rule-engine` Execution (`SRE 5.0` Locale Gap Awareness):** Passes every formula in the HTML through `sre.toEnriched(mml)` and `sre.toSpeech(mml)` (`hi.json` Hindi mathmap ships natively in SRE 5.0, while **Telugu `te.json` and Marathi `mr.json` do not yet exist in SRE**—so our pipeline validates structural parse trees across all scripts and routes Telugu/Marathi math speech previews through English SRE + `VoiceStudio OmniVoice` cross-lingual prosody, while optionally emitting localized `mathmaps` contributions!):
  - If SRE emits `Error`, unmatched fence roles, or suspicious single-letter concatenation speech (like reading `Joule` as `"J times o times u times l times e"`), it flags an **Accessibility Voicing Defect**.
- **Structural HTML WCAG Check (`axe-core`):** Audits `<table>` header scopes, broken list hierarchies, heading skips, and missing `<img alt="...">`.

### 4.6 Agent 5: Mathematical Priority & Conformal Triage Formulation
For each passage $s_i$, let $\mathbf{e}_i \in \mathbb{R}^d$ be the vector of agent signals (VLM diff score, IndicBERT PLL anomaly, SymPy/Pint/Chem violation flags, SRE defect flag, structural alignment score).
1. **Calibrated Error Probability:** A lightweight Gradient Boosted / Logistic Calibrator predicts $p_i = P(\text{Error} \mid \mathbf{e}_i)$, calibrated via **Isotonic / Temperature Calibration**.
2. **Context-Aware Semantic Impact Multiplier $I(s_i) \in [1.0, 10.0]$:**
   $$I(s_i) = W_{\text{error\_type}}(s_i) \times M_{\text{section\_role}}(s_i)$$
   where $M_{\text{section\_role}} = 1.5$ for `definition` / `theorem_law` / `exam_question`, $1.2$ for `worked_example`, and $0.6$ for `preface` / `narrative`.
3. **Chapter-Stratified Split Conformal Auto-Accept Guarantee:**
   On a held-out **subject- & chapter-stratified** calibration set $\mathcal{D}_{\text{cal}}$ of human-audited textbook passages (preventing distribution drift between Physics, Chemistry, and Algebra chapters), we compute the conformal threshold $\hat{\tau}_{\alpha}$ via **Conformal Risk Control** (Angelopoulos et al.) such that the expected fraction of high-impact errors ($I \ge 6$) inside the **`GREEN (Auto-Accept)`** set satisfies:
   $$\mathbb{E}\left[ \text{CriticalErrorRate}(\{ s : \text{Risk}(s) \le \hat{\tau}_{\alpha} \}) \right] \le \alpha \quad (\text{e.g., } \alpha = 0.005)$$
   **Any passage with a deterministic syntax, `SymPy`/`Pint`/stoichiometry, or SRE error is hard-vetoed from `GREEN` (`Risk` forced to $\ge 90/100$).** We also explicitly tag code-mixed parenthetical glosses (`त्वरण (Acceleration)`, `విద్యుత్ ప్రవాహం (Electric Current)`) with `<span lang="en">` so they aren't falsely flagged as foreign-script OCR errors.

---

## 5. Front-End Proofreader Workbench & Backend API Specification

### 5.1 Ergonomic UX Designed for Maximum Human Throughput (3x–5x Faster Review)
- **Triage Dashboard:** Chapter heatmap showing `% Auto-Accepted (Confidence >= 99.5%)`, `% Needs Quick Check (AMBER)`, and `N Critical Issues (RED)` sorted strictly by **Expected Semantic Impact** (so if a proofreader only has 20 minutes, they fix 100% of formula-breaking errors first!).
- **3-Pane Synchronized Review Studio:**
  - **Left Pane (Source Truth):** High-DPI PDF viewer zoomed and highlighted directly on the aligned bounding box `[x1, y1, x2, y2]` of the active HTML passage.
  - **Center Pane (Actionable Diff & Code/WYSIWYG Editor):** Shows original HTML/LaTeX vs Agent-Proposed Correction with token-level diff highlighting, confidence badge, and plain-English/Indic explanation (*"Exponent flattened: PDF shows $10^{-19}$, HTML has `10-19`; dimensional check confirms Coulomb charge exponent"*).
  - **Right Pane (Live Visual + Assistive Audio Preview):** Live rendered HTML + MathJax **plus an embedded `Play Screen-Reader Voice (SRE)` button** (`[Spacebar]` shortcut) that voices both the *Broken Speech* and *Fixed Speech* aloud!
- **Keyboard-First Speed Workflow (WCAG 2.2 AA Accessible Workbench!):**
  - `J` / `K`: Next / Previous prioritized issue
  - `A`: Accept AI suggested fix & commit patch
  - `E`: Inline edit LaTeX / Indic text (with built-in Indic transliteration input IME via `Varnam` / `AI4Bharat IndicXlit`!)
  - `D`: Dismiss as false positive (logs hard-negative to Active Learning store)
  - `V`: Play SRE audio preview

### 5.2 Core Backend Data & API Contract (FastAPI + PostgreSQL)

```json
{
  "passage_id": "balbharati_sci10_mr_ch04_p052_u08",
  "book_metadata": {
    "board": "Maharashtra_Balbharati",
    "grade": 10,
    "subject": "Science_and_Technology_Part_1",
    "language": "mr",
    "script": "Devanagari"
  },
  "section_role": "theorem_law",
  "pdf_anchor": { "page": 52, "bbox_norm": [0.12, 0.41, 0.88, 0.53] },
  "html_xpath": "/html/body/main/section[4]/div[2]/p[3]",
  "original_html": "<p>ज्यूलच्या नियमानुसार निर्माण होणारी उष्णता <span>H = I2Rt</span> असते.</p>",
  "triage_decision": {
    "bucket": "RED_CRITICAL",
    "calibrated_error_prob": 0.994,
    "semantic_impact_weight": 9.5,
    "priority_risk_score": 94.4,
    "auto_accept_eligible": false
  },
  "detected_issues": [
    {
      "agent": "SRE_Accessibility_&_Symbolic_Physics",
      "category": "UNDELIMITED_MATH_AND_FLATTENED_EXPONENT",
      "explanation": "Joule's law of heating has flattened exponent 'I2' instead of I^2 and lacks MathML/LaTeX delimiters, causing screen readers to voice 'I two R t' instead of 'I squared R t' and violating dimensional energy [M L^2 T^-2].",
      "proposed_html": "<p>ज्यूलच्या नियमानुसार निर्माण होणारी उष्णता \\(H = I^{2}Rt\\) असते.</p>",
      "sre_speech_before": "H equals I2Rt",
      "sre_speech_after": "cap H equals cap I squared cap R t"
    }
  ]
}
```

### 5.3 Backend Patch Commit & Version Integrity
- `POST /api/v1/books/{book_id}/ingest` — Runs asynchronous Celery/Ray + LangGraph 5-agent verification pipeline with WebSocket progress streaming.
- `GET /api/v1/books/{book_id}/triage-queue?bucket=RED_CRITICAL&sort=risk_desc` — Fetches prioritized review queue.
- `POST /api/v1/passages/{passage_id}/resolve` — Atomically applies approved XPath DOM patch to the master HTML tree, creates an immutable Git revision commit (`gitpython` / DOM snapshot), re-runs `SRE` + `axe-core` regression checks on the patched node, and logs `(original, corrected, verdict)` to the **Active Conformal Recalibration Buffer**.

---

## 6. Complete Tech Stack

| Component | Technology Stack | Rationale |
| :--- | :--- | :--- |
| **Agent Orchestration** | `Python 3.12`, `LangGraph` (stateful cyclic verification graph with parallel fan-out across 4 specialist agents) | Deterministic state typing, parallel execution, auditable agent traces, zero brittle prompt chains. |
| **PDF Layout & Alignment** | `PyMuPDF (fitz)`, `DocLayout-YOLO` (`AI4Bharat IndicDLP` weights), `Surya OCR`, `RapidFuzz` | Pixel-accurate PDF-to-HTML alignment across multi-column Marathi, Telugu, Hindi, and English textbooks. |
| **Indic NLP & Multimodal AI** | `AI4Bharat IndicBERT v2` / `MuRIL`, `indic_nlp_library`, `Qwen2.5-VL-7B-Instruct` (vLLM local or API) | Native akshara tokenization, multilingual technical vocabulary support, and targeted equation crop diffing. |
| **Symbolic Science & A11y Verifiers** | `SymPy` + `latex2sympy2`, `Pint`, `chempy` / `RDKit`, Node.js microservice running **`speech-rule-engine (SRE)`** + `MathJax` + `axe-core` | Deterministic scientific & accessibility verification that catches errors LLMs miss. |
| **Uncertainty & Triage Calibration** | `scikit-learn` Isotonic Calibration + **Split Conformal Risk Control** custom module | Provable statistical bound on missed critical errors in the `Auto-Accept` bucket. |
| **Backend & Storage** | `FastAPI`, `PostgreSQL 16` + `pgvector`, `Redis` + `Celery`, `lxml` lossless HTML DOM patcher | Production-grade async pipeline preserving exact original HTML structure outside patched spans. |
| **Front-End Workbench** | `Next.js 15` (App Router, TypeScript), `TailwindCSS`, `PDF.js` (canvas bbox overlay), `CodeMirror 6` (HTML/LaTeX diff), `MathJax v3` + browser `speech-rule-engine` + `AI4Bharat IndicXlit` | Sub-50ms keyboard-driven proofreading UX with live screen-reader speech preview and native Indic typing. |

---

## 7. Dataset Construction & Rigorous Evaluation Plan

### 7.1 Benchmark Dataset (`IndicSTEM-ProofBench`)
1. **Real Transcriptions + Paired PDFs:** Telangana SCERT (Classes 8–10 Physical Science, Biology, Mathematics in Telugu & English) + Maharashtra Balbharati (Class 10 Science Part 1 & 2, Algebra/Geometry in Marathi, Hindi, English) + Prof. Sorge's provided HTML transcriptions.
2. **Controlled Multi-Severity Corruption Injection Benchmark (10,000 Passages):**
   - Inject realistic distribution of 6 error classes onto gold-verified chapters: flattened PDF exponents (`r^2 -> r2`), OCR sign/digit swaps (`- -> +`, `3 -> 8`), un-delimited math, Telugu *ottulu* & Marathi *matra* drops, domain antonym swaps (`अवतल <-> उत्तल`), legacy `Shree-Lipi` fragments, and minor narrative typos.

### 7.2 Quantitative Competition Metrics
1. **Workload Reduction @ 99.5% Critical Formula Recall:** Percentage of textbook passages safely routed to `GREEN (Auto-Accept)` while capturing $\ge 99.5\%$ of Severity $\ge 8.0$ scientific/formula errors in `RED`/`AMBER` (Target: **68–76% human workload reduction**!).
2. **NDCG@50 / Priority Ranking Efficiency Curve:** Plot `% of Total Semantic Damage Fixed` vs `% of Passages Reviewed by Human`. Show that reviewing just the **top 12% `RED` prioritized passages fixes >94% of total semantic-weighted error mass** (vs 12% for linear top-to-bottom proofreading!).
3. **Expected Calibration Error (ECE) & Conformal Empirical Coverage:** Prove `Auto-Accept` empirical critical error rate stays strictly below $\alpha = 0.5\%$.
4. **Human Proofreader Time-to-Fix Study:** Words/pages proofread per hour and residual error rate with `Pramana-STEM` Workbench vs manual side-by-side PDF/HTML proofreading.

---

## 8. Competition Demo Blueprint (Live "Jaw-Drop" Scenario)

1. Load a real **Maharashtra State Board Class 10 Science (Marathi & English)** chapter HTML + PDF into `Pramana-STEM`.
2. Show the Triage Summary bar instantly collapse **71% of clean passages into `GREEN Auto-Accepted (99.6% Conformal Guarantee)`** and highlight **7 `RED Critical` issues** at the top of the queue.
3. Click **Issue #1 (Risk 97.2/100):** Show a subtle transcription bug where Coulomb's Law or Joule's Heating Law had `I2Rt` (or a chemical reaction had `2H2O2` instead of `2H2O`, or Marathi `अवतल भिंग` had a positive focal length $+20\text{ cm}$).
4. Show **Agent 3 (`Pint` / `SymPy` / Stoichiometry)** + **Agent 1 (PDF Crop Diff)** pinpointing the exact token, click **`[V] Play SRE Screen-Reader Preview`** so Prof. Sorge hears the broken voicing vs fixed voicing live, and press **`[A] Accept Fix`** to watch the HTML DOM patch commit and re-pass `SRE` + `axe-core` in real time!


---

## 9. Extended Global SOTA Positioning, Linear Portal Findings & `VoiceStudio` / `OpenWhispr` Layer

### 9.1 Direct Alignment With Birmingham–IIT Delhi Foundational Literature & Global VLM Research
1. **Upstream Pipeline Continuity (*Sorge, Bansal, Jadhav, Garg, Verma, & Balakrishnan, ACM W4A 2020*):**
   - Our proofreading workbench directly targets the HTML+MathML output stage of the joint Birmingham–IIT Delhi STEM PDF conversion architecture, incorporating *Bansal, Balakrishnan, & Sorge (CSUN 2021)* cognitive-complexity weighting and *Garg et al. (DIEMS)* mathematical definition/theorem localization (`M = 1.5x` risk weight).
2. **Overcoming Modern VLM Formula Hallucinations (`Nougat`, `GOT-OCR 2.0`, `MinerU`, `olmOCR`):**
   - Recent 2023–2025 literature on `Nougat` (Blecher et al.) and `olmOCR` shows that end-to-end VLM parsers produce *syntactically valid* LaTeX that hallucinates signs, drops exponents, or swaps Greek symbols under scan noise—rendering LaTeX syntax compilers blind to semantic errors. Combining **Conformal Risk Control (*Angelopoulos et al., ICLR 2024*)** with deterministic **`SymPy` / `Pint` / Stoichiometry gatekeepers** provides finite-sample statistical safety guarantees ($\mathbb{E}[\text{CriticalError}] \le 0.5\%$).
3. **Cross-Medium Parallel Textbook Verification (Discovered via Linear Audit of `tsboardsolutions.com` & `ncertbooks.guru`):**
   - Because Telangana SCERT and Maharashtra `eBalbharati` publish **parallel chapters** of the exact same STEM syllabus across **English, Telugu, Marathi, Hindi, and RTL Urdu**, `Pramana-STEM` includes a **Cross-Medium Equation Invariance Agent**: Equation `(4.2)` in Telugu-medium or Marathi-medium Physical Science must be symbolically isomorphic (`SymPy` AST match!) to Equation `(4.2)` in the verified English-medium edition! Any divergence immediately pinpoints transcription corruption with near-100% precision!

### 9.2 Cross-Lingual Audio Preview (`VoiceStudio` `OmniVoice`) & Hands-Free Proofreading (`OpenWhispr`)
- **Unified Multilingual Preview (`VoiceStudio` `k2-fsa/OmniVoice` across 646 languages):** Proofreaders audition Marathi, Telugu, Hindi, or Urdu sentences containing embedded English `SRE` equation speech in **one unified, natural voice persona** via local `VoiceStudio (:3900)` without jarring TTS voice switches.
- **Hands-Free Voice Proofreading (`OpenWhispr` Local `Parakeet` / `Whisper` / `sherpa-onnx`):** Enables rapid voice commands (*"Accept fix"*, *"Next critical issue"*) and direct multilingual voice dictation into the HTML patch editor—making the proofreading workbench itself 100% operable by visually impaired domain experts!
