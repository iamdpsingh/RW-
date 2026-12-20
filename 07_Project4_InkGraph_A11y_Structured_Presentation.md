# Project 4 (`InkGraph-A11y`): Structured Research & Engineering Presentation

**Presenter Standard:** Direct · Polite · Strictly Structured · Focused on Main Points · Zero Unverified Promises  
**Target Audience:** Prof. Volker Sorge & Technical Review Panel  
**Total Pacing:** 11 Focused Slides (`~13–15 minutes`) + Open Technical Q&A  
**Supporting Full Technical Reference:** [04_Master_Project4_InkGraph_A11y_Complete_Handbook.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/04_Master_Project4_InkGraph_A11y_Complete_Handbook.md) · [05_Project4_InkGraph_A11y_Final_Pitch_Deck_and_Professor_Defense.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/05_Project4_InkGraph_A11y_Final_Pitch_Deck_and_Professor_Defense.md) · [master_research_papers_reference_2013_2026_projects_1_2_4.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/master_research_papers_reference_2013_2026_projects_1_2_4.md)

---

## Presentation Structure Overview (11-Slide Spine)

| Slide | Section | Main Question Answered | Target Time |
| :---: | :--- | :--- | :---: |
| **1** | **Title & Core Thesis** | What are we building, and how does it respect your ecosystem? | `0:45` |
| **2** | **Why It Matters** | Why does this problem urgently affect blind STEM learners? | `1:00` |
| **3** | **What Problem We Solve** | Where do current OCR tools & 2025–2026 VLMs actually fail? | `1:30` |
| **4** | **Brainstorming & Methodology** | *How* did we systematically arrive at this architecture? | `1:30` |
| **5** | **Dual-Track System Architecture** | How do From-Scratch (`~50M`) and Fine-Tuned tracks share one contract? | `1:30` |
| **6** | **Critical Modules (1 & 2)** | How do we protect ink and trace crossing arrows to exact pixels? | `1:15` |
| **7** | **Critical Modules (3 & 4)** | How do we ground MathML ASTs, 3-way slashes, and freehand sketches? | `1:15` |
| **8** | **Critical Module (5): Compiler & `SRE 5.0`** | How do we guarantee accessible, zero-hallucination output? | `1:30` |
| **9** | **Limitations, Edge Cases, Failures & Risks** | Where can this system fail, and how do we detect and mitigate it? | `1:30` |
| **10** | **Ecosystem Synergy (P1–P3 $\leftrightarrow$ P4) & 2013–2026 Research Lineage** | How do all 4 projects reinforce each other, and what peer-reviewed lineage backs every module? | `1:15` |
| **11** | **Evaluation, 12-Week Plan & Polite Ask** | What is verified today, how do we validate rigorously, and how do we start? | `1:00` |

---

## Slide 1: Title & Core Thesis

### On-Slide Content
- **Project:** `InkGraph-A11y` — *Spatial-Semantic Conversion of Handwritten STEM Notes into Accessible Digital Documents*
- **Core Thesis:** Handwritten STEM notes are **not linear text**. They are **2D spatial-semantic hypergraphs** where arrows, cancellations, insertions, and sketches carry the actual reasoning.
- **Approach:** A **Dual-Track** research and engineering system (**Track A:** From-Scratch `~50M` specialist pipeline vs. **Track B:** Fine-Tuned open-weight models) compiling deterministically into **WCAG 2.2 AA HTML5, W3C MathML 4 `intent`, `SRE 5.0`, `DIAGcess`, and BANA Braille**.
- **Honesty Principle:** Everything presented distinguishes clearly between **facts empirically verified today** and **hypotheses to be tested during execution**.

### Direct Spoken Delivery (`~45 sec`)
> *"Thank you very much for your time, Professor Sorge. I would like to present a concise, structured proposal for Project 4—converting handwritten STEM lecture notes into genuinely accessible documents. Rather than treating handwritten notes as flat OCR, we formulate the task as reconstructing a 2D spatial-semantic hypergraph that compiles deterministically into MathJax, Speech Rule Engine, MathML 4 `intent`, `DIAGcess`, and tactile Braille. Throughout this presentation, I will focus on the core problem, how we reasoned our way to this design, the five critical modules, and our honest limitations and risks."*

---

## Slide 2: Why It Matters

### On-Slide Content
- **The Classroom Bottleneck:** Visually impaired STEM students depend heavily on peer-shared and teacher-shared handwritten notes for derivations, exam tips, and step-by-step intuition.
- **Why Printed-Textbook Pipelines Alone Are Not Enough:** Even when textbooks become accessible, day-to-day classroom learning happens on ruled paper, whiteboards, and tablet annotations.
- **Cost of Lost Structure:** When annotations are stripped or scrambled, blind students lose *why* a step happened—not just a word—leading to severe cognitive overload (consistent with Bansal, Balakrishnan & Sorge, CSUN 2021) and dependence on sighted readers.
- **Goal:** Enable **independent, non-linear, low-cognitive-load study** using standard screen readers (`NVDA`, `VoiceOver`), interactive diagrams (`DIAGcess`), and tactile graphics (`Raised Lines` / BANA standards).

### Direct Spoken Delivery (`~60 sec`)
> *"Why does this matter? In university and high-school STEM courses—especially in India and globally—textbooks are only half the learning material. The other half is handwritten lecture derivations shared among classmates and teachers. Today, even if a student runs an OCR tool on a classmate's notebook photo, the output flattens the page and strips away the teacher's visual logic. That forces blind students to spend exhausting working memory piecing derivations back together or waiting on sighted help. Our goal is independent, structured comprehension using standard assistive tools."*

---

## Slide 3: What Problem We Solve (And the 2025–2026 SOTA Gap)

### On-Slide Content
**Six Recurring Classroom Failures When Flattening Handwritten Notes:**
1. **Sub-Expression Pointer Arrows:** Margin note (*"Dropped from rest $\Rightarrow u=0$"*) pointing specifically to $ut$ inside $s = ut + \frac{1}{2}at^2$ gets detached paragraphs away.
2. **Long Curved & Crossing Arrows (`>300 px`):** Vision Transformer coarse patches ($14\times 14$ / $28\times 28$) fracture thin 1–2 px ink curves (`<0.08%` of pixels) and swap `(tail, head)` endpoints.
3. **Algebraic Cancellations vs. Editorial Mistakes:** $\cancel{m}gh = \frac{1}{2}\cancel{m}v^2$ is a mathematical step; crossing out `"accelerashun"` is a typo. OCR either deletes both silently or emits broken symbols.
4. **Caret Insertions (`^`), Grouping Braces (`{`/`}`) & Emphasis Boxes:** Above-line edits scramble sentence order; boxed key laws lose landmark priority.
5. **Freehand STEM Sketches & Lab Tables:** Free-Body Diagrams, circuits, coordinate plots, and `Trial | Mass | Time` grids are dropped or reduced to flat, non-navigable one-line captions.
6. **Current 2024–2026 SOTA Gap:**
   - **HMER:** `TAMER` (AAAI 2025), `PosFormer` (2024), `Uni-MuMER` (NeurIPS 2025 Spotlight), and `MathWriting` (2024) solve *isolated* formulas—and `HMER-Bench` (2026, *"Seeing Symbols, Missing Structure"*) confirms VLMs still struggle on 2D structure.
   - **Diagrams & Notes:** `hdFlowmind` (2024), `NoTeS-Bank` (ICDAR 2025), `AutoDiagram-1000-v1` (2026), `Mathpix Snip`, and `ink2html` do not unify **pixel-exact sub-expression MathML anchoring + 3-way cancellation semantics + `SRE 5.0` / `DIAGcess` / BANA compilation**.

### Direct Spoken Delivery (`~90 sec`)
> *"Here is the exact problem we solve. Standard tools—from `Mathpix` and `ink2html` to recent 2025–2026 benchmarks like `Uni-MuMER`, `NoTeS-Bank`, and `AutoDiagram-1000-v1`—either handle isolated formulas or isolated diagrams, or output flat Markdown. On a real physics notebook page, six specific structures break: curved margin arrows targeting one sub-term inside an equation, crossing arrows shattered by coarse ViT patches, algebraic cancellations confused with scribbled typos, caret insertions and braces, and freehand diagrams reduced to vague alt-text. We bridge the gap from raw 2D meta-ink directly to exact MathML sub-trees and interactive accessible graphics."*

---

## Slide 4: Brainstorming & Methodology — How We Arrived at This Solution

### On-Slide Content
**First-Principles Design Funnel (Why Earlier Candidate Approaches Were Rejected):**

```mermaid
flowchart LR
    I1["Idea 1: Single Frontier VLM<br/>(Image -> Markdown/HTML)<br/>REJECTED: Patch fracture on arrows,<br/>no pixel-exact mrow IDs, unfaithful CoT"]
    I2["Idea 2: COCO Detector +<br/>Nearest-Box Matching<br/>REJECTED: Hollow-box paradox on curved<br/>arrows, Stride-8 drops 10px carets,<br/>softmax suppresses overlapping slashes"]
    I3["Idea 3: Pure Small Scratch<br/>Pipeline Only (No Baselines)<br/>REJECTED: Weak scientific proof;<br/>unclear where pretraining beats scratch"]
    FIN["Final Methodology:<br/>Dual-Track Pluggable Hypergraph<br/>Shared Deterministic Geometry & Compilers<br/>+ Track A (~50M Scratch) vs. Track B (Fine-Tuned)"]

    I1 --> I2 --> I3 --> FIN
```

**Three Core Principles That Shaped the Final Design:**
1. **Separate Geometry From Semantics:** Let exact signal processing and graph algorithms trace 1–2 px crossing strokes (`0` neural parameters); let neural networks recognize symbols and pedagogical intent.
2. **Never Let Neural Models Emit Accessibility Markup Directly:** Every learned output passes through a strict **`NoteGraph v1.0` schema** and deterministic `lxml` + `SRE 5.0` + `axe-core` compiler.
3. **Test Both Paradigms Honestly (Dual-Track):** Instead of guessing whether From-Scratch or Fine-Tuning wins, put **Track A (`~50M` scratch)** and **Track B (fine-tuned open-weight models)** behind the exact same contract and measure both on writer-disjoint real notes.

### Direct Spoken Delivery (`~105 sec`)
> *"I want to be transparent about how we arrived at this solution. During brainstorming, we tested three simpler designs first and rejected each for concrete technical reasons. First, prompting a single VLM from image to HTML fails because coarse vision patches break thin crossing arrows, text decoders cannot guarantee pixel-exact `<mrow>` bindings, and recent CoT faithfulness studies show written VLM explanations often omit hidden shortcuts. Second, off-the-shelf COCO detectors with nearest-box matching fail because curved arrows have 98% empty bounding boxes, Stride-8 drops tiny carets, and softmax suppresses slashes that overlap equations. Third, building only a from-scratch model without fine-tuned baselines would leave open whether pretrained models perform better. That systematically led to our final methodology: isolate deterministic geometry and accessibility compilation in a shared core, and benchmark a compact ~50M From-Scratch Track A directly against a Fine-Tuned Track B behind one strict `NoteGraph` contract."*

---

## Slide 5: Dual-Track System Architecture (`NoteGraph` Hypergraph)

### On-Slide Content
**Formal Formulation:** Reconstruct $\mathcal{G} = (\mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}, \; \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}, \; \Phi_{\text{node}}, \; \Phi_{\text{edge}})$ over 9 pedagogical relations (`EXPLAINS_SUBTERM`, `STEP_TRANSITION_REASON`, `MATHEMATICAL_CANCELLATION`, `ASYMPTOTIC_REDUCTION`, `EDITORIAL_DELETION`, `CARET_INSERTION`, `BRACE_GROUPING`, `SYMBOLIC_REFERENCE`, `EMPHASIS_ENCLOSURE`).

```mermaid
flowchart TD
    IN["Input: Smartphone Photo / Scan / Tablet PDF (PyMuPDF Vector Fast Path)"]
    S1["1. Restoration: Dewarp (DewarpNet-8M | FT UVDoc) -> CIELAB + 2D FFT RuledLineEraser"]
    S2["2. Meta-Ink Topology: Detector (InkDet-FPN-14M | FT RT-DETR) -> 0-Param CurvatureTracer"]
    S3["3. Grounded Transcription: HMER (InkHMER-12M | FT Uni-MuMER) + HTR (InkHTR-10M | FT TrOCR) + Sketch (RANSAC/BIC + Stroke-GNN)"]
    S4["4. Graph & Calibration: Relation Graph (NoteGAT-4M | QLoRA Qwen2.5-VL SoM) -> Calibrated Abstention Gate"]
    S5["5. Deterministic Compilers: NoteGraph v1.0 -> WCAG 2.2 AA HTML5 + MathML 4 + SRE 5.0 Adapter + DIAGcess + BANA Braille"]

    IN --> S1 --> S2 --> S3 --> S4 --> S5
```

- **Track A (From-Scratch `~50M`):** Built for `<2.2 GB` VRAM, offline privacy, Apache-2.0/MIT cleanliness, full white-box inspectability.
- **Track B (Industry Fine-Tuned):** Fine-tuned `UVDoc`, Apache-2.0 `RT-DETR` (`YOLOv11` benchmarked separately due to `AGPL-3.0`), `Uni-MuMER`/`TAMER` + BBox head, STEM-safe `TrOCR` LoRA, and `Qwen2.5-VL-7B` QLoRA + `vLLM` constrained JSON.

### Direct Spoken Delivery (`~90 sec`)
> *"Here is the complete 5-stage pipeline. At every learned stage, the `NoteGraph` contract accepts either Track A—a compact 50-million-parameter specialist pipeline designed for offline, low-VRAM deployment—or Track B, fine-tuned open-weight models including `Uni-MuMER` and QLoRA `Qwen2.5-VL-7B` with constrained JSON decoding. Critically, vector-PDF extraction, ruled-line erasure, crossing-arrow topology, geometric sketch fitting, confidence abstention, and accessibility compilation are shared deterministic modules. That means both tracks are evaluated apples-to-apples, and we can even deploy a confidence-routed hybrid if Track B excels on messy cursive outliers."*

---

## Slide 6: Critical Modules — Part 1 (Modules 1 & 2)

### On-Slide Content

| Critical Module | Why It Is Mission-Critical | Core Mechanism (Shared + Dual-Track) |
| :--- | :--- | :--- |
| **Critical Module 1: Physical Restoration & Vector Fast Path** | Curved ruled notebook lines fool detectors and break thin arrows—yet naive line deletion destroys horizontal `\frac` and `=` bars. | • **Tablet PDF Bypass:** `PyMuPDF get_drawings()` extracts native vector strokes directly when available.<br>• **Ordering Theorem:** Always dewarp *before* 2D FFT (`DewarpNet-8M` or fine-tuned `UVDoc`) so ruled lines collapse into discrete harmonics $(0, \pm k H/\Delta y)$.<br>• **Chroma-Gated Comb Notch:** Normalize CIELAB $L^*$ shadows, notch *only* periodic ruled harmonics, and gate by chrominance ($M_{\text{rule}} \approx 0$ on dark pen strokes so `\frac` bars stay 100% untouched). |
| **Critical Module 2: Meta-Ink Perception & `CurvatureTracer`** | Connects long curved and intersecting arrows to the exact pixel sub-term before semantic reasoning begins. | • **Dual-Stream Detection:** Track A Stride-4 `InkDet-FPN-14M` (12-ch overlapping sigmoid + `clDice`, CenterNet, Adaptive Wing `(tail, head)` tips, Associative Embedding) vs. Track B fine-tuned `RT-DETR`/`YOLOv11`.<br>• **Zero-Param `CurvatureTracer`:** Zhang-Suen thinning $\to$ EDT spur pruning (shielding arrowhead barbs) $\to$ brotherhood Double-Y merging $\to$ directed line-graph $\mathcal{L}(G)$ Elastica Dijkstra $\to$ global Hungarian assignment $\to$ scale-normalized **Cone LCA** (promoting sibling leaf ties `u`/`t` to parent `<mrow>`). |

### Direct Spoken Delivery (`~90 sec`)
> *"Let me walk through our five critical modules, starting with Restoration and Topology. Module 1 enforces a simple Ordering Theorem: dewarp notebook curl before applying 2D FFT, then erase only periodic low-contrast ruled harmonics using CIELAB chroma gating so high-contrast pen fraction bars and equals signs pass through completely untouched—while digital tablet PDFs bypass restoration via `PyMuPDF`. Module 2 solves long crossing arrows: our detector predicts overlapping meta-ink masks and sharp `(tail, head)` keypoints, and our zero-parameter `CurvatureTracer` runs brotherhood junction merging, directed line-graph Elastica Dijkstra, and global Hungarian assignment so crossing arrows cannot swap without forcing an unphysical U-turn, before Cone LCA snaps the arrowhead onto the exact `<mrow>`."*

---

## Slide 7: Critical Modules — Part 2 (Modules 3 & 4)

### On-Slide Content

| Critical Module | Why It Is Mission-Critical | Core Mechanism (Shared + Dual-Track) |
| :--- | :--- | :--- |
| **Critical Module 3: Symbol-Grounded HMER & Verbatim Margin HTR** | Arrows cannot attach to `<mrow>` without leaf bounding boxes; default `MathWriting` breaks SRE; default `TrOCR` autocorrects Audit-Mode typos. | • **4 Mandatory `MathWriting` Overrides:** Restore `\binom{n}{r}`, restore `\sin`/`\cos`/`\log` + `&#x2061;`/`&#x2062;`, preserve `\vec`/`\hat`/`\mathcal`, add native `\cancel`/`\cancelto`.<br>• **HMER:** Track A `InkHMER-12M` (`CoMER` ARM + `PosFormer` with `"C"` cancellation branch + `TAMER` $T\times T$ matrix + **supervised leaf BBox head**) vs. Track B fine-tuned `Uni-MuMER` (NeurIPS 2025) + BBox adapter.<br>• **Margin HTR:** Track A `InkHTR-10M` (`64×4` hybrid CTC-Attention, 110-char STEM vocab, masked `TrOCR` KD) vs. Track B STEM-protected `TrOCR` LoRA—evaluated explicitly on **Literal Typo Retention**. |
| **Critical Module 4: Relational Graph, 3-Way Slashes & Sketch De-Rendering** | Distinguishes mathematical cancellations from editorial mistakes, recovers 2-column reading order, and turns freehand sketches into navigable diagrams. | • **Relation & Slash Graph:** Track A `NoteGAT-4M` (`GATv2` over 8-sector `DocGraphLM` D-LoS $\cup$ skeleton edges + soft algebraic symmetry + `P_next` Kahn reading order + lab tables) vs. Track B QLoRA `Qwen2.5-VL-7B` (Set-of-Marks + constrained JSON).<br>• **Sketch De-Renderer:** Domain-agnostic Stages A–C (label masking, RDP + corner split, multi-model RANSAC + BIC for lines/arcs/zigzags/Béziers) $\to$ `Stroke-GNN-2M` (FBDs, circuits, plots) with **spatial-quadrant fallback** for unseen diagrams. |

### Direct Spoken Delivery (`~90 sec`)
> *"Modules 3 and 4 handle grounded transcription and relational understanding. In Module 3, we discovered that training directly on `MathWriting`'s default normalizer breaks Speech Rule Engine by collapsing `\binom` into a matrix and stripping `\sin`, so both tracks enforce four accessibility-safe normalizer overrides plus supervised leaf bounding boxes for disjoint symbols like `=` and touching cursive pairs like `ut`. For margin prose, we explicitly guard against pretrained decoders autocorrecting Audit-Mode typos or shorthand like `u=0`. In Module 4, `NoteGAT-4M`—benchmarked against QLoRA `Qwen2.5-VL-7B` with Set-of-Marks—resolves our 9 pedagogical relations, 3-way slashes, and 2-column reading order, while RANSAC/BIC plus `Stroke-GNN-2M` converts freehand sketches into clean vector primitives with a domain-agnostic quadrant fallback."*

---

## Slide 8: Critical Module 5 — Deterministic Compiler, Verified `SRE 5.0` Finding & Abstention

### On-Slide Content
- **Empirically Verified Today Against Live `speech-rule-engine@5.0.0-rc.5`:**
  - `<menclose notation="updiagonalstrike"><mi>m</mi></menclose>` $\rightarrow$ ClearSpeak natively speaks **`"crossed out m"`**.
  - `<mover intent="reduces-to($term,$val)"><menclose notation="updiagonalarrow"><mrow arg="term"><mi>u</mi><mo>&#x2062;</mo><mi>t</mi></mrow></menclose><mn arg="val">0</mn></mover>` $\rightarrow$ `toEnriched()` preserves `intent`, `arg`, and `data-semantic-role="updiagonalarrow"`, **but `toSpeech()` ignores `intent`**, speaking `"enclosed with diagonal arrow u t with 0 above"`.
  - **Our Fix (`IntentToSREAdapter`):** Emit standard W3C MathML 4 `intent` + `arg` (forward-compatible with `MathCAT`) **and** register a lightweight `SpeechRuleStore` rule on `overscore[@role='updiagonalarrow']` so `SRE 5.0` immediately speaks **`"u t reduces to 0"`**.
- **Progressive Disclosure (Controlling Cognitive Load):**
  - **Clean Study Mode (default):** `<del>` silent, caret `<ins>` spliced inline, margin notes accessed on demand via `Alt+A` / `Alt+Backspace` focus return on exact `<mrow>`.
  - **Audit Mode (`Alt+M`):** Explicitly voices editorial `<del>` and `<ins>` edits.
- **Calibrated Abstention + Synchronized Outputs:**
  - Low-confidence links/formulas emit `data-confidence="low"` ARIA verification cues (never silent hallucinations).
  - Outputs **WCAG 2.2 AA HTML5 (`0` `axe-core` errors)**, **`DIAGcess` 3-level SVG+XML (`O`-key sonification)**, **BANA Tactile SVG (`≥1.5pt`, `≥3mm`) + `Liblouis` `.brf`**, and optional deterministic `SRE -> VoiceStudio (OmniVoice)` speech.

### Direct Spoken Delivery (`~90 sec`)
> *"Module 5 is our deterministic accessibility compiler—zero neural generation at the output boundary. Crucially, we already ran live verification against `speech-rule-engine 5.0.0-rc.5`: ClearSpeak voices `<menclose notation='updiagonalstrike'>` cleanly as `'crossed out m'`, whereas on `<mover>` with `updiagonalarrow`, `toEnriched()` preserves W3C `intent` and `arg`, yet `toSpeech()` ignores the `intent` template. So we emit standard MathML 4 `intent` and add a small `IntentToSREAdapter` rule so SRE voices `'u t reduces to 0'` cleanly today. We also enforce Progressive Disclosure—Clean Study Mode versus `Alt+M` Audit Mode—and calibrated abstention so uncertain handwriting raises an explicit caution cue rather than misleading a blind student."*

---

## Slide 9: Limitations, Edge Cases, Potential Failures & Risks

### On-Slide Content

**Known Technical Limitations & Hard Edge Cases:**
1. **Severely Illegible or Overlapping Scribbles:** No OCR/HMER model guarantees 100% accuracy on extreme cursive or heavily overwritten ink $\rightarrow$ handled via calibrated abstention (`data-confidence="low"`), never silent guesswork.
2. **Faint Pencil / Heavy Bleed-Through / `>20 px` Pen Lifts:** Can fragment `CurvatureTracer` skeletons $\rightarrow$ mitigated by `clDice`, Associative Embedding distance in Hungarian cost, collinear jump edges, and `NoteGAT`/VLM D-LoS fallback.
3. **Ambiguous Arrow Targets:** Arrows pointing vaguely between symbols (`u` vs `t`) $\rightarrow$ Cone LCA tie-promotion climbs deterministically to `<mrow>` (`u t`).
4. **Unseen Diagram Archetypes (Organic Chem, 3D Geometry):** Beyond FBDs, circuits, and 2D plots, semantic netlists do not apply $\rightarrow$ graceful degradation to clean RANSAC SVG + Level 0/1 spatial-quadrant `DIAGcess` + BANA tactile SVG.
5. **Verbal Overload Risk:** Excessive annotations can exhaust screen-reader users $\rightarrow$ Progressive Disclosure (`Study` vs. `Audit`) validated via NASA-TLX.

**Structured Project Risk Matrix:**

| Risk | Likelihood | Impact | Early Detection Signal | Concrete Mitigation & Scientific Pivot |
| :--- | :---: | :---: | :--- | :--- |
| **1. Sim-to-Real Gap on Track A `InkHMER-12M`** | Medium–High | High | `>12%` ExpRate gap on 100-page real val split (W7–8) | Upgrade physical rasterizer (bleed-through, nib pressure) + writer-disjoint real fine-tune; **Pivot:** report gap honestly and deploy Track C Hybrid (`Uni-MuMER` + Track A topology). |
| **2. Pretrained `TrOCR` Autocorrects Typos / `u=0`** | High | Medium | Typo Retention `<85%` on Audit val split (W4) | Upweight symbolic/typo spans in Track B LoRA; **Pivot:** route short margin/symbolic crops to `InkHTR-10M`. |
| **3. `RealSTEM-Notes-500` Collection / IAA Delay** | Medium | High | `<250` annotated pages by W6 | Start collection in W2; pre-label via Walking Skeleton + double-annotate 50-page overlap ($\kappa \ge 0.85$); **Pivot:** lock rigorous writer-disjoint `250`-page v1.0 before scaling to 500. |
| **4. `YOLOv11` `AGPL-3.0` Licensing Conflict** | High (if ignored) | Medium | License audit (W1) | Keep Track A 100% MIT/Apache-2.0 and use Apache-2.0 `RT-DETR` in Track B; isolate `YOLOv11` strictly to benchmark scripts. |
| **5. Pipeline Error Cascading** | Medium | High | Stage-by-stage drop in Ablations `A1`–`A3` (W9) | Cross-stage redundancy (`NoteGAT` D-LoS + lexical overlap backs up `CurvatureTracer`) + bounded Evaluator-Optimizer `lxml`/`SRE` repair. |

### Direct Spoken Delivery (`~90 sec`)
> *"Because this is a serious research and engineering project, I want to be completely direct about limitations, edge cases, and risks. First, severely illegible handwriting, heavy bleed-through, and pen lifts over 20 pixels remain hard edge cases; our response is explicit low-confidence abstention rather than silent hallucination. Second, unseen diagram types beyond FBDs, circuits, and 2D plots degrade gracefully to clean vector SVGs with spatial-quadrant `DIAGcess` trees rather than guessing fake physics. Third, our risk matrix tracks five concrete hazards—including sim-to-real gap on `InkHMER-12M`, pretrained `TrOCR` autocorrecting Audit-Mode typos, real-note annotation pace, and `YOLOv11` `AGPL-3.0` licensing—each with an early weekly detection signal and a clean scientific pivot so even mixed results yield publishable findings."*

---

## Slide 10: Ecosystem Synergy (Projects 1, 2 & 3 $\leftrightarrow$ Project 4) & 2013–2026 Research Lineage

### On-Slide Content

**How All Four Projects Connect Into One Modular STEM Accessibility Stack:**

```mermaid
flowchart LR
    P1["Project 1: SciIntent-Client<br/>(<5ms MathML 4 Domain Intent<br/>& ClearSpeak Disambiguation)"]
    P2["Project 2: Pramana-STEM<br/>(SymPy/Pint/chempy Verification,<br/>IndicBERT v2 & Conformal Risk Control)"]
    P3["Project 3: SamacharAccess<br/>(Non-Manhattan Reading Order,<br/>Chart/Table De-Rendering & WCAG CI)"]
    P4["Project 4: InkGraph-A11y<br/>(Core Handwritten STEM Note<br/>Hypergraph & A11y Compiler)"]

    P1 -- "Disambiguates handwritten homographs<br/>(|v| vs |A|, LU, 90^o, HBr)" --> P4
    P2 -- "Verifies derivation math/units +<br/>bounds error risk + Indic margin notes" --> P4
    P3 -- "Shares reading-order GNN, plot/table<br/>DIAGcess/MAIDR & axe-core CI" --> P4
    P4 -- "Returns IntentToSREAdapter PR,<br/>DIAGcess compiler & 3-pane review UX" --> P1 & P2 & P3
```

| Companion Project | Future Integration Into Project 4 (`InkGraph-A11y`) | Reusable Assets Project 4 Gives Back |
| :--- | :--- | :--- |
| **Project 1 (`SciIntent-Client`)** | Plugs `<5 ms` client-side MathML 4 `intent` + `SupCon` / `MathBERT`-distilled domain classifier into Stage 5 HTML5 so handwritten homographs (`|v|` norm vs. `|A|` determinant, `LU`, `90^{o}`, `NO`) select the right `ClearSpeak` / Physics / Chemistry SRE rules automatically. | `IntentToSREAdapter` (`overscore[@role='updiagonalarrow']` + physics unit/degree rules) directly expands SRE speech coverage. |
| **Project 2 (`Pramana-STEM`)** | Plugs `ReAct`/`PAL` neuro-symbolic verifiers (`SymPy` with `local_dict` guard, `Pint`, `chempy`), **Conformal Risk Control** (`ICLR 2024`), and `IndicBERT v2`/`MuRIL` into Stage 4/5—validating handwritten derivation steps, mathematically bounding abstention risk, and supporting multilingual Indian classroom notes (Hindi/Marathi/Telugu/Urdu + English). | Shared 3-pane human-review workbench + `Alt+M` Audit Mode diff paradigm + `VoiceStudio` (`OmniVoice`) cross-lingual speech. |
| **Project 3 (`SamacharAccess`)** | Shares non-Manhattan reading-order graphs, `DePlot`/`ChartGemma` raster chart/table recovery, `MAIDR`+`DIAGcess` multimodal graphics, multilingual `lang="..."` micro-tagging, and automated `Playwright` + `axe-core` WCAG 2.2 AA CI gates. | Domain-agnostic RANSAC/BIC vectorization + `DIAGcess` 3-level SVG+XML & BANA tactile pipeline. |

**Grounded 2013–2026 Research Lineage (From [master_research_papers_reference_2013_2026_projects_1_2_4.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/master_research_papers_reference_2013_2026_projects_1_2_4.md)):**

| Core Pillar | Connected Peer-Reviewed Lineage (2013–2026) | Direct Role in `InkGraph-A11y` |
| :--- | :--- | :--- |
| **Foundations** | `Word2Vec` (2013) $\to$ `Attention Is All You Need` (2017) $\to$ `BERT` (2018) $\to$ `Scaling Laws` (2020) + `KD` (2015) $\to$ `InstructGPT` (2022) $\to$ `CoT` (2022) | Motivates compact STEM vocabularies, Transformer HMER/HTR decoders, selective offline distillation, and structured multi-step derivation graphs. |
| **HMER (Lineage 4A)** | `DenseNet` (2017) $\to$ `WAP` (2017) $\to$ `BTTR` (2021) $\to$ `CAN` (2022) $\to$ `CoMER` (2022) $\to$ `MathWriting` (2024) $\to$ `PosFormer` (2024) $\to$ `TAMER` (AAAI 2025) $\to$ `Uni-MuMER` (NeurIPS 2025) $\to$ `HMER-Bench` (2026) | Powers Track A `InkHMER-12M` (DenseNet + ARM + PosFormer-C + TAMER + BBoxes) and Track B fine-tuned `Uni-MuMER`. |
| **Detection & Topology (4B–4C)** | `Zhang-Suen` (1984) $\to$ `FPN` (2017) + `AE` (2017) + `Kendall` (2018) + `CenterNet` (2019) + `AWing` (2019) + `clDice` (2021) + `Arrow-RCNN` (2021) + `GNHK` (2021) + `UVDoc` (2023) $\to$ `Writing Order Recovery` (2024) + `hdFlowmind` (2024) + `AutoDiagram-1000-v1` (2026) | Directly grounds Stage 1 (`DewarpNet-8M`/`UVDoc`), Stage 2A (`InkDet-FPN-14M`), Stage 2B (`CurvatureTracer` brotherhood merging), and Stage 3B (`InkHTR-10M`). |
| **Graphs, VLMs & Calibration (4D + Cross-Project)** | `GAT` (2018) $\to$ `GATv2` (ICLR 2022) $\to$ `Set-of-Mark` (2023) $\to$ `DocGraphLM` (2024) $\to$ `Qwen2.5-VL` (2025); plus `MathBERT` (2021), `SupCon` (2020), `IndicBERT v2` (2023), `ReAct`/`PAL` (2023), `Conformal Risk Control` (ICLR 2024) | Drives Track A `NoteGAT-4M` (8-sector D-LoS + dynamic attention), Track B QLoRA `Qwen2.5-VL`, calibrated abstention, and P1/P2 future hooks. |
| **Accessibility Standards (4E)** | `DIAGcess` (Fitzpatrick, Godfrey & Sorge) · `MathJax` & `SRE 5.0` (Sorge) · `W3C MathML 4.0 Intent` (`arXiv:2407.06720`) · `BANA Tactile` & `Liblouis` | Non-negotiable target standards for Stage 5 deterministic compilation. |

### Direct Spoken Delivery (`~75 sec`)
> *"Finally, we deliberately designed Project 4 so it is not an isolated island—it connects cleanly to your other three projects and builds on a clear 2013–2026 peer-reviewed lineage. Once `InkGraph-A11y` compiles handwritten notes into HTML5 and MathML, Project 1's client-side formula classifier can plug directly into Stage 5 to disambiguate handwritten homographs like `LU` or `|A|` using surrounding text. Project 2's `SymPy`/`Pint` symbolic verifiers, Conformal Risk Control, and `IndicBERT v2` can plug into our calibration gate to catch algebraic derivation errors and support multilingual Indian classroom notes. And Project 3 shares our non-Manhattan reading-order graphs, `DIAGcess` plot extraction, and `axe-core` WCAG CI. Every module traces directly back to established papers—from `FPN`, `clDice`, `UVDoc`, and `GATv2` through `MathWriting`, `PosFormer`, `TAMER`, and `Uni-MuMER`—into your `SRE`, `MathML 4`, and `DIAGcess` standards."*

---

## Slide 11: Rigorous Validation, 12-Week Execution Plan & Polite Closing

### On-Slide Content
- **Strict Evaluation Protocol (Zero Synthetic-Only Claims):**
  - **Benchmark:** Writer-disjoint `RealSTEM-Notes-500` (`20–25` writers, `100` val / `400` locked blind test; IAA Cohen's $\kappa \ge 0.85$, $\ge 95\%$ AST agreement).
  - **Metrics:** Long crossing arrow F1 (`>300 px`), AST Anchor Acc, 9-Rel Macro-F1, Slash Confusion, ExpRate, Literal Typo Retention, P95 latency & VRAM, `0` `axe-core` errors.
  - **Human Usability:** Within-subjects blind/low-vision STEM study measuring **NASA-TLX cognitive load**, **5-question relational comprehension**, and **keystroke efficiency**.
- **De-Risked 12-Week "Walking Skeleton First" Schedule:**
  - **W1:** `NoteGraph v1.0` + deterministic compiler + `IntentToSREAdapter` + `axe-core` CI.
  - **W2:** Classical `RuledLineEraser` + `CurvatureTracer` + Track B zero-shot wrappers (**working end-to-end skeleton by Day 14**).
  - **W3–4:** `STEM-NoteGraph-50K` data physics + Track B fine-tuned baselines + `make eval`.
  - **W5–10:** Incremental Track A (`~50M`) module swaps, Ablations `A1`–`A3`, Calibrated Abstention & Track C Hybrid comparison.
  - **W11–12:** Locked blind test, blind UX study, open-source repo & `SRE 5.0` adapter PR.

### Direct Spoken Delivery (`~60 sec`)
> *"To close: we will evaluate every hypothesis on writer-disjoint real classroom notes and with real screen-reader usability testing—not synthetic numbers alone. Engineering-wise, our 'Walking Skeleton First' schedule ensures we deliver the verified compiler and `SRE 5.0` adapter in Week 1, a working end-to-end skeleton by Day 14, fine-tuned Track B baselines by Week 4, and incremental Track A comparisons through Week 10—all gated by automated `axe-core` and regression CI. Professor Sorge, thank you sincerely for listening. I would be grateful for your critique—especially on our `IntentToSREAdapter` approach, our evaluation priorities, and where you feel this work can best serve your ecosystem."*

---

## Quick Delivery Checklist (Before Presenting)
- [ ] **Tone Check:** Polite, calm, direct—pause after Slide 4 (Methodology) and Slide 8 (`SRE 5.0` finding) in case Prof. Sorge wants to ask an immediate technical question.
- [ ] **Main Points Check:** Speak the 3–4 headline takeaways on each slide rather than reading every table cell word-for-word.
- [ ] **Truth Check:** Never state target hypotheses (`>90%`, `0.78 s/page`) as already-measured results; clearly state what is verified today (`SRE 5.0.0-rc.5` live check + DOM forensics + published literature) vs. what will be measured in Weeks 3–12.
- [ ] **Backup Ready:** Keep [05_Project4_InkGraph_A11y_Final_Pitch_Deck_and_Professor_Defense.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/05_Project4_InkGraph_A11y_Final_Pitch_Deck_and_Professor_Defense.md) open for the 28-question Q&A bank, [master_research_papers_reference_2013_2026_projects_1_2_4.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/master_research_papers_reference_2013_2026_projects_1_2_4.md) for any paper lineage question, and [04_Master_Project4_InkGraph_A11y_Complete_Handbook.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/04_Master_Project4_InkGraph_A11y_Complete_Handbook.md) for any deep equation lookup.
