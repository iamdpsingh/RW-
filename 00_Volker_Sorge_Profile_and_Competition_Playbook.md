# Prof. Volker Sorge — Insider Dossier, Technical Ecosystem & Global Competition Playbook

---

## 1. Executive Profile: Who You Are Presenting To

**Prof. Volker Sorge** (`github.com/zorkow`) is one of the world's foremost authorities on **STEM Document Analysis, Mathematical & Chemical Accessibility, and Assistive Web Engineering**. Understanding his exact software ecosystem, academic philosophy, and active field deployments in India gives you an asymmetric competitive edge over global applicants who treat these four prompts as generic "AI wrapper" tasks.

### Key Roles & Institutional Anchors
1. **Professor of Document Analysis and Accessibility** — School of Computer Science, **University of Birmingham (UK)**. Background rooted in **automated theorem proving, mechanized reasoning, symbolic computation, computer algebra, and document/diagram recognition**.
2. **Lead for Assistive Technology, MathJax Consortium** — Architect of MathJax's accessibility stack (`a11y`), powering accessible STEM rendering across millions of web pages, PreTeXt textbooks, LibreTexts, Moodle, WeBWorK, and arXiv HTML.
3. **Creator & Principal Maintainer of Speech Rule Engine (`speech-rule-engine` / SRE)** — Open-source TypeScript/JavaScript engine (originally developed with Google's Accessibility Engineering team for **ChromeVox**, also embedded in **MathJax**, **EquatIO**, **PreTeXt**, etc.) that converts Presentation MathML into enriched **Semantic Trees (`data-semantic-*`)**, multi-lingual **spoken descriptions** (`MathSpeak`, `ClearSpeak`, `ChemSpeak`/chemistry domain rules), and **tactile Braille** (Nemeth, UEB, EuroBraille).
4. **Founder & CTO, Progressive Accessibility Solutions (`progressiveaccess.com`)** — Builds production frameworks for **Accessible Chemical Diagrams (`ChemAccess`)**, **Interactive Accessible Diagrams & Infographics (`DIAGcess`)**, and accessible STEM textbook remediation with partners such as **Benetech / Bookshare**, **Dedicon**, **ViewPlus**, and **Texthelp**.
5. **Adjunct / Visiting Collaborator with IIT Delhi (`Assistech` Lab / Prof. M. Balakrishnan / Raised Lines Foundation)** — Deeply engaged in solving the **STEM & information accessibility bottleneck in India**: converting Indian State Board & NCERT textbooks (Hindi, Marathi, Telugu, English, etc.) into accessible HTML/EPUB/DAISY and tactile graphics for blind and low-vision students across India.

---

## 2. Decoding Volker Sorge's Engineering Philosophy (How He Judges Proposals)

Because Prof. Sorge comes from **symbolic AI, formal logic, mechanized reasoning, and production browser accessibility**, he evaluates AI architectures through a very specific lens:

### What WILL Impress Him Immediately (Green Flags)
1. **Respecting & Extending His Existing Stack Rather Than Ignoring It:**
   - Directly integrating with **`Speech Rule Engine (SRE)`** (`setupEngine`, `toEnriched`, `toSpeech`, `data-semantic-type`, `data-semantic-role`), **`MathJax v3/v4` `renderActions` hooks**, **W3C MathML 4 `intent` attributes**, **`PreTeXt`**, and **`DIAGcess`** (SVG `id`s paired with hierarchical XML abstraction graphs for keyboard navigation).
2. **Neuro-Symbolic / Hybrid Precision Over Pure LLM Hallucination:**
   - Using AI/ML *where heuristics break down* (contextual disambiguation, layout/reading-order graphs, OCR error triage, spatial arrow grounding) while pairing it with **deterministic structural validators** (AST parsers, `SymPy` symbolic verification, `Pint` dimensional analysis, `RDKit` stoichiometry checks, `axe-core` WCAG validators, Split Conformal Risk calibration).
3. **True Screen-Reader & Low-Vision Ergonomics (Beyond "Alt-Text"):**
   - Blind STEM readers **cannot comprehend a complex equation or diagram from a single flat string of alt-text** due to high cognitive/working-memory load. Prof. Sorge champions **hierarchical structural exploration** (drilling down/up sub-expressions with arrow keys, progressive summarization, synchronized visual focus zoom for low-vision users, SSML prosody pauses, and Nemeth/UEB Braille via `Liblouis`).
4. **Latency, Privacy, and Zero-Cost Scalability:**
   - Client-side browser execution (`ONNX Runtime Web`, `WebGPU` + `WASM SIMD` in `Web Workers`, <15 MB quantized models, <5 ms per formula) for web readers, and cost-aware calibrated triage for backend Indian textbook/e-paper pipelines operating at national NGO/state-board scale.
5. **Deep Awareness of Real Indian Document Artifacts:**
   - Knowing *why* Indian PDFs break: **legacy non-Unicode font encodings** (`Kruti Dev`, `Shree-Lipi`, `Chanakya`, `Anu Script Manager` Telugu), **Indic akshara/conjunct/matra vertical stacking** (`ottulu` in Telugu, `shirorekha` & `juktaksharas` in Marathi/Hindi Devanagari), flattened superscripts (`10^{-3}` turning into `10-3` or `103`), and code-switched English+Indic STEM terminology requiring proper HTML `lang="..."` tags so NVDA/TalkBack/VoiceOver switches TTS voices cleanly.

### What Will Instantly Get You Rejected (Red Flags to Avoid)
- **Red Flag 1:** *"We will send every formula on a webpage to OpenAI GPT-4o API to generate an MP3 audio description."*
  - *Why it fails:* Violates Project 1's explicit **Client-side AI models** requirement, adds 1–3 seconds of network latency per formula (a page like `chem.libretexts.org` has 110+ MathJax spans!), costs money per page view, hallucinates numbers/signs, and destroys SRE's sub-expression keyboard navigation!
- **Red Flag 2:** *"For Project 2, we will auto-rewrite the entire textbook with an LLM."*
  - *Why it fails:* LLMs silently "hallucinate-fix" textbook prose or alter valid scientific statements. Project 2 specifically asks to **assess reliability, weight error significance (formula error >> intro typo), auto-accept high-confidence passages, and triage uncertain high-impact issues into a human proofreader workbench**.
- **Red Flag 3:** *"For Project 3 or 4, we will run OCR and dump Markdown text."*
  - *Why it fails:* Plain Markdown loses WCAG 2.2 AA/AAA landmarks, data-table `<th scope="col">` bindings, chart/infographic semantics, cross-page newspaper jump-lines, and in Project 4 completely destroys **handwritten arrows, sub-term annotations, algebraic cancellation slashes vs editorial deletions, and diagram topology**.

---

## 3. Forensic Connection Between the 4 Projects (The Unified Vision)

```mermaid
flowchart LR
    subgraph Core["Prof. Volker Sorge's Open-Source Assistive Core"]
        MJ["MathJax v3 / v4"]
        SRE["Speech Rule Engine (SRE)"]
        MML4["W3C MathML 4 intent"]
        DIAG["DIAGcess SVG + XML Explorer"]
    end

    P1["Project 1: SciIntent-Client<br/>Sub-4ms Client-Side ONNX/WebGPU<br/>Formula & AST Sub-Term Classifier"] --> MJ & SRE & MML4
    P2["Project 2: Pramana-STEM<br/>5-Agent Indic STEM Proofreader<br/>SymPy/Pint/RDKit + Conformal Triage"] --> SRE & MJ
    P3["Project 3: SamacharAccess<br/>IndicDLP Broadsheet Story Stitcher<br/>Cross-Page Jump-Lines + WCAG 2.2"] --> DIAG
    P4["Project 4: InkGraph-A11y<br/>Meta-Ink Arrow Skeleton Tracer<br/>Sub-Term MathML Anchor + Sketch SVG"] --> SRE & MML4 & DIAG
```

Notice that these four projects are **four pieces of Prof. Sorge's grand assistive technology pipeline**:
- **Project 1 (Formula Classification)** upgrades the **browser/rendering layer** (`MathJax` + `SRE`) so online STEM books (`PreTeXt`, `LibreTexts`, converted HTML textbooks) automatically select the right domain speech rules (Math vs. Physics vs. Chemistry) at zero latency.
- **Project 2 (Indian Textbook Proofreading)** solves the **human QA bottleneck** in digitizing Indian State Board STEM textbooks (`TS-SCERT`, `Balbharati`) into accessible HTML.
- **Project 3 (Accessible E-Papers)** unlocks **daily civic, business, and political news** (`Hindustan Times`, `Dainik Bhaskar`, `Tribune`, `Live Hindustan`, `Eenadu`) for blind and low-vision Indian students preparing for competitive exams (UPSC, banking, university studies) and daily life.
- **Project 4 (Handwritten Notes Conversion)** solves the **classroom peer-note bottleneck**, turning non-linear annotated handwritten STEM lecture notes (arrows, margin insertions, cancellations, sketches) into navigable accessible HTML + MathML + `DIAGcess` diagrams.

---

## 4. Strategic Head-to-Head Comparison Matrix (Choosing or Pitching Your Project)

| Dimension | Project 1: Formula Classification | Project 2: Textbook Proofreading | Project 3: Accessible E-Papers | Project 4: Handwritten Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Closest to Sorge's Personal Codebase** | **10/10** (Directly plugs into `SRE` & `MathJax`) | **9/10** (Directly accelerates his India textbook HTML pipeline) | **8/10** (Connects layout AI, WCAG, and `DIAGcess` infographics) | **9.5/10** (Deep document/diagram recognition + STEM semantics) |
| **Expected Global Competition Crowding** | Medium-High (many will build naive BERT classifiers, few will do AST sub-expressions + client-side WebGPU + SRE hooks) | Medium (many will build generic grammar checkers, almost nobody will build Neuro-Symbolic `SymPy`/`Pint`/`RDKit` + Conformal Triage) | Medium-High (many will do basic PDF OCR, few will solve Slippy-Map tiles + `IndicDLP` + cross-page jump-lines + `DIAGcess` charts) | Medium (many will wrap VLM OCR, almost nobody will build Dual-Stream Meta-Ink Arrow Skeleton Tracing + Sub-Term MathML Anchoring) |
| **Public Data Availability Today** | **Immediate** (Live PreTeXt, LibreTexts, arXiv LaTeX/MathML, `mhchem` corpora) | **High** (TS-SCERT & Maharashtra PDFs public; synthetic corruption injection + Sorge provides real HTML transcriptions) | **Immediate** (Live Indian e-papers available daily in English, Hindi, Telugu) | **Medium-High** (CROHME, IAM, Im2LaTeX + synthetic meta-ink arrow/annotation overlay engine + self-collected STEM notes) |
| **Live Demo "Wow" Factor in Pitch** | **Very High** — Live Chrome Extension on the 3 exact prompt URLs switching SRE speech in `<4ms` offline! | **Very High** — Live 3-pane workbench catching a fatal Physics exponent/sign bug via `Pint`/`SymPy` + playing SRE audio preview! | **Massive** — Dropping a live *Eenadu* / *Bhaskar* broadsheet page and navigating stories & stock charts via keyboard + NVDA/VoiceOver! | **Jaw-Dropping** — Drawing a curved arrow to one term in a handwritten physics equation and hearing MathJax Math Explorer read the annotation on that exact sub-term! |
| **Core Technical Risk & Mitigation** | *Risk:* Ambiguous hybrid formulas (Physical Chemistry) & bundle size.<br>*Fix:* 2-level AST node tagging + `<15MB` INT8 ONNX cascade. | *Risk:* False confidence on subtle math OCR bugs.<br>*Fix:* Split Conformal Risk Control + deterministic `SymPy`/`Pint` checks. | *Risk:* Interlocking L-shaped columns & legacy Indic fonts.<br>*Fix:* `IndicDLP` fine-tuned `DocLayout-YOLO` + GNN/VLM stitcher. | *Risk:* Long intersecting curved arrows missed by patch VLMs.<br>*Fix:* Medial-axis stroke skeleton tracer + SoM VLM classification. |

---

## 5. High-Stakes Q&A Defense Playbook (Questions Prof. Sorge Will Ask You)

### Q1 (Project 1): *"SRE already has chemical formula heuristics (`chem-formula`) and `mhchem` produces macros like `\ce{}`. Why do we even need ML classification?"*
> **Winning Answer:** "Two critical reasons we verified directly on your three example pages:
> First, in the wild—and even in converted PreTeXt books like `sklkarn.github.io/alphysi`—authors frequently omit semantic macros: `alphysi` writes `\(Joule (J) = N.m;\)` and `\(KE_f\)` inside raw math mode without `\pu{}` or `\mathrm{}`, and thousands of web pages write `H_2O` or `SO_4^{2-}` in plain LaTeX without `\ce{}`.
> Second, token-local heuristics cannot resolve **cross-domain homographs** without surrounding prose context: `\(LU\)` in David Austin's *Understanding Linear Algebra* is an $LU$ matrix factorization, whereas `Lu` is Lutetium; `\(C\)` can be Carbon, Coulombs, Capacitance, or an integration constant; `\(\rightarrow\)` means 'approaches/maps to' in calculus, 'implies' in logic, and 'yields' in chemistry; and Physical Chemistry equations like the Nernst equation mix calculus (`\ln`) with chemical concentrations (`[\text{Ox}]`) inside the *same* expression. Our two-level client-side classifier fuses a 64-token surrounding DOM text window with the MathML AST to resolve both global domain and sub-tree MathML 4 `intent` in under 5 milliseconds inside a browser Web Worker."

### Q2 (Project 2): *"LLMs often have poorly calibrated confidence scores. How can a human proofreader trust your 'accept with confidence' bucket on scientific textbooks?"*
> **Winning Answer:** "We never trust raw LLM self-reported confidence. Instead, we separate **Error Probability ($P$)** from **Semantic & Accessibility Impact ($I$)**, and calibrate acceptance thresholds using **Split Conformal Risk Control** on a held-out validation set of ground-truth Indian textbook pages. Even more importantly, any passage containing mathematical, physical, or chemical notation cannot enter the `Auto-Accept` bucket solely via language-model probability—it must pass three deterministic **Neuro-Symbolic Gatekeepers**: (1) visual crop-to-rendered-MathJax glyph consistency, (2) `Speech Rule Engine` parse/voicing sanity check (catching un-delimited math like `x2` or broken braces), and (3) where applicable, `SymPy` step-equivalence, `Pint` dimensional homogeneity, or stoichiometric atom-balance checks. That gives a mathematical upper bound on missed high-severity errors while letting clean prose bypass manual review."

### Q3 (Project 3): *"Screen reader compliance tools like `axe-core` can report 0 violations even when a converted newspaper page is completely unusable for a blind reader. How do you prevent 'technical compliance without usability'?"*
> **Winning Answer:** "That is the classic WCAG trap: an HTML page with every paragraph dumped in wrong column order and `alt='image'` passes naive syntax checks while being gibberish. We enforce **Semantic & Structural Usability** across four layers beyond `axe-core`: (1) **Article-Coherent Reading Order** using `IndicDLP`-fine-tuned layout segmentation + GNN/VLM story clustering + cross-page jump-line stitching (`'Continued on Page 12'`), (2) **Strict Heading & Landmark Grammar** (`<nav>` section index $\rightarrow$ `<h2>` Section $\rightarrow$ `<article>` with `<h3>` Headline + metadata byline), (3) **Multilingual Micro-Tagging** (`lang='te'`, `lang='hi'`, `lang='en'`) at the span level so NVDA/TalkBack dynamically switches Indic and English TTS engines without mangling pronunciation, and (4) **Structured Data Extraction for Business/Politics Graphics**, converting charts and tables into navigable `<table scope='col'>` grids and `DIAGcess` multi-layered SVG/XML hierarchies."

### Q4 (Project 4): *"What happens when a student draws a crossed-out slash over a term in a handwritten math derivation, versus crossing out a word they wrote by mistake?"*
> **Winning Answer:** "In prose, a strikethrough is almost always an editorial deletion that can be hidden in clean reading mode. In STEM derivations—fractions, units, balanced chemical equations, or limit simplifications like $\not{v_0 t}$ when $v_0 = 0$—a diagonal slash is **pedagogical information** ('cancels out' or 'vanishes under condition X'). Our Meta-Ink Relation Classifier explicitly distinguishes `EDITORIAL_DELETION` from `MATHEMATICAL_CANCELLATION` and `ASYMPTOTIC_REDUCTION` (e.g., an arrow through a term pointing to $0$). For `MATHEMATICAL_CANCELLATION`, we preserve the term in MathML (`<menclose notation='updiagonalstrike'>` plus an explicit MathML `intent` / SRE speech attribute: `'cancelled quantity x minus 1'`) and link any attached condition arrow via `aria-details`!"

---

## 6. Winning Execution & Presentation Formula

Regardless of whether you pitch **one chosen project** or **present across the track**, structure your presentation to Prof. Sorge in this exact 5-part cadence:

1. **Forensic Problem Demonstration (First 90 Seconds):** Show a *real failure* on his own example URLs (e.g., SRE reading `Joule (J) = N.m` on `sklkarn.github.io/alphysi`, a Telugu/Marathi State Board PDF flattening `10^{-19}` into `10-19`, an *Eenadu* e-paper tile map exposing zero accessible DOM text, or a VLM losing a curved margin arrow pointing to a single term in a physics equation).
2. **Neuro-Symbolic & Accessibility-Native Architecture:** Present the clean layered architecture showing exactly how AI perception connects to **formal verification** and **W3C / SRE / MathJax / DIAGcess standards**.
3. **Working Prototype / Live Screen-Reader Proof:** Do **not** only show visual UI slides! Record or run a **30-second live NVDA / VoiceOver / MathJax Math Explorer / SRE audio demonstration** proving how a blind student actually experiences your output via keyboard navigation.
4. **Rigorous Quantitative Evaluation:** Present domain-specific metrics (e.g., Browser P95 inference latency `< 5ms` & Macro-F1 on hard cross-domain homographs for Project 1; Human Proofreading Effort Reduction `@ 99.5%` Formula Error Recall for Project 2; Reading Order Kendall's $\tau$ & Screen-Reader Task Completion Time for Project 3; Arrow Endpoint Attribution F1 & Sub-Expression Anchor Accuracy for Project 4).
5. **Co-Design with Visually Impaired Users:** Explicitly include structured usability evaluation with blind and low-vision STEM students (testing keyboard cognitive load, verbosity levels, and Braille output).

---

## 7. Index of Deep-Dive Engineering Blueprints in This Workspace

1. **Project 1 Blueprint:** `01_Project1_AI_Classification_of_Scientific_Formulas.md`
2. **Project 2 Blueprint:** `02_Project2_Automatic_Proofreading_of_Indian_Textbooks.md`
3. **Project 3 Blueprint:** `03_Project3_Accessible_EPapers.md`
4. **Project 4 Complete Unabridged Master Handbook (including all 10 Theory Pillars, Proposal, Dual-Factor Study, 12-Q FAQ, 2013–2026 Papers, SOTA + Voice Architecture & 10-URL Forensics):** `04_Master_Project4_InkGraph_A11y_Complete_Handbook.md`


---

## 8. Newly Added Deep-Research Extensions in This Dossier

- **Key Joint Birmingham–IIT Delhi Papers to Cite Explicitly in Your Pitch:**
  1. *Sorge, Bansal, Jadhav, Garg, Verma, & Balakrishnan (ACM W4A 2020):* **"Towards generating web-accessible STEM documents from PDF"** — Directly establishes the PDF-to-HTML STEM textbook conversion pipeline behind Project 2.
  2. *Bansal, Balakrishnan, & Sorge (CSUN AT Conference 2021):* **"Evaluating Cognitive Complexity of Algebraic Equations"** — Proves why audio-rendered equation errors create catastrophic cognitive load spikes for blind students.
  3. *Bansal, Kumar, Sorge, & Balakrishnan (DIEMS):* **"Rule based Mathematics and Layout Analysis of PDF"**.
  4. *Garg, Jadhav, Bansal, Sorge, & Balakrishnan (DIEMS):* **"Locating Mathematical Definitions in a Document"** — Validates prioritizing formal definitions and theorems in screen-reader navigation and proofreading triage.
- **Consolidated Project 4 Compendium:**
  5. **Complete Unabridged Project 4 (`InkGraph-A11y`) Handbook (Parts I–XIX):** `04_Master_Project4_InkGraph_A11y_Complete_Handbook.md` (consolidates all 20 Project 4, reference paper, global SOTA + `VoiceStudio`/`OpenWhispr`, and 10-URL forensic audit documents into a single canonical volume).
