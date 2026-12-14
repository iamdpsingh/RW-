# Global State-of-the-Art Literature Synthesis (2019–2026) & Neural Voice Architecture
## Comprehensive Beyond-Sorge Research Landscape + `VoiceStudio` (`OmniVoice`) & `OpenWhispr` Integration

---

## 1. Purpose of This Monograph

To stand out globally in selection, a winning research proposal must demonstrate **two orthogonal depths of scholarship**:
1. **Ecosystem Mastery:** Deep familiarity with Prof. Volker Sorge's open-source stack (`Speech Rule Engine`, `MathJax`, `DIAGcess`, `PreFigure`, `ChemAccess`) and his joint IIT Delhi Assistech research (*Sorge, Bansal, Jadhav, Garg, Verma, & Balakrishnan*).
2. **Global SOTA Command (Beyond Sorge):** Mastery of the broader **2019–2026 international research frontier** across **SIGIR, ACL, EMNLP, ICLR, CVPR, ECCV, AAAI, KDD, ICDAR, CLEF ARQMath, CROHME, ACM CHI, ACM ASSETS, and W4A**—knowing *precisely* what existing models achieve, *where* they fail mathematically or ergonomically, and *why* our proposed architectures advance the state of the art.

---

## 2. Domain 1 Literature: Mathematical & Scientific Formula Classification, MIR & Semantic Enrichment

### 2.1 Evolution of Formula Representation & Classification Models (2019–2026)

| Landmark System / Paper | Authors & Venue | Core Representation & Mechanism | Strengths | Critical Limitations for Project 1 |
| :--- | :--- | :--- | :--- | :--- |
| **`Tangent-CFT`** | Mansouri et al. (*ACM SIGIR 2019*) | Extracts path tuples from **Symbol Layout Trees (SLT)** (visual presentation) and **Operator Trees (OPT)** (mathematical semantics), embedding them via `fastText` n-grams. | Captures 2D structural proximity without sequence flattening; strong on `NTCIR-12` & `ARQMath`. | Context-blind: embeds the isolated formula tree only—cannot distinguish `[A]` (matrix) from `[A]` (molarity) using surrounding prose. |
| **`MathBERT`** | Peng et al. (*arXiv / EMNLP Workshop 2021*) | Jointly pretrains Transformer on `(Surrounding Prose + LaTeX Tokens + Linearized OPT Nodes)` with **Masked Substructure Prediction** and **Context Correspondence**. | Proves fusing prose + AST tree structure boosts formula topic classification dramatically over LaTeX-only BERT. | `110M` parameter `BERT-base` (`~440 MB` FP32) is far too heavy and slow (`>80 ms/formula` on CPU) for client-side browser rendering of 110-formula textbook pages. |
| **`SciBERT` / `ChemBERTa` / `MatSciBERT`** | Beltagy et al. (*EMNLP 2019*); Chithrananda et al. (*2020*); Gupta et al. (*2022*) | Domain-pretrained Transformers over Semantic Scholar, PubChem SMILES, and materials science corpora. | Strong domain lexical priors on chemical names, physical units, and scientific prose. | Tokenizers fragment LaTeX/MathML control sequences (`\rightleftharpoons`, `<mmultiscripts>`) into meaningless sub-word shards; single-domain bias. |
| **`LaTeXML` + `ar5iv` Intent Research** | Bruce Miller, Deyan Ginev et al. (*NIST / W3C Math WG, 2020–2025*) | Converts >2M arXiv LaTeX papers into HTML5 + Presentation MathML; investigates macro- & grammar-driven W3C MathML 4 `intent` synthesis. | Gold-standard large-scale corpus (`ar5iv`) of real STEM formulas paired with disciplinary metadata. | Static compile-time Perl/XSLT rules require original author LaTeX macros—cannot run dynamically in a user's browser on pre-rendered Presentation MathML or AsciiMath. |
| **W3C MathML 4 `intent` & `MathCAT`** | Carlisle, Soiffer, Schubotz et al.; Neil Soiffer (*Rust `MathCAT`, 2022–2026*) | Introduces explicit `intent="concept($arg1, $arg2)"` (`:chemical-formula`, `:unit`) in MathML 4; `MathCAT` (used in NVDA/JAWS) applies deterministic pattern rules when `intent` is absent. | Eliminates screen-reader heuristics *once `intent` is present*; exceptional Nemeth/UEB Braille via `MathCAT`. | Deterministic `MathCAT` & `SRE` heuristics only inspect **inside** `<math>...</math>`, failing on cross-domain homographs (`LU`, `NO`, `^n C_r` vs `^{14}C`, `90^o`) that require surrounding DOM sentence context! |
| **ETS `ClearSpeak` vs. `MathSpeak`** | Frankel, Brownstein, Soiffer (*ETS*); Abraham Nemeth / Sorge (`SRE`) | `MathSpeak` prioritizes strict 1-to-1 structural unambiguity (*"start fraction... end fraction"*); `ClearSpeak` prioritizes natural classroom phrasing (*"one half m v squared"*). | Empirical studies with blind students show domain-appropriate `ClearSpeak` lowers working-memory load. | Choosing the right `ClearSpeak` / `Chemistry` / `Physics-Unit` preference currently requires manual user toggling rather than automatic context classification. |

### 2.2 How `SciIntent-Client` Advances Global SOTA
We bridge **`MathBERT`'s prose+OPT structural fusion** with **W3C MathML 4 `intent` sub-tree tagging** and **`MiniLM` (Wang et al., *NeurIPS 2020*) deep self-attention distillation**, shrinking a `110M` teacher ensemble down to a **`14M` INT8 (`13.8 MB`) `onnxruntime-web` WebGPU/WASM model** preceded by a `<0.2 ms` Tier-1 WASM GBDT cascade and an entropy-gated document-level Bayesian prior.

---

## 3. Domain 2 Literature: Scientific & Indic Post-OCR Proofreading, Hallucination Detection & Conformal Triage

### 3.1 Foundational IIT Delhi + Birmingham Papers & Modern Scientific VLM Literature

| Research Milestone | Authors & Venue | Key Contribution & Findings | Direct Implication for Project 2 (`Pramana-STEM`) |
| :--- | :--- | :--- | :--- |
| **Web-Accessible STEM from PDF** | Sorge, Bansal, Jadhav, Garg, Verma, Balakrishnan (*ACM W4A 2020*) | Seminal joint Birmingham–IIT Delhi architecture converting STEM PDFs into accessible HTML+MathML; identifies multi-column math, font encoding, and human QA bottlenecks. | **This is the exact upstream pipeline generating Project 2's HTML transcriptions!** Our proofreader plugs directly into its HTML output stage. |
| **Cognitive Complexity of Algebraic Equations** | Bansal, Balakrishnan, Sorge (*CSUN AT Conference 2021*) | Formalizes cognitive complexity metrics for audio-rendered algebra; demonstrates how structural corruption spikes blind listeners' cognitive load. | Justifies weighting **structural/formula errors ($W=9.0\text{–}10.0$)** an order of magnitude higher than prose typos ($W=1.0$). |
| **Locating Mathematical Definitions in Documents** | Garg, Jadhav, Bansal, Sorge, Balakrishnan (*DIEMS*) | Automatically detects formal definitions and theorems in STEM textbooks to aid non-linear screen-reader navigation. | Directly motivates our `section_role` classifier (`definition` / `theorem_law` multiplier $M = 1.5\times$ in `Expected Semantic Risk`). |
| **`Nougat` / `GOT-OCR 2.0` / `MinerU` / `olmOCR`** | Blecher et al. (*Meta, 2023*); Wei et al. (*2024*); Wang et al. (*2024*); Poznanski et al. (*AllenAI, 2025*) | End-to-end ViT/VLM scientific PDF-to-Markdown/LaTeX parsers. Documented failure mode: **fluent mathematical hallucination** (generating syntactically valid LaTeX with flipped signs, dropped exponents, or degenerated repetition loops under scan blur). | Proves why **syntax checking alone is insufficient**—a hallucinated formula `v = u + at^2` compiles cleanly in LaTeX! Requires visual crop diffing + symbolic `SymPy`/`Pint`/stoichiometry checks. |
| **AI4Bharat Indic NLP Suite (`IndicBERT v2`, `MuRIL`, `IndicBART`, `Bhashini`)** | Kakwani et al. (*EMNLP Findings 2020*); Doddapaneni et al. (*ACL 2023*); Khanuja et al. (*Google `MuRIL`, 2021*) | Pretrained multilingual encoders across 23 Indic languages; establishes *akshara*-level orthography modeling for Devanagari (Marathi/Hindi), Telugu, and Perso-Arabic Urdu. | Enables akshara-level Masked Pseudo-Log-Likelihood (PLL) anomaly detection without false-flagging valid morphologically inflected Marathi/Telugu words as OOV errors. |
| **Conformal Risk Control (CRC)** | Angelopoulos, Bates, Fisch, Lei, Schuster (*ICLR 2024*) | Generalizes Split Conformal Prediction from binary coverage to **any bounded monotone loss function** $\mathcal{L}(\hat{y}, y)$, providing finite-sample, distribution-free guarantees $\mathbb{E}[\mathcal{L}] \le \alpha$. | Lets `Pramana-STEM` mathematically **bound expected semantic formula error rate $\le 0.5\%$** inside the `Auto-Accept` bucket, overcoming neural overconfidence! |

---

## 4. Domain 3 Literature: Broadsheet Layout Analysis, Reading Order & Multimodal Chart Accessibility

### 4.1 Global Benchmarks & ACM CHI / ASSETS Accessible Visualization Systems

| System / Dataset | Authors & Venue | Technical Mechanism | How `SamacharAccess` Leverages & Extends It |
| :--- | :--- | :--- | :--- |
| **`DocLayNet` & `IndicDLP`** | Pfitzmann et al. (*IBM, KDD 2022*); AI4Bharat (*2024*) | `DocLayNet` (80k Western pages, 11 classes) vs. **`IndicDLP`** (11 Indic languages including **Hindi & Telugu**, 12 domains explicitly including **Newspapers**, **42 fine-grained region classes**). | Western layout models misclassify Devanagari *shirorekha* headlines as horizontal borders; fine-tuning `DocLayout-YOLO` on `IndicDLP` solves multi-column Hindi/Telugu broadsheets natively. |
| **`DocLayout-YOLO`** | Zhao et al. (*arXiv 2024*) | Introduces Global-to-Local Controllable Receptive Module (GL-CRM) and Mesh-candidate BestFit synthetic pretraining; >100 FPS document detection. | Real-time extraction of spanning headlines, L/U-shaped text columns, pull-quotes, tables, charts, jump-lines, and ad islands. |
| **`LayoutReader`, `XYLayoutLM` & `HRDoc`** | Wang et al. (*EMNLP 2021*); Gu et al. (*CVPR 2022*); Ma et al. (*AAAI 2023*) | Formulates reading order as seq2seq pointer networks (`LayoutReader`), learned Recursive XY-Cut trees (`XYLayoutLM`), and hierarchical document tree reconstruction (`HRDoc`). | Pure XY-Cut fails on **non-Manhattan interlocking L-shaped newspaper stories** and **cross-page jump-lines (`"Continued on Page 10"`)**; our Edge-GNN + VLM + Ruling-Line hard constraints generalize to non-Manhattan Indian broadsheets. |
| **`Newspaper Navigator`** | Benjamin C. G. Lee et al. (*Library of Congress, CIKM 2020*) | Large-scale visual content extraction (photos, headlines, cartoons, maps, ads) across 16M historical newspaper pages. | Inspires separating visual journalism (photos, charts, editorial cartoons) from commercial display advertisements. |
| **`DePlot` & `ChartGemma`** | Liu et al. (*Google, ACL Findings 2023*); Masry et al. (*2024*) | Modality conversion translating raster plot/chart images into structured underlying data tables and trend reasoning. | Powers our Business & Politics Infographic De-Renderer to recover exact numerical `<table scope="col">` grids from Sensex/budget/election charts. |
| **`Olli` & `MAIDR` vs. `DIAGcess`** | Zong, Satyanarayan et al. (*MIT, IEEE VIS / CHI 2022*); Seo et al. (*UIUC, ACM CHI 2024*); Sorge, Godfrey, Fitzpatrick (`DIAGcess`) | **`Olli`** generates hierarchical WAI-ARIA keyboard trees from Vega-Lite specs; **`MAIDR`** synchronizes **4 modalities** for blind chart exploration (**Sonification + Refreshable Braille + Natural Language + Review Mode**); **`DIAGcess`** links SVG `id`s to multi-layered XML abstraction graphs + `O`-key sonification. | Combining `DePlot`/`ChartGemma` raster extraction with **`DIAGcess` SVG+XML hierarchies AND `MAIDR`-style Braille/sonification cues** turns flat Indian newspaper PNG charts into born-accessible multimodal graphics! |

---

## 5. Domain 4 Literature: Handwritten STEM Recognition, Meta-Ink Topology & Blind Classroom Notes

### 5.1 HMER, Diagram/Arrow Parsing & Assistive Classroom Literature

| System / Benchmark | Authors & Venue | Technical Breakthrough | Gap Filled by `InkGraph-A11y` (Project 4) |
| :--- | :--- | :--- | :--- |
| **`CROHME` (2011–2023) & Google `MathWriting` (2024)** | Mouchère, Zanibbi et al. (*ICDAR*); Gervais et al. (*Google Research, 2024*) | `MathWriting` introduces **630,000 handwritten math expressions** (230k human + 400k synthetic), the largest HMER corpus to date. | Both datasets contain **clean isolated formulas only**—zero margin annotations, zero curved pointer arrows to sub-terms, and zero caret/brace edits. |
| **`CAN`, `CoMER` & `TAMER`** | Li et al. (*ECCV 2022*); Zhao et al. (*ECCV 2022*); Zhu et al. (*AAAI 2024*) | `CAN` adds symbol-counting auxiliary supervision; `CoMER` refines cross-attention coverage; **`TAMER` (Tree-Aware Transformer)** jointly decodes LaTeX sequences and AST parent-child relations to prevent bracket/fraction structural errors. | We harvest `TAMER`/`CoMER` cross-attention alignment maps + glyph connected components to project **pixel coordinates $(x,y)$ of arrow heads directly onto exact MathML AST sub-nodes (`<mrow>`)**! |
| **Handwritten Flowchart & Arrow Detectors (`Arrow-RCNN`)** | Schäfer, Stuckenschmidt et al. (*ICDAR 2021*); *Arrow-Guided VLM* (*2025*) | Specialized keypoint R-CNN detecting arrow shafts and `head`/`tail` endpoints in hand-drawn flowcharts; proves vanilla VLMs hallucinate arrow topology on crossing lines. | Freehand note arrows are longer, thinner, and snake across prose/ruled lines—motivating our **YOLOv11-Pose `[tail, head]` + Zhang-Suen Medial-Axis Curvature-Continuous Skeleton Tracer**. |
| **`Set-of-Marks (SoM)` Visual Prompting** | Yang et al. (*Microsoft Research, 2023*) | Overlaying alphanumeric ID markers on segmented regions boosts VLM spatial grounding accuracy dramatically. | Once our skeleton tracer deterministically pairs `(Source #A -> Target Sub-term #B)`, SoM prompting lets the VLM classify the **9-class STEM Pedagogical Relation** (`EXPLAINS_SUBTERM`, `MATHEMATICAL_CANCELLATION` vs `EDITORIAL_DELETION`, etc.) with near-zero topology hallucination. |
| **`AccessMath` & BANA Tactile Standards** | Davila, Zanibbi (*RIT, ICDAR/ASSETS*); Braille Authority of North America (*BANA*) | Extracts clean keyframes of handwritten whiteboard lectures for low-vision/blind navigation; BANA specifies minimum `3 mm` tactile line separation and Braille key callouts for swell-paper diagrams. | `InkGraph-A11y` compiles freehand classroom sketches into **both** interactive `DIAGcess` web SVGs **and** BANA-compliant `Liblouis` Nemeth/UEB Braille tactile SVGs! |

---

## 6. Next-Generation Neural Voice & Conversational Accessibility Layer (`VoiceStudio` + `OpenWhispr`)

Standard browser and desktop TTS synthesizers (eSpeak-NG, Windows SAPI, robotic Web Speech voices) create **two major accessibility failures** across our four projects:
1. **High Listening Fatigue on Long STEM Textbooks & Daily Newspapers:** Robotic formants degrade comprehension during 45-minute study sessions, especially when reading spoken equations generated by `Speech Rule Engine (SRE)`.
2. **Jarring Code-Switching Breaks in Multilingual Indian STEM & E-Papers:** An Indian Marathi, Telugu, or Hindi textbook/e-paper constantly switches mid-sentence between Indic script prose and English equations/acronyms (`"ज्यूलच्या नियमानुसार निर्माण होणारी उष्णता cap H equals cap I squared cap R t असते"` or `"RBI నేడు Repo Rate ను 6.5% వద్ద ఉంచింది"`). Traditional screen readers must violently swap between two incompatible TTS voices mid-sentence—or else fail to pronounce one of the scripts altogether!

### 6.1 Integrating `VoiceStudio` (`debpalash/VoiceStudio` — `k2-fsa/OmniVoice` Local Speech Platform)
`VoiceStudio` provides an open-source, 100% local, privacy-preserving speech server (`http://127.0.0.1:3900`) powered by **`k2-fsa/OmniVoice`** (a non-autoregressive diffusion language model trained on 581k hours across **646 languages**, running up to $40\times$ faster than real-time on local Metal/CUDA/CPU) alongside `CosyVoice 3`, `IndexTTS 2.5`, and `MLX-Audio`:

```mermaid
flowchart LR
    subgraph Semantic["1. Deterministic Semantic Text & Math Layer"]
        DOC["Accessible HTML5 + Enriched MathML<br/>(Projects 1, 2, 3, 4)"]
        SRE["Speech Rule Engine (SRE)<br/>(Deterministic Domain-Specific Math/Chem Speech String + Node IDs)"]
    end

    subgraph VoiceStudio["2. VoiceStudio Local Platform (127.0.0.1:3900)"]
        OMNI["k2-fsa / OmniVoice (646 Languages)<br/>Cross-Lingual Zero-Shot Single Voice Persona<br/>(Telugu / Marathi / Hindi + English STEM seamlessly)"]
        ALIGN["/v1/text-to-speech/{voice}/with-timestamps<br/>Word- & Character-Level Synchronized Alignment"]
    end

    subgraph OpenWhispr["3. OpenWhispr Local Voice Interaction"]
        ASR["Local Parakeet TDT / Whisper / sherpa-onnx<br/>(CoreML / Metal / WebSocket :3900/v1/audio/transcriptions/stream)"]
        CMD["Hands-Free Voice Actions<br/>Proofreader Dictation | E-Paper Section Jump | Equation Sub-Term Query"]
    end

    DOC --> SRE --> OMNI --> ALIGN
    ASR --> CMD --> DOC
```

### 6.2 Concrete Architectural Wins Across All 4 Projects
1. **Zero-Hallucination Division of Labor (`SRE` Semantics $\to$ `OmniVoice` Acoustic Prosody):**
   - **Crucial Engineering Principle for Prof. Sorge:** We **never** ask a generative neural audio model to interpret raw LaTeX directly (which could misread `10^{-19}`!). **Speech Rule Engine (`SRE`)** deterministically computes the exact spoken words and pause markers first, and **`VoiceStudio` (`OmniVoice`)** renders that verified text string into natural, low-fatigue human prosody!
2. **Unified Cross-Lingual Teacher Voice Across 646 Languages (Projects 2 & 3):**
   - Because `k2-fsa/OmniVoice` supports cross-lingual zero-shot voice cloning across **Telugu, Marathi, Hindi, Urdu, Tamil, Gujarati, Kannada, Bengali, and English**, a single warm academic persona speaks both the Marathi/Telugu textbook sentence *and* the embedded English SRE mathematical speech string smoothly without switching voices!
3. **Character- & Word-Level Timestamped Karaoke Highlighting for Low-Vision & Dyslexic Students:**
   - Calling `VoiceStudio`'s `POST /elevenlabs/v1/text-to-speech/{voice_id}/with-timestamps` returns `audio_base64` paired with exact character start/end millisecond offsets (`X-OmniVoice-Alignment: recognized`), enabling **synchronized word-by-word and MathJax sub-term karaoke highlighting**!
4. **`OpenWhispr` Privacy-First Local Voice Dictation & Conversational Navigation (Projects 2, 3 & 4):**
   - Leveraging `OpenWhispr`'s on-device ASR architecture (`NVIDIA Parakeet TDT`, `Whisper.cpp`, `sherpa-onnx` on Apple Neural Engine / CUDA / CPU with zero cloud telemetry):
     - **In Project 2 (`Pramana-STEM` Workbench):** Human proofreaders (including blind proofreaders!) can dictate Indic/English corrections hands-free directly into the HTML patch editor.
     - **In Project 3 (`SamacharAccess`) & Project 4 (`InkGraph-A11y`):** Visually impaired students can navigate complex broadsheets or handwritten derivations by voice (*"Jump to Business tables"*, *"Read the margin annotation on term one"*, *"Repeat denominator"*).
