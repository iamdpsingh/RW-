# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 1 (SOTA Literature, Mathematical Foundations & Research Gaps)

**Mode:** Pure Research & Theoretical Analysis (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**From-Scratch Specialist Models**) vs. Factor 2 (**Open-Source Baselines & VLM Benchmarks**)  
**Goal:** Establish PhD-level domain mastery across all five scientific pillars behind Project 4 before designing a single line of implementation.

## 1. Formal Research Problem Statement

Conventional document AI models treat a handwritten page as a **1D sequence of text and equations**. Real STEM classroom notes are **not** 1D—they are **2D pedagogical hypergraphs** where meaning emerges from the interaction between *content ink* (prose, equations, sketches) and *meta-ink* (arrows, slashes, carets, braces, boxes, reference symbols).

Formally, `InkGraph-A11y` defines handwritten STEM note conversion as reconstructing a typed, attributed spatial-semantic hypergraph:

$$\mathcal{G} = \left(\mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}, \; \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}, \; \Phi_{\text{node}}, \; \Phi_{\text{edge}}\right)$$

Where:
- $\mathcal{V}_{\text{content}}$ is the set of page-level content blocks (prose lines, display/inline equations, margin annotations, tables, freehand STEM sketches).
- $\mathcal{V}_{\text{ast}}$ is the hierarchical set of **sub-expression MathML AST nodes** (`<mrow>`, `<mfrac>`, `<msup>`, `<mi>`, `<mn>`, `<mo>`) nested inside every equation node $v \in \mathcal{V}_{\text{content}}$, each anchored to a tight 2D pixel bounding box $B(n)$.
- $\mathcal{E}_{\text{ink}}$ is the set of **explicit meta-ink relations** physically drawn by the writer (arrows, cancellation slashes, `\cancelto` reductions, carets, curly braces, emphasis boxes, footnote anchors).
- $\mathcal{E}_{\text{D-LoS}}$ is the set of **implicit spatial proximity edges** constructed via Direction Line-of-Sight (D-LoS) for unlinked margin notes, multi-line derivation steps, and inline edits.
- $\Phi_{\text{node}}, \Phi_{\text{edge}}$ map nodes and edges to semantic attributes, accessibility hooks (`W3C MathML 4 intent`, `aria-details`), and `DIAGcess` hierarchical diagram trees.

## 2. SOTA Literature Review & Quantitative Benchmarks (2017–2026)

Project 4 sits at the intersection of **five distinct research literatures**. Studying all five reveals exactly where existing open-source models excel and where your from-scratch innovations create genuine scientific novelty.

### Pillar A: Handwritten Mathematical Expression Recognition (HMER)
HMER has evolved from CNN-RNN attention models (`WAP`, 2017) to bidirectional coverage transformers (`BTTR`, `CoMER`), structure-aware models (`PosFormer`, `TAMER`), and VLM fine-tuning (`Uni-MuMER`, 2025).

| Model | Year | Core Architectural Mechanism | CROHME 14 ExpRate | CROHME 16 ExpRate | CROHME 19 ExpRate | Relevance to Dual-Factor Strategy |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **WAP** | 2017 | FCN + GRU + 2D attention | — | 44.55% | — | Historical baseline; suffered from attention drift on long expressions. |
| **BTTR** | 2021 | DenseNet + Bidirectional Transformer Decoder (L2R + R2L) | 53.96% | 52.31% | 52.96% | Proved bidirectional decoding reduces drift without heavy parameters. |
| **CAN** | 2022 | Counting-Aware Network (symbol counting auxiliary task) | 57.26% | 56.15% | 55.96% | Shows auxiliary structural supervision boosts small scratch models. |
| **CoMER** | 2022 | DenseNet ($D=16, k=24$) + Self/Cross Coverage Attention Refinement (ARM) | 59.33% | 59.81% | 62.97% | Core clean PyTorch backbone for from-scratch HMER. |
| **PosFormer** | 2024 | CoMER + **Position Forest** joint nested-level & relative-position recognition | **62.68%** | **61.03%** | **64.97%** | **Key From-Scratch Blueprint:** +4.62% on complex nested math (MNE) with **zero extra inference latency**. |
| **TAMER** | 2025 (AAAI) | DenseNet + Coverage Transformer + **Tree-Aware Module (TAM)** ($S \in \mathbb{R}^{T \times T}$) | — | 60.26% | — | **Key From-Scratch Blueprint:** >92% bracket matching on complex structures; explicitly learns parent-child AST trees. |
| **Uni-MuMER** | 2025 | Unified Multi-Task Fine-Tuning of Vision-Language Model | — | **77.94%** | — | **Key Open-Source Baseline:** Shows the ceiling of large pretrained VLMs, but lacks native per-symbol pixel bounding boxes and lightweight edge speed. |

**Key Research Takeaway for Project 4:**
1. **Why CROHME alone is too small for From-Scratch:** CROHME 2019 has only 8,836 training images (CROHME 2023 has 12,023). Training from scratch on CROHME alone caps ExpRate around ~61–65%.
2. **The Game-Changer Dataset (`MathWriting`, Google Research, 2024):** Releases **230,000 human-written + 400,000 synthetic** expressions with normalized LaTeX and stroke-level geometry ([arXiv:2404.10690](https://arxiv.org/abs/2404.10690)). Training your compact from-scratch **DenseNet + PosFormer/TAMER** (~12M params) on MathWriting + CROHME + HME100K bridges much of the gap toward large VLMs while giving you **exact per-symbol spatial grounding** (needed for sub-expression arrow anchoring) and custom `\cancel` / `\cancelto` vocabulary tokens.

### Pillar B: Handwritten Diagram & Arrow Parsing
Prior work focuses mainly on clean flowcharts, UML, and mind maps rather than messy annotated STEM lecture pages:

- **Arrow-RCNN (Schäfer et al., ICDAR 2021):** Extends Faster R-CNN (ResNet-101) to detect diagram symbols plus explicit arrow `(head, tail)` keypoints, reaching ~85% whole-diagram accuracy on flowcharts. *Limitation:* Assumes short, uncluttered connectors; breaks when thin curved arrows snake >300 px around equations or cross other ink strokes.
- **DiagramNet & Sketch2BPMN (2021):** Visual arrow-relation detection for hand-drawn business process diagrams.
- **Instance GNN (2021):** Joint symbol segmentation and recognition for *online* (pen-trajectory) handwritten diagrams—useful inspiration for your offline Stroke-GNN once strokes are vectorized.
- **Flowmind2Digital (`hdFlowmind` dataset, Liu et al., 2024):** 1,776 hand-drawn flowcharts and mind maps converted to digital diagrams.
- **Arrowhead-Centric Triplet Recovery (EMNLP 2026):** Recent work demonstrating that anchoring relation extraction directly on detected arrowheads outperforms naive box-proximity heuristics.

**The Unsolved Research Gap:** None of these systems handle **hybrid equation-plus-annotation pages** where an arrow's target is not a standalone flowchart box, but a **single $20\times 20\text{ px}$ variable inside a multi-term mathematical expression** drawn on ruled notebook paper.

### Pillar C: Single-Image Document Unwarping & Ruled-Paper Separation
- **Classical Progression:** Patch-based displacement fields (`DocUNet`) $\rightarrow$ iterative flow refinement (`DocScanner`) $\rightarrow$ edge/textline-constrained unwarping (`DocGeoNet`, `PaperEdge`) $\rightarrow$ **UVDoc (SIGGRAPH Asia 2023)** ([arXiv:2302.02887](https://arxiv.org/html/2302.02887v2)).
- **Why UVDoc Is Ideal for From-Scratch:** Instead of predicting a massive dense pixel flow, `UVDoc` uses an **8M-parameter** fully convolutional dilated-pyramid network to predict a compact **`45 × 31` 2D backward unwarping grid $G$** coupled with a **`45 × 31` 3D shape mesh $W$** as geometric regularization, trained with:
  $$\mathcal{L} = \alpha \|G - \hat{G}\|_1 + \beta \|W - \hat{W}\|_1 + \gamma \mathcal{L}_{\text{recon}}$$
  It also introduces a clean **horizontal-line straightness metric** (standard deviation of $y$-coordinates along unwarped horizontal lines) and releases 1,008 real 3D paper geometries (4,032 augmented) + 20,000 lighting-baked images.
- **The Unsolved Research Gap:** Existing unwarping datasets use printed books and invoices. Re-rendering `UVDoc`'s physical $u,v$-parameterizations with **ruled/grid student notebook paper and handwritten STEM ink** lets a from-scratch 8M model specialize directly for real classroom notebook photography.

### Pillar D: Document Graph Neural Networks (Layout & Spatial Relations)
- **DocGraphLM (Wang et al., 2024)** ([arXiv:2401.02823](https://arxiv.org/html/2401.02823v1)) demonstrates why Transformers alone struggle with spatially distant document relations (such as margin notes far from their target equation) and introduces two powerful ideas:
  1. **Direction Line-of-Sight (D-LoS) Graph Construction:** Instead of noisy $k$-Nearest Neighbors, divide the $360^\circ$ plane around every node into **eight $45^\circ$ directional sectors** and connect each node to its nearest neighbor in each sector.
  2. **Distance-Normalized Joint Link Loss:** Combines log-normalized Euclidean distance regression $\log(d + 1)$ with 8-sector direction classification, weighted by $(1 - r_{u,v})$ to emphasize sharp local topology.
- **Project 4's Novel Graph Contribution (`NoteGAT`):** Pure D-LoS captures *implicit* spatial proximity (caret insertions above a word, unlinked margin notes beside an equation, consecutive derivation lines), but **cannot** capture a 400 px curved arrow that loops around two equations to point at a sub-term. Project 4 fuses **two edge sets** inside one Heterogeneous Edge-Conditioned GAT:
  $$\mathcal{E} = \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}$$
  where $\mathcal{E}_{\text{ink}}$ carries physical skeleton-traced features (arc length, bending energy, head-to-subterm distance, slash stroke density, and symbolic cancellation symmetry).

### Pillar E: STEM Accessibility Standards (W3C & Prof. Volker Sorge's Ecosystem)
- **W3C MathML 4 `intent` Attribute** ([arXiv:2407.06720](https://arxiv.org/pdf/2407.06720)): Eliminates speech ambiguity by letting markup declare semantic intent directly (e.g., `intent="cancelled($1)"`, `intent="reduces-to($term, $val)"`) consumed by **Speech Rule Engine (SRE)** (Volker Sorge) and **MathCAT** (Neil Soiffer).
- **DIAGcess (Fitzpatrick & Sorge)** ([NIST Slides](https://www.nist.gov/document/volker-sorge-slidespdf)): Combines an annotated **SVG** with a multi-layered **XML navigation tree** (active, passive, and grouped nodes) supporting browser-native keyboard exploration (`↑`/`↓`/`←`/`→`), synchronized visual highlighting/magnification, Braille translation, and audio pitch sonification for continuous curves.
- **BANA Tactile Graphics Guidelines:** Mandates minimum stroke widths ($\ge 1.5\text{ pt}$), minimum separation between tactile elements ($\ge 3\text{ mm}$), and decluttered Grade-2 UEB / Nemeth Braille callouts (`Liblouis`) so embossed diagrams remain readable by fingertip.

## 3. Mathematical Foundations of Project 4's Core Mechanisms

### 3.1 Crossing-Safe Medial-Axis Skeleton Path Energy
After `InkDet-FPN` detects an arrow mask and directional keypoints $(K_{\text{tail}}, K_{\text{head}})$, Zhang-Suen thinning reduces the mask to a 1-pixel medial-axis graph $G_{\text{skel}} = (V_s, E_s)$. At any degree-$\ge 3$ crossing junction $J$, naive shortest-path tracing can turn sharply onto a crossing arrow or equation stroke.

To enforce smooth physical pen continuity, lift $G_{\text{skel}}$ into a **line-graph of directed stroke segments** where transitioning from incoming branch $e_{\text{in}}$ to outgoing branch $e_{\text{out}}$ at junction $J$ incurs energy:

$$E(e_{\text{in}} \rightarrow e_{\text{out}}) = \lambda_1 \left(1 - \hat{t}_{\text{in}} \cdot \hat{t}_{\text{out}}\right) + \lambda_2 \frac{|\bar{w}_{\text{in}} - \bar{w}_{\text{out}}|}{\bar{w}_{\text{in}} + \bar{w}_{\text{out}} + \epsilon} + \lambda_3 \|\bar{c}_{\text{in}} - \bar{c}_{\text{out}}\|_2$$

Where $\hat{t}$ is the unit tangent vector estimated over a local $k$-pixel window before/after $J$, $\bar{w}$ is local stroke width (via distance transform on the pre-thinned mask), and $\bar{c}$ is median CIELAB ink color. Minimizing total path energy $\sum E$ from $K_{\text{tail}}$ to $K_{\text{head}}$ traces straight through crossings even when two arrows intersect at $45^\circ$–$90^\circ$.

### 3.2 Lowest-Common-Ancestor (LCA) Sub-Expression AST Binding
Given an equation $E$ whose Presentation MathML AST has nodes $n \in \text{AST}(E)$ with tight pixel bounding boxes $B(n)$, let $P_{\text{dst}}$ be the arrow head's extrapolated tip coordinate (extending along $\hat{t}_{\text{head}}$ by a small margin $\delta$ to handle arrows that stop just short of a variable). The target sub-expression is:

$$n^* = \arg\min_{n \in \text{AST}(E)} \text{Area}(B(n)) \quad \text{subject to} \quad d\left(P_{\text{dst}}, B(n)\right) \le \epsilon$$

**Boundary-Case Refinement (Important Research Problem):** If $P_{\text{dst}}$ lies equidistant between two sibling leaf nodes (e.g., $u$ and $t$ in $ut$), check whether the arrow head's opening cone spans both leaves or whether the parent `<mrow>` (`u t`) is a single multiplicative term. Climbing one level to the LCA `<mrow>` prevents over-specific false bindings (binding to `u` instead of `u t`).

### 3.3 Symbolic-Visual Disambiguation of the 3 Slash Types
A slash stroke $s$ overlapping content node $v$ is classified jointly by visual geometry and algebraic structure:

| Slash Category | Visual / Geometric Signal | Symbolic / Algebraic Signal | Emitted Representation |
| :--- | :--- | :--- | :--- |
| **`EDITORIAL_DELETION`** | High stroke-density scribble, multiple horizontal passes, or crossing over prose words | Non-matching prose token or malformed incomplete fragment | `<del class="note-edit-del">` (silent in Study Mode; voiced in Audit Mode) |
| **`MATHEMATICAL_CANCELLATION`** | Clean single or double diagonal slash ($\sim 30^\circ$–$70^\circ$) over a math AST sub-node | Matching factor exists in numerator/denominator, opposite side of `=`, or opposite-sign additive pair | `<menclose notation="updiagonalstrike" intent="cancelled($1)">` |
| **`ASYMPTOTIC_REDUCTION`** | Diagonal slash with an arrowhead piercing a term and terminating near a small handwritten scalar ($0, 1, \infty$) | Target scalar $v \in \{0, 1, \infty\}$ detected within radius $r$ of slash tip | `<mover><menclose notation="updiagonalarrow">n*</menclose><mrow>v</mrow></mover>` (`intent="reduces-to($term, $val)"`) |

## 4. Six Deep Research Gaps & Hard Failure Modes to Study Further

Before writing code, these six open problems deserve dedicated research passes because solving them is what separates a toy demo from a breakthrough system:

1. **Multi-Line Aligned Derivations vs. Single-Line HMER:** Almost all HMER benchmarks (`CROHME`, `MathWriting`) focus on isolated single-line equations. Real lecture notes contain 4–8 vertically aligned derivation steps (`= ...`, `= ...`) with arrows between steps. *Research question:* Should you segment each equation line first via `InkDet-FPN`, or train a multi-line Position Forest decoder (like `PosFormer` on `M²E`)?
2. **Same-Pen Crossing Ambiguity:** When a student writes everything with the exact same blue ballpoint pen, $\bar{c}_{\text{in}} \approx \bar{c}_{\text{out}}$ and $\bar{w}_{\text{in}} \approx \bar{w}_{\text{out}}$, leaving tangent continuity $\hat{t}_{\text{in}} \cdot \hat{t}_{\text{out}}$ as the sole signal at crossings. *Research question:* How does curvature-regularized Dijkstra behave on low-angle ($<20^\circ$) grazing intersections or sharp elbow bends in hand-drawn arrows?
3. **Extrapolation Distance $\delta$ for "Near-Miss" Arrows:** Students rarely touch the exact ink of a variable with an arrowhead; they stop 5–30 px away to avoid obscuring the math. *Research question:* How should $\delta$ scale dynamically with local equation font height $h_{\text{eq}}$ rather than a fixed pixel threshold?
4. **Implicit Unlinked Margin Annotations:** Many margin notes have **no arrow at all**—just a note written horizontally aligned to line 3 of a proof (e.g., *"by integration by parts"*). *Research question:* How effectively can `NoteGAT`'s D-LoS edges + lightweight lexical overlap (matching symbols like $u, v, m, \theta$ between margin text and nearby equations) recover unlinked annotations?
5. **Sim-to-Real Domain Gap (`STEM-NoteGraph-50K` $\rightarrow$ `RealSTEM-Notes-500`):** Synthetic pages often look "too clean" (uniform stroke thickness, artificial arrow curves, rigid margins). *Research question:* Which augmentations (elastic stroke distortion, ink bleed-through from the reverse side of thin notebook paper, real smartphone JPEG compression, motion blur, mixed pen/pencil contrast) close the sim-to-real gap most efficiently?
6. **Screen-Reader Cognitive Load & Audio UX:** Reading every box, underline, deletion, and margin note inline can overwhelm a blind student's working memory. *Research question:* What progressive-disclosure rules (Clean Study Mode vs. `Alt+M` Audit Mode, short earcons vs. verbal *"has annotation"* cues) maximize comprehension and minimize navigation time?

## 5. Falsifiable Research Hypotheses & Controlled Ablation Plan

To evaluate your from-scratch system scientifically against open-source alternatives, design your experiments around five falsifiable hypotheses:

- **H1 (Long-Arrow Topology):** A stride-4 from-scratch `InkDet-FPN` + Zhang-Suen Curvature-Regularized Skeleton Tracer achieves >93% endpoint attribution F1 on long (>300 px) curved and crossing arrows, outperforming pure patch-based open-source VLMs (`Qwen2.5-VL-7B`) by >30 percentage points.
- **H2 (Compact Graph vs. Large VLM):** A 4M-parameter from-scratch `NoteGAT` combining D-LoS spatial edges and skeleton-traced ink edges matches or outperforms Set-of-Marks 7B VLM prompting on the 9-class pedagogical relation ontology at <1/100th the inference latency.
- **H3 (Symbolic-Visual Slash Separation):** Incorporating algebraic symmetry features (numerator/denominator and equation-side matching) into `NoteGAT` reduces `MATHEMATICAL_CANCELLATION` vs. `EDITORIAL_DELETION` confusion by >50% compared to vision-only classifiers.
- **H4 (From-Scratch HMER Grounding):** Training a ~12M-parameter `DenseNet + PosFormer/TAMER` model from scratch on `MathWriting` + `CROHME` + synthetic `\cancel`/`\cancelto` expressions achieves competitive ExpRate while yielding tighter sub-expression MathML AST bounding boxes than end-to-end VLMs.
- **H5 (Notebook-Specialized Dewarping):** Training an 8M coupled-grid `UVDoc`-style CNN from scratch on ruled-notebook UV textures reduces horizontal-line straightness error and arrow-fracture rates compared to generic printed-document checkpoints.

### Planned Ablation Matrix (Dual-Factor Benchmark Table)

| Experimental Variant | Dewarp + Line Erase | Meta-Ink & Arrow Tracing | HMER & HTR | Relation Classifier | Total Params | Target Metrics to Compare |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Baseline 1: Pure Open-Source VLM** | None | End-to-end VLM prompt | End-to-end VLM | End-to-end VLM | ~7B+ | Long-arrow F1, AST anchor acc, Slash confusion, Latency |
| **Baseline 2: Open-Source Modular Pipeline** | Pretrained `UVDoc` | `YOLOv11m-Seg/Pose` | `Surya` + `TAMER`/`Uni-MuMER` | `Qwen2.5-VL-7B` (SoM) | ~7.5B | Same metrics + VRAM footprint |
| **Ablation 3: Scratch Without Skeleton Tracer** | Scratch `DewarpNet` + `RuledLineEraser` | `InkDet-FPN` (box proximity only) | Scratch `InkHMER` + `InkHTR` | Scratch `NoteGAT` (D-LoS only) | ~48M | Isolates exact gain of Zhang-Suen Curvature Tracer |
| **Ablation 4: Scratch Without Symbolic Slash Guard** | Full Scratch | Full Scratch | Full Scratch | `NoteGAT` (visual features only) | ~48M | Isolates exact gain of algebraic cancellation cues |
| **Full System: 100% From-Scratch `InkGraph-A11y`** | `DewarpNet-8M` + `RuledLineEraser` | `InkDet-FPN-14M` + `CurvatureTracer` | `InkHMER-12M` + `InkHTR-10M` | `NoteGAT-4M` (D-LoS + Ink + Symbolic) | **~50M** | Full benchmark + blind student UX study |

## 6. Ordered Deep-Research Study Queue (Zero-Code Research Sessions)

If you want to keep researching systematically before writing any code, work through these five focused research topics in order:

1. **Research Pass 2 — MathWriting, PosFormer & TAMER Deep Dive:** Study how `MathWriting` normalizes LaTeX, how `PosFormer` encodes 2D equations into Position Forests, and how `TAMER` builds the $T \times T$ parent-child tree score matrix—plus how to extend the grammar with `\cancel` and `\cancelto`.
2. **Research Pass 3 — Ruled-Line Signal Processing & UVDoc Geometry:** Study CIELAB shadow normalization, 2D FFT periodic notch filtering, and `UVDoc`'s $u,v$-parameterization so your synthetic notebook generator produces physically realistic paper warps and ink crossings.
3. **Research Pass 4 — Medial-Axis Geometry & Crossing-Graph Theory:** Study Zhang-Suen thinning artifacts (spurs, T-junction shifts), local tangent estimation windows, and line-graph Dijkstra formulations for low-angle crossings and near-miss arrowhead extrapolation.
4. **Research Pass 5 — Heterogeneous Document GNNs (`DocGraphLM` & `GATv2`):** Study 8-sector D-LoS construction, edge-conditioned attention mechanisms, and how to fuse explicit skeleton edges with implicit proximity edges in `NoteGAT`.
5. **Research Pass 6 — W3C MathML 4 `intent`, SRE, `DIAGcess` & BANA Tactile Standards:** Study the exact accessibility specifications and user-study protocols for blind STEM learners so your output schema is 100% standards-compliant from day one.
