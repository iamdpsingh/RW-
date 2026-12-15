# Project 4 (`InkGraph-A11y`): Complete Research-to-Build Handbook

**Source Repository:** [iamdpsingh/RW-](https://github.com/iamdpsingh/RW-)  
**Primary Focus:** Project 4 — *Conversion of Handwritten Notes (`InkGraph-A11y`)*  
**Ecosystem Alignment:** Prof. Volker Sorge's STEM Accessibility Stack (**MathJax v3/v4**, **Speech Rule Engine (SRE)**, **W3C MathML 4 `intent`**, and **DIAGcess**)  
**Secondary Appendix:** Project 1 (`SciIntent-Client`) & Project 2 (`Pramana-STEM`) for free-time exploration

## 1. Problem Forensics: Why Conventional OCR & VLMs Fail

Project 4 is explicitly **not** a flat Markdown + LaTeX wrapper around Mathpix, TrOCR, or GPT-4o/Gemini. Modern handwriting recognition can transcribe isolated lines of text, yet it systematically destroys the **spatial and semantic annotations** that carry pedagogical meaning in real classroom STEM notes.

| Failure Mode on Handwritten STEM Notes | What Standard OCR / VLMs Do | Why It Breaks Accessibility | How `InkGraph-A11y` Solves It |
| :--- | :--- | :--- | :--- |
| **Sub-expression pointer arrows** (margin note *"vanishes since $u=0$"* pointing to $ut$ in $s = ut + \frac{1}{2}at^2$) | Outputs equation, then dumps margin note as an orphan line paragraphs below (or guesses the wrong term). | A blind student cannot tell which term vanishes or why. | Traces arrow skeleton to exact pixel $(x, y)$ and binds `aria-details` to the exact MathML `<mrow>` sub-tree. |
| **Long curved & intersecting arrows** (>300 px snaking around equations or crossing other arrows) | ViT patch tokenization fractures thin 1–2 px curves and swaps `(tail, head)` endpoints. | Links a justification or theorem to the wrong derivation step. | `YOLOv11-Pose` head/tail keypoints + Zhang-Suen medial-axis skeleton + curvature-continuous Dijkstra tracing. |
| **Algebraic cancellation vs. editorial strikethrough** ($\cancel{m}gh = \frac{1}{2}\cancel{m}v^2$ vs. crossing out `"accelerashun"`) | Deletes both silently or emits garbled characters. | Silently dropping $\cancel{m}$ hides where mass went in the derivation. | 3-way slash classifier emitting `<del>` (editorial), `<menclose notation="updiagonalstrike">` (cancellation), or `\cancelto` (`ASYMPTOTIC_REDUCTION`). |
| **Caret insertions (`^`) & footnote anchors (`*`, `†`, `(1)`)** | Reads above-line inserted words as a separate preceding paragraph. | Scrambles sentence grammar and breaks inline references. | Splices caret insertions into exact token offsets in Clean Study Mode while preserving `<ins>` in Audit Mode. |
| **Curly brace groupings (`{`/`}`) & boxed conclusions** | Drops multi-line braces (*"By Conservation of Momentum"*) and ignores double boxes around final laws. | Loses structural hierarchy and key-result emphasis. | Emits `BRACE_GROUPING` scope edges and `<div role="region" aria-label="Key Boxed Result">`. |
| **Freehand STEM sketches** (FBDs, circuits, coordinate plots, organic mechanisms) | Drops sketches or outputs a vague one-line alt caption. | Prevents independent inspection of force vectors, circuit loops, or intercepts. | Compiles sketches to clean semantic SVG + `DIAGcess` XML hierarchy + BANA Tactile SVG/Braille. |

## 2. End-to-End System Architecture

`InkGraph-A11y` treats a handwritten STEM page as a **2D Pedagogical Spatial-Semantic Hypergraph (`NoteGraph`)** built across four sequential pipeline stages:

1. **Stage 1 — Image Enhancement & Preprocessing:** Smartphone photo / scan / tablet PDF $\rightarrow$ 3D perspective dewarping (`DocUNet` / `UVDoc`) $\rightarrow$ CIELAB illumination normalization $\rightarrow$ HSV/LAB + Fourier ruled-line & grid erasure with intersection bridging.
2. **Stage 2 — Dual-Stream Primitive Detection & Specialist Engines:**
   - **Meta-Ink Detector (`YOLOv11m-Seg` + `YOLOv11m-Pose`):** Separates **Stream A (Content)** (prose lines, display/inline math, margin notes, tables, sketches) from **Stream B (Relational Meta-Ink)** (arrows with `tail`/`head` keypoints, carets, slashes, boxes/circles, curly braces, reference symbols).
   - **Prose & Margin HTR:** `Surya` / `TrOCR` + context VLM refinement.
   - **Symbol-Grounded HMER:** `TAMER` / `CoMER` + Math-VLM $\rightarrow$ Presentation MathML AST with per-symbol pixel bounding boxes.
   - **Medial-Axis Arrow Tracer:** `scikit-image` Zhang-Suen skeletonization + `NetworkX` curvature-continuous shortest-path tracer $\rightarrow$ exact `(source_node, target_pixel_xy)`.
   - **Sketch De-Renderer:** `VTracer` + geometric primitive fitting + diagram VLM $\rightarrow$ clean semantic SVG + component topology graph.
3. **Stage 3 — `NoteGraph` Spatial-Semantic Hypergraph Construction:**
   - Lowest-Common-Ancestor (LCA) Sub-Expression MathML AST Back-Projector.
   - Set-of-Marks (SoM) Multimodal Relation Classifier (9 pedagogical STEM relations).
   - Canonical `NoteGraph` JSON / XML serialization.
4. **Stage 4 — Multi-Modal Accessible STEM Compilers:**
   - **WCAG 2.2 AA HTML5 + Enriched MathML (MathJax v3/v4 + SRE):** Clean Study Mode vs. Editorial Audit Mode (`Alt+M`), bidirectional `aria-details` keyboard jumps (`Alt+A` / `Alt+Backspace`).
   - **`DIAGcess` Interactive Diagram Explorer:** Annotated SVG `<g id="...">` + multi-layered XML tree (`↑`/`↓`/`←`/`→` navigation + `O` pitch sonification).
   - **Tactile Graphics & Braille Package:** Decluttered B&W BANA-compliant SVG + `Liblouis` Nemeth/UEB `.brf`.

## 3. Core Algorithms, Ontology & Canonical Schema

### 3.1 Notebook Ruled-Line & Grid Removal Without Breaking Arrows
- **Dewarping & Shadow Normalization:** Estimate the page curl mesh and remove uneven smartphone shadows via morphological closing in CIELAB lightness space.
- **Intersection-Safe Line Stripping:** Separate light-blue/grey ruled or grid lines from pen/pencil ink in HSV/LAB space combined with horizontal/vertical Fourier notch filtering. Apply run-length stroke preservation and morphological bridging wherever ink crosses a ruled line so 1–2 px arrow shafts and fraction bars never fracture.

### 3.2 Dual-Stream Detection & Curvature-Continuous Arrow Tracing
- **Head-vs-Tail Directionality:** Train `YOLOv11m-Pose` to predict two directional keypoints per arrow instance: $K_{\text{tail}} = (x_t, y_t)$ and $K_{\text{head}} = (x_h, y_h)$, targeting >98% directional accuracy.
- **Crossing-Safe Skeleton Graph:** Thin the binarized arrow mask via **Zhang-Suen medial-axis skeletonization** into a pixel graph $G_{\text{skel}} = (V_s, E_s)$. At any junction $J$ where two strokes cross, score every outgoing branch by tangent vector continuity:
  $$\cos \theta = \hat{t}_{\text{in}} \cdot \hat{t}_{\text{out}}$$
  weighted with local stroke-width and ink-color consistency. Running minimum-bending-energy Dijkstra from $K_{\text{tail}}$ to $K_{\text{head}}$ recovers exact $(P_{\text{src}}, P_{\text{dst}})$ coordinates down to a $20 \times 20\text{ px}$ variable.

### 3.3 Sub-Expression MathML AST Back-Projection & 3-Way Slash Logic
- **LCA Spatial Binding:** Given an equation's Presentation MathML AST where every leaf (`<mi>`, `<mn>`, `<mo>`) and composite node (`<mfrac>`, `<msup>`, `<msub>`, `<mrow>`) has a tight pixel bounding box $B(n) = [x_1, y_1, x_2, y_2]$, bind an arrow's target endpoint $P_{\text{dst}}$ to the tightest enclosing AST node:
  $$n^* = \arg\min_{n \in \text{AST}(E)} \text{Area}(B(n)) \quad \text{subject to} \quad d(P_{\text{dst}}, B(n)) \le \epsilon$$
- **Distinguishing the 3 Types of Handwritten Slashes:**
  1. **`EDITORIAL_DELETION`:** Dense horizontal scribble or overstrike on prose or an unreferenced false-start fragment $\rightarrow$ `<del class="note-edit-del">` (silent in Study Mode, voiced in Audit Mode).
  2. **`MATHEMATICAL_CANCELLATION`:** Clean single/double diagonal slash over cancelling factors (numerator/denominator, both sides of `=`, or opposite-sign additive terms) $\rightarrow$ `<menclose notation="updiagonalstrike" intent="cancelled($1)">` (SRE voices *"cancelled m"*).
  3. **`ASYMPTOTIC_REDUCTION` (`\cancelto`):** Diagonal arrow piercing sub-term $n^*$ and terminating at a small handwritten value $v$ ($0, 1, \infty$) $\rightarrow$ `<mover><menclose notation="updiagonalarrow">n*</menclose><mrow>v</mrow></mover>` with `intent="reduces-to($term, $val)"`.

### 3.4 The 9-Class Pedagogical Relation Ontology (Set-of-Marks VLM)
Overlay crisp numeric IDs onto every detected node and traced arrow endpoint (**Set-of-Marks prompting**) so the VLM classifies semantics without guessing coordinates:

| Relation Class | Direction / Scope | Accessible HTML5 / MathML / SRE Behavior |
| :--- | :--- | :--- |
| `EXPLAINS_SUBTERM` | Margin note $\rightarrow$ MathML AST sub-node | `aria-details` on `<mrow id="...">`; SRE announces note availability; `Alt+A` / `Alt+Backspace` jumps back and forth. |
| `STEP_TRANSITION_REASON` | Arrow between Eq $k$ and Eq $k+1$ | Inserted as an accessible transition cue between equation blocks (e.g., *"integrate both sides by parts"*). |
| `MATHEMATICAL_CANCELLATION` | Slash across math sub-term | `<menclose notation="updiagonalstrike" intent="cancelled($1)">` voiced explicitly by SRE. |
| `ASYMPTOTIC_REDUCTION` | Slash-arrow through term $\rightarrow$ $0, 1, \infty$ | `<mover><menclose notation="updiagonalarrow">...</menclose><mrow>v</mrow></mover>` with `intent="reduces-to($term, $val)"`. |
| `EDITORIAL_DELETION` / `REPLACEMENT` | Crossed-out prose mistake (+ optional rewrite) | `<del>` / `<ins>` hidden in Clean Study Mode, toggleable via `Alt+M` Audit Mode. |
| `CARET_INSERTION` | Caret `^` splicing above-line text | Spliced inline at exact token offset in Clean Study Mode; marked `<ins>` in Audit Mode. |
| `BRACE_GROUPING` | Curly brace `{`/`}` spanning lines $L_i \dots L_j$ | Wraps grouped derivation steps in a labeled `<section>` / ARIA group with shared justification. |
| `SYMBOLIC_REFERENCE` | Inline `*`, `†`, `(i)` $\rightarrow$ margin/bottom note | Standard bidirectional footnote link (`role="doc-noteref"` / `role="doc-footnote"`). |
| `EMPHASIS_ENCLOSURE` | Boxed, double-underlined, or circled law | `<div role="region" aria-label="Key Boxed Result">` for rapid landmark navigation. |

### 3.5 Canonical `NoteGraph` JSON Schema

```json
{
  "page_id": "physics_mechanics_lec07_p2",
  "nodes": [
    {
      "id": "eq_4",
      "type": "math_display",
      "bbox": [140, 520, 980, 640],
      "latex": "s = \\cancelto{0}{u t} + \\frac{1}{2} a t^{2}",
      "mathml_ast_anchors": {
        "eq_4_term_1": {
          "xpath": "//mrow[@id='eq_4_term_1']",
          "bbox": [310, 530, 445, 625],
          "latex": "u t"
        },
        "eq_4_term_2": {
          "xpath": "//mrow[@id='eq_4_term_2']",
          "bbox": [510, 520, 760, 640],
          "latex": "\\frac{1}{2} a t^{2}"
        }
      },
      "enclosure": "DOUBLE_BOXED_KEY_RESULT"
    },
    {
      "id": "margin_note_2",
      "type": "annotation_text",
      "bbox": [1080, 390, 1520, 505],
      "text": "Dropped from rest => initial velocity u = 0"
    },
    {
      "id": "sketch_1",
      "type": "stem_diagram",
      "subtype": "free_body_diagram",
      "bbox": [1050, 720, 1560, 1180],
      "diagcess_svg_ref": "sketch_1_clean.svg",
      "diagcess_xml_ref": "sketch_1_nav.xml"
    }
  ],
  "edges": [
    {
      "edge_id": "arrow_3",
      "relation": "EXPLAINS_SUBTERM",
      "source_node": "margin_note_2",
      "target_node": "eq_4",
      "target_subnode": "eq_4_term_1",
      "arrow_skeleton_confidence": 0.987,
      "accessible_speech_hook": "Annotation on term u t: Dropped from rest, implies initial velocity u equals 0."
    }
  ]
}
```

### 3.6 `DIAGcess` Sketch Explorer & Tactile Braille Output
- **`DIAGcess` Multi-Layered Hierarchy:** Decompose each vectorized sketch into **Level 0** (root summary, e.g., *"Free-body diagram of a block on an inclined plane"*), **Level 1** (structural groups: inclined surface, block, force vectors), and **Level 2** (atomic elements & labels mapped to SVG `<g id="...">` nodes). Screen-reader users navigate via `↓` (drill down), `↑` (zoom out), `←`/`→` (cycle peers), and `O` (pitch sonification for continuous curves).
- **Tactile Graphics & Braille Export:** Export decluttered high-contrast B&W SVGs complying with BANA tactile spacing rules (stroke widths $\ge 1.5\text{ pt}$, tactile clearance gaps $\ge 3\text{ mm}$) with Grade-2 UEB / Nemeth Braille callouts translated via **Liblouis** for Zychem Swell-Paper or ViewPlus embossers.

## 4. Essential Reading, Datasets & Tech Stack

Study these foundational papers, datasets, and libraries before writing production models:

| Topic | Resource / Paper / Tool | What to Extract & Learn |
| :--- | :--- | :--- |
| **Handwritten Math Dataset** | [MathWriting (Google Research, 2024 — arXiv:2404.10690)](https://arxiv.org/abs/2404.10690) & [GitHub](https://github.com/google-research/google-research/tree/master/mathwriting) | 230K human-written + 400K synthetic expressions with normalized LaTeX and stroke data; primary source for your synthetic page compositor. |
| **Tree-Aware HMER** | [TAMER (AAAI 2025 — arXiv:2408.08578)](https://arxiv.org/abs/2408.08578) & **CoMER** / **CROHME** / **HME100K** | DenseNet visual encoder + Transformer decoder + Tree-Aware Module (TAM) for >92% bracket/structure accuracy on complex nested math. |
| **Handwritten Arrow Detection** | **Arrow-RCNN** (Schäfer et al., ICDAR 2021) + Ultralytics **YOLOv11m-Seg / Pose** | Prior art for detecting arrow heads/tails in hand-drawn diagrams; upgrade to YOLOv11-Pose + Zhang-Suen skeleton tracing for long curved arrows. |
| **Accessible Diagrams** | [Volker Sorge — Towards Fully Accessible Data Visualisation (NIST Slides)](https://www.nist.gov/document/volker-sorge-slidespdf) & [PreFigure / DIAGcess Reference](https://github.com/davidaustinm/prefigure) | Exact `DIAGcess` architecture combining annotated SVG + XML navigation trees (active/passive/grouped nodes) + keyboard/sonification controls. |
| **Accessible Math & Braille** | **MathJax v3/v4**, **Speech Rule Engine (SRE)**, **W3C MathML 4 `intent`**, **Liblouis**, **`axe-core`** | Understand `intent` attributes, `<menclose>` speech rules, `aria-details`, and Nemeth/UEB `.brf` generation. |
| **Preprocessing & HTR** | **DocUNet** / **UVDoc**, **OpenCV** (CIELAB + Fourier), **`scikit-image` (`skeletonize`)**, **`NetworkX`**, **Surya** / **TrOCR**, **`VTracer`** | Core vision, graph tracing, handwriting OCR, and raster-to-SVG vectorization stack. |

## 5. Dataset Strategy & Evaluation Benchmarks

### 5.1 Synthetic Pretraining Corpus (`STEM-NoteGraph-50K`)
Build a programmatic compositor that generates 45,000+ realistic handwritten STEM pages with pixel-exact ground truth:
1. Sample ruled, grid, and blank notebook paper backgrounds with simulated 3D page curl, lighting gradients, and camera noise.
2. Composite real handwritten prose lines (**IAM** / **GNHK**) and multi-step handwritten math derivations with per-symbol bounding boxes (**MathWriting** / **CROHME 2019–2023** / **HME100K**).
3. Overlay procedurally generated Bézier/cubic-spline arrows (including long >300 px snaking and intersecting pairs), carets, curly braces, cancellation slashes, `\cancelto` arrows, emphasis boxes, and hand-drawn STEM sketches.
4. Emit paired YOLO segmentation/pose labels + exact `NoteGraph` JSON ground truth automatically.

### 5.2 Real-World Evaluation Benchmark (`RealSTEM-Notes-500`)
Curate 500 real multi-page handwritten lecture notes (Physics, Calculus, Linear Algebra, Chemistry) photographed on smartphones and tablets, manually annotated with `NoteGraph` JSON ground truth.

### 5.3 Target Evaluation Metrics
- **Meta-Ink Detection:** mAP@50:95 across arrows, carets, slashes, braces, boxes, and reference anchors.
- **Long Curved / Intersecting Arrow Attribution F1 (>300 px):** Target **>93%** (vs. ~58% for pure VLM baselines).
- **Sub-Expression MathML AST Anchor Accuracy:** Exact `<mrow>`/`<mi>` match rate for `EXPLAINS_SUBTERM` arrows.
- **9-Class Relation Macro-F1 & Cancellation-vs-Deletion Confusion Rate.**
- **Transcription Fidelity:** Math Expression Rate (ExpRate) + Caret-Spliced WER/CER.
- **Human Accessibility Study:** Blind STEM student comprehension & navigation time using NVDA/VoiceOver + MathJax Math Explorer + `DIAGcess`.

## 6. 10-Week Research-to-Build Roadmap

| Phase | Timeline | Concrete Deliverables | Verification Gate |
| :--- | :--- | :--- | :--- |
| **1. Accessibility Target First** | Week 1 | Hand-crafted `NoteGraph` JSON compiled to HTML5 + MathJax v4 + SRE + sample `DIAGcess` SVG/XML. | Keyboard-only test in NVDA/VoiceOver: `↓`/`→` inside equation, `Alt+A` / `Alt+Backspace` margin jump, `<menclose>` cancellation speech. |
| **2. Page Cleanup Pipeline** | Week 2 | Python module: `UVDoc` dewarping + CIELAB illumination normalization + HSV/Fourier ruled-line eraser. | Test on 15 messy smartphone notebook photos; zero fractured 1–2 px arrow shafts or fraction bars. |
| **3. Synthetic Data Generator** | Weeks 3–4 | `STEM-NoteGraph` programmatic compositor (start with 2K–5K pages for fast debugging, scale to 45K). | Visual audit of 50 generated pages verifying aligned YOLO masks, `(tail, head)` keypoints, and MathML AST bboxes. |
| **4. Meta-Ink & Skeleton Tracer** | Weeks 5–6 | Trained `YOLOv11m-Seg` + `YOLOv11m-Pose` + Zhang-Suen / `NetworkX` curvature-continuous tracer. | >95% head/tail direction accuracy; beat pure VLM baseline on >300 px crossing arrows. |
| **5. HMER, AST & SoM Graph** | Weeks 7–8 | `Surya`/`TrOCR` + symbol-grounded HMER (`TAMER`/VLM) + LCA AST matcher + Set-of-Marks 9-class classifier. | End-to-end `NoteGraph` JSON generated from raw photos with exact sub-term bindings and 3-way slash separation. |
| **6. Compilers, Tactile & Demo** | Weeks 9–10 | Full HTML5/SRE + `VTracer`/`DIAGcess` + BANA Tactile SVG/`Liblouis` compiler + benchmark suite. | Live demo on a messy ruled-paper Physics page (snaking arrow to $ut$, cancelled $\cancel{m}$, caret insertion, inclined-plane FBD) + `axe-core` zero-violation check. |

## 7. Competition Demo Blueprint

Prepare one signature classroom **Physics lecture note** photographed on ruled paper containing all six hard phenomena on a single page:
1. Kinematic equation $s = \cancelto{0}{ut} + \frac{1}{2}at^2$ with a long curved margin arrow pointing specifically to $ut$ (*"Dropped from rest $\Rightarrow u=0$"*).
2. Energy conservation $\cancel{m}gh = \frac{1}{2}\cancel{m}v^2$ with clean diagonal cancellation slashes on both $m$ terms (contrasted with a scribbled-out prose typo).
3. An above-line caret insertion (`^`) adding a crucial qualifier to a theorem statement.
4. A hand-drawn inclined-plane Free-Body Diagram (block, $mg$, $N$, $f_s$, angle $\theta$).

Run a live side-by-side comparison: show a standard VLM's flattened, broken Markdown output next to `InkGraph-A11y`'s neon-green skeleton trace overlay, keyboard-only SRE Math Explorer audio with `Alt+A` / `Alt+Backspace` note jumping, and `DIAGcess` FBD keyboard navigation.

## 8. Free-Time Appendix: Projects 1 & 2

### Project 1: `SciIntent-Client` (AI Classification of Scientific Formulas)
- **Core Goal:** Eliminate screen-reader mispronunciations of domain-ambiguous notation (`LU` matrix vs. Lutetium, `NO` geometry vs. nitrogen monoxide, `[A]` concentration vs. dimension, `^n C_r` combinatorics vs. isotope, `Joule (J) = N.m`).
- **Architecture:** Zero-latency, **100% client-side** MathJax v3/v4 plugin (`options.renderActions` at priority `145`, right before SRE at `150`). Uses a two-tier cascade: **Tier 0/1** (<0.2 ms, 350 KB WASM grammar + LightGBM) + **Tier 2** (2.5–5.5 ms, ~13.8 MB INT8 ONNX `SciIntent-Tiny-14M` in a Web Worker via `onnxruntime-web` WebGPU/WASM-SIMD) fusing the MathML AST, $\pm 24$ surrounding words, and a document-level Bayesian topic prior to emit 6 coarse / 18 fine classes plus W3C MathML 4 `intent` tags.
- **Skills You Gain:** ONNX INT8 quantization, WebGPU/WASM-SIMD browser inference, MathJax v3/v4 plugin architecture.

### Project 2: `Pramana-STEM` (Automatic Proofreading of Indian Textbooks)
- **Core Goal:** Prioritize high-impact scientific and accessibility errors when digitizing Telangana SCERT and Maharashtra Balbharati multilingual STEM textbooks (Telugu, Marathi, Hindi, Urdu, English, Gujarati, Kannada) into accessible HTML + MathML.
- **Architecture:** **5-agent LangGraph neuro-symbolic council** with **Split Conformal Risk Control** ($\text{Risk} = P_{\text{cal}}(\text{Error}) \times \text{Impact} \times \text{A11yMultiplier}$): (1) Visual-DOM PDF-vs-HTML VLM Inspector, (2) Indic Akshara & Legacy-Font Mojibake Guard (Shree-Lipi/Kruti Dev/Anu Script + AI4Bharat IndicBERT v2 / MuRIL), (3) Deterministic Science Verifier (`latex2sympy2` + **SymPy**, **Pint**, **`chempy`/RDKit**), (4) SRE & `axe-core` Accessibility Auditor, and (5) Conformal Triage routing ~65–75% of passages to **GREEN** ($\le 0.5\%$ critical risk), ~15–20% to **AMBER**, and ~8–12% to a keyboard-first **RED** 3-pane Next.js proofreader workbench.
- **Skills You Gain:** LangGraph multi-agent orchestration, symbolic verification (SymPy/Pint/chempy), Indic NLP, and conformal risk control.
