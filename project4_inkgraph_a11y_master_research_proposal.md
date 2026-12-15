# `InkGraph-A11y`: Topological Meta-Ink Hypergraph Reconstruction & Accessible Compilation for Handwritten STEM Notes

**Document Type:** Master Research Proposal & Formal Academic Paper Blueprint (Zero Code)  
**Target Venues:** ICDAR · ACM ASSETS · AAAI · W4A (Web4All) · CVPR Workshop on Document AI  
**Core Principle:** Dual-Factor Scientific Study — **Factor 1: 100% From-Scratch Specialist Architecture (~50M Total Parameters)** vs. **Factor 2: Open-Source Modular & 7B+ Vision-Language Model Baselines**  
**Ecosystem Alignment:** Prof. Volker Sorge's STEM Accessibility Stack (**MathJax v4**, **Speech Rule Engine (SRE)**, **W3C MathML 4 `intent`**, and **DIAGcess**)

## Abstract

Modern optical character recognition (OCR) and frontier vision-language models (VLMs) can transcribe isolated lines of handwritten text, yet they systematically fail on real classroom STEM lecture notes. By flattening a 2D handwritten page into linear Markdown and LaTeX, existing systems sever the **spatial and semantic meta-ink annotations** that carry the actual pedagogy—including long curved arrows linking margin justifications to specific sub-expressions inside equations, algebraic cancellation slashes ($\cancel{m}$, $\cancelto{0}{ut}$) versus editorial mistakes, above-line caret insertions (`^`), multi-line grouping braces, and freehand Free-Body Diagrams, circuits, and coordinate plots. For blind and low-vision STEM learners relying on screen readers, losing these relationships renders handwritten study materials unusable.

We formulate handwritten STEM note conversion as **2D Pedagogical Spatial-Semantic Hypergraph Reconstruction** ($\mathcal{G} = (\mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}, \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}})$) and propose **`InkGraph-A11y`**, a compact **~50M-parameter** system built entirely from scratch across five specialized neural modules and deterministic topological algorithms: (1) `DewarpNet-8M` and a chroma-gated 2D FFT `RuledLineEraser`, (2) `InkDet-FPN-14M` (stride-4 multi-label segmentation, CenterNet boxes, Adaptive Wing arrow keypoints, and Associative Embedding grouping) paired with a zero-parameter directed line-graph `CurvatureTracer`, (3) `InkHMER-12M` (DenseNet + Coverage Attention + Position Forest + Tree-Aware Module + supervised `MathWriting` visible-token bounding boxes with native `\cancel`/`\cancelto` grammar) and `InkHTR-10M`, (4) `NoteGAT-4M` (edge-conditioned `GATv2` fusing implicit Direction Line-of-Sight edges with explicit skeleton-traced edges and algebraic cancellation symmetry), and (5) `Stroke-GNN-2M` (RDP/RANSAC/BIC sketch de-rendering). A deterministic compiler translates the reconstructed `NoteGraph` into three synchronized accessible outputs: WCAG 2.2 AA HTML5 with W3C MathML 4 `intent` and `aria-details` SRE keyboard jumps, interactive `DIAGcess` SVG+XML diagrams with pitch sonification, and BANA-compliant Tactile Braille graphics. We design a dual-factor evaluation protocol on `STEM-NoteGraph-50K` and writer-disjoint `RealSTEM-Notes-500`—paired with a controlled blind STEM student UX study—to test whether compact from-scratch topological models decisively outperform 7B+ open-source VLMs at a fraction of the compute.

## 1. Introduction & Core Scientific Contributions

### 1.1 The Accessibility Gap in Handwritten STEM Education
Classroom STEM instruction relies heavily on nonlinear 2D visual markup: a professor writes $s = ut + \frac{1}{2}at^2$, slashes $ut$ with a diagonal arrow to $0$, draws a 400-pixel curved arrow from a margin note (*"dropped from rest $\Rightarrow u=0$"*) pointing directly to $ut$, cancels $\cancel{m}$ on both sides of $\cancel{m}gh = \frac{1}{2}\cancel{m}v^2$, and sketches an inclined-plane Free-Body Diagram in the corner. Conventional OCR and patch-based VLMs break on six recurring phenomena: (1) detached sub-expression margin arrows, (2) fractured >300 px curved and crossing arrows, (3) conflated algebraic cancellations vs. editorial strikethroughs, (4) scrambled caret insertions and footnote anchors, (5) dropped curly-brace groupings and emphasis boxes, and (6) non-inspectable freehand STEM sketches.

### 1.2 Four Core Research Contributions
1. **Formal Hypergraph & 9-Relation Pedagogical Ontology:** We define a canonical `NoteGraph` representation unifying page-level content blocks, sub-expression MathML AST nodes, implicit spatial proximity edges ($\mathcal{E}_{\text{D-LoS}}$), and explicit meta-ink topology ($\mathcal{E}_{\text{ink}}$) across 9 STEM pedagogical relations and 3 distinct slash semantics.
2. **Compact ~50M From-Scratch Neural-Topological Architecture:** We design every neural backbone, loss function, and geometric tracer from first principles—combining stride-4 `InkDet-FPN-14M`, directed line-graph Elastica `CurvatureTracer`, cancellation-aware symbol-grounded `InkHMER-12M`, `NoteGAT-4M`, and `Stroke-GNN-2M`—without relying on opaque 7B+ VLM APIs.
3. **Sim-to-Real Data & Writer-Disjoint Benchmark Protocol:** We formalize `STEM-NoteGraph-50K` (modeling physical paper grain, reverse-side ink show-through, `UVDoc` 3D curl, biomechanical Bézier arrows, and anti-shortcut 3-way slashes) alongside the writer-disjoint `RealSTEM-Notes-500` benchmark.
4. **End-to-End W3C / Sorge Accessibility Compilation:** We compile `NoteGraph` deterministically into W3C MathML 4 `intent` + SRE `aria-details` Study/Audit HTML5, 3-level `DIAGcess` SVG+XML explorers with sonification, and BANA-compliant `Liblouis` tactile graphics.

## 2. Related Work & SOTA Positioning (2017–2026)

| Research Pillar | Representative SOTA Literature | Established Capability | Exact Gap Addressed by `InkGraph-A11y` |
| :--- | :--- | :--- | :--- |
| **Handwritten Math (HMER)** | `WAP` (2017) $\rightarrow$ `BTTR` (2021) $\rightarrow$ `CoMER` (2022) $\rightarrow$ `PosFormer` (2024, 64.97% CROHME 19) $\rightarrow$ `TAMER` (AAAI 2025, >92% bracket match) $\rightarrow$ `Uni-MuMER` (2025, 77.94% CROHME 16); `MathWriting` (2024, 630K) | High sequence accuracy on isolated single-line equations. | No native `\cancel`/`\cancelto` grammar and no supervised per-symbol MathML AST pixel bounding boxes for sub-term arrow anchoring. |
| **Diagram & Arrow Parsing** | `Arrow-RCNN` (ICDAR 2021), `DiagramNet` (2021), `Instance GNN` (2021), `Flowmind2Digital` (2024), Arrowhead-Centric Triplet Recovery (EMNLP 2026) | Box-level symbol and short-arrow detection on clean flowcharts/mind maps. | Breaks on >300 px snaking/crossing arrows on ruled paper whose targets are $20\times 20\text{ px}$ variables inside equations. |
| **Document Unwarping** | `DocUNet` $\rightarrow$ `PaperEdge` $\rightarrow$ `UVDoc` (SIGGRAPH Asia 2023, 8M coupled $45\times 31$ grids) | Realistic 3D flattening of curved printed books and invoices. | Not specialized for spiral-bound ruled notebooks; no intersection-safe ruled-line erasure preserving `\frac` bars and thin arrows. |
| **Document Graph NNs** | `DocGraphLM` (2024, 8-sector D-LoS + log-distance loss); `GATv2` (ICLR 2022, dynamic graph attention) | Strong local spatial layout extraction on business forms/receipts. | Pure D-LoS cannot capture 400 px non-local arrow jumps; requires fusion with explicit skeleton-traced edges $\mathcal{E}_{\text{ink}}$. |
| **STEM Accessibility** | W3C MathML 4 `intent` (2025/2026), Speech Rule Engine (`SRE`), `MathCAT`, `DIAGcess` (Fitzpatrick & Sorge), BANA Tactile Standards | Rich browser-native speech navigation, diagram trees, and Braille embossing. | Assumes clean authored digital markup; no pipeline compiles raw messy handwritten STEM photos into these standards. |

## 3. Formal Problem Formulation

Given a raw smartphone RGB image $I_{\text{raw}} \in \mathbb{R}^{H \times W \times 3}$ of a handwritten STEM page, reconstruct the attributed spatial-semantic hypergraph:

$$\mathcal{G} = \left(\mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}, \; \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}, \; \Phi_{\text{node}}, \; \Phi_{\text{edge}}\right)$$

- **Nodes:** $\mathcal{V}_{\text{content}}$ comprises page blocks (`prose_line`, `math_display`, `math_inline`, `margin_note`, `table`, `stem_diagram`, `ref_symbol`); $\mathcal{V}_{\text{ast}}$ comprises nested Presentation MathML nodes (`<mrow>`, `<mfrac>`, `<msup>`, `<msub>`, `<menclose>`, `<mi>`, `<mn>`, `<mo>`) each grounded to a tight pixel box $B(n)$.
- **Edges:** $\mathcal{E}_{\text{D-LoS}}$ links each node to its nearest neighbor in eight $45^\circ$ directional sectors; $\mathcal{E}_{\text{ink}}$ encodes physically drawn meta-ink connectors traced by `CurvatureTracer`.
- **9-Class Pedagogical Relation Ontology:** `EXPLAINS_SUBTERM`, `STEP_TRANSITION_REASON`, `MATHEMATICAL_CANCELLATION`, `ASYMPTOTIC_REDUCTION`, `EDITORIAL_DELETION`, `EDITORIAL_REPLACEMENT`, `CARET_INSERTION`, `BRACE_GROUPING`, `SYMBOLIC_REFERENCE` (plus `EMPHASIS_ENCLOSURE` node attributes and `NO_RELATION` pruning).

## 4. Complete ~50M From-Scratch Methodology (`InkGraph-A11y`)

### 4.1 Parameter & Compute Allocation Across All Modules

| Stage | Module Name | Architecture / Algorithm | Parameters | Training Corpus (From Scratch) |
| :---: | :--- | :--- | :---: | :--- |
| **1** | `DewarpNet-8M` | Dilated-pyramid FCN predicting coupled `45×31` 2D unwarp & 3D mesh | ~8M | `UVDoc` 4,032 geometries + ruled notebook textures |
| **1** | `RuledLineEraser` | CIELAB illumination division + chroma-gated 2D FFT comb notch + bridging | 0 (or 1.5M `clDice` U-Net) | Signal processing (optional synthetic ink+grid pairs) |
| **2** | `InkDet-FPN-14M` | Stride-4 `P2`–`P5` FPN + Multi-Label `clDice` Seg + CenterNet + AWing Keypoints + AE | ~14M | `STEM-NoteGraph-50K` (2-stage curriculum) |
| **2** | `CurvatureTracer` | Zhang-Suen + EDT spur pruning + Brotherhood merging + $\mathcal{L}(G)$ Elastica Dijkstra + Hungarian + Cone LCA | 0 (pure geometry) | Tuned on synthetic crossing validation split |
| **3** | `InkHMER-12M` | 3-Block DenseNet + `CoMER` ARM + `PosFormer` Forest + `TAMER` Matrix + Supervised BBox | ~12M | `MathWriting` (630K) + `CROHME 23` + synthetic `\cancel` |
| **3** | `InkHTR-10M` | Compact ResNet/DenseNet + BiLSTM-CTC (or Mini-ViT Seq2Seq) | ~10M | `IAM` + `GNHK` (CC-BY-4.0) + synthetic STEM margins |
| **4** | `NoteGAT-4M` | 3-Layer Edge-Conditioned `GATv2` over $\mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}$ + symbolic slash features | ~4M | `STEM-NoteGraph-50K` graph instances |
| **4** | `SketchDeRenderer` + `Stroke-GNN-2M` | Label masking + RDP corner split + RANSAC/BIC primitives + 3-Layer `GATv2` | ~2M | Synthetic FBDs, circuits & coordinate plots (10K) |
| **5** | `NoteGraphCompiler` | Deterministic W3C MathML 4 `intent` / SRE HTML5 + `DIAGcess` XML + BANA Tactile SVG | 0 (compiler) | Standards-validated via `axe-core` & SRE |
| **Total** | **Full `InkGraph-A11y`** | **End-to-End Compact Specialist Pipeline** | **~50M** | **Trainable on 1× 24 GB GPU (~4–6 days total)** |

### 4.2 Stage 1 — Restoration (`DewarpNet-8M` + `RuledLineEraser`)
Dewarping runs strictly *before* frequency filtering so curved notebook rules flatten into strictly horizontal periodic lines ($\Delta y$). `DewarpNet-8M` optimizes $\mathcal{L}_{\text{dewarp}} = \alpha\|G-\hat{G}\|_1 + \beta\|W-\hat{W}\|_1 + \gamma\mathcal{L}_{\text{recon}}$ on `488×712` inputs and unwarps full-resolution images in one bilinear `grid_sample` pass. Shadows are removed via CIELAB lightness division ($L_{\text{norm}} = L^*/\text{Close}(L^*) \cdot L_{\text{target}}$) preserving $(a^*, b^*)$ ink hue. Ruled/grid lines are erased using a **harmonic comb Gaussian notch** placed exclusively at discrete multiples $(0, \pm k H / \Delta y)$—preserving aperiodic `\frac` bars and `=` signs—gated by CIELAB rule likelihood and repaired at shallow crossings via structure-tensor directional bridging.

### 4.3 Stage 2 — Dual-Stream Perception & Topology (`InkDet-FPN-14M` + `CurvatureTracer`)
`InkDet-FPN-14M` replaces stride-8 COCO detectors with a unified stride-4 `P2`–`P5` pyramid trained via Kendall homoscedastic uncertainty weighting across 5 losses: (a) 12-channel **multi-label sigmoid** segmentation (`Focal + Dice + clDice` on thin linear meta-ink) allowing overlapping slash/math masks, (b) CenterNet penalty-reduced focal loss ($\alpha=2, \beta=4$) + offset/size heads, (c) **Adaptive Wing Loss** on `(K_tail, K_head)` heatmaps for sharp sub-pixel tip localization, and (d) **Associative Embedding Pull/Push** tag fields for crossing-arrow pairing.

`CurvatureTracer` cleans Zhang-Suen skeletons via EDT-ratio spur pruning (shielding arrowhead barbs) and brotherhood cluster merging (collapsing Double-Y crossing necks within $2.5\,\bar{r}_{\text{EDT}}$), lifts $G \rightarrow \mathcal{L}(G)$ (directed line graph), and minimizes Euler's Elastica + width/CIELAB continuity energy outside a $2w$ junction exclusion zone. Across crossing clusters, **Hungarian global bipartite assignment** combines line-graph path energy with Associative Embedding distance to resolve $<20^\circ$ same-pen grazing intersections, followed by **scale-normalized Cone LCA** ($\delta_{\max} = \gamma h_{\text{eq}}$) binding arrow tips into exact MathML AST `<mrow>`/`<mi>` nodes.

### 4.4 Stage 3 — Symbol-Grounded Transcription (`InkHMER-12M` + `InkHTR-10M`)
`InkHMER-12M` fuses a 3-block DenseNet ($D=16, k=24$) with `CoMER` Self/Cross Coverage ARM, `PosFormer` Position Forest heads (zero inference overhead), and `TAMER`'s $T \times T$ parent-child Tree-Aware Module (for structural beam reranking), extending the structural operator set to $\Theta_{\text{Ink}} = \{\text{\^{}}, \_, \text{\textbackslash sqrt}, \text{\textbackslash frac}, \text{\textbackslash cancel}, \text{\textbackslash cancelto}\}$ with cancellation branch `"C"`. A supervised visible-token bounding-box head ($\mathcal{L}_{\text{L1}} + \mathcal{L}_{\text{GIoU}}$ trained on `MathWriting` stroke boxes) overcomes disjoint multi-stroke failures (`=`, `i`, `\pm`) and propagates union boxes bottom-up through the Presentation MathML AST. Custom canonicalization restores `\binom`, `\sin`, `\vec`, and `\hat` required by W3C MathML 4. Multi-line derivations are handled via line-segmented `InkHMER` linked vertically by `NoteGAT`.

### 4.5 Stage 4 — Graph Reasoning & Sketch De-Rendering (`NoteGAT-4M` + `Stroke-GNN-2M`)
`NoteGAT-4M` runs 3 layers of dynamic edge-conditioned `GATv2` ($e_{ij}^{(l)} = \mathbf{a}^\top \text{LeakyReLU}(W_q h_i^{(l)} + W_k h_j^{(l)} + W_e e_{ij})$) over $\mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}$ to classify all 9 pedagogical relations, recover unlinked margin notes, and disambiguate `MATHEMATICAL_CANCELLATION` vs. `EDITORIAL_DELETION` using explicit algebraic symmetry features. For freehand sketches, `SketchDeRenderer` masks out labels, applies RDP corner splitting and multi-model RANSAC/BIC fitting (`line`, `circle/arc`, `zigzag`, `cubic Bézier`), and runs `Stroke-GNN-2M` to group primitives into semantic STEM objects, extract circuit series/parallel netlists, measure FBD force angles, and calibrate coordinate plots.

### 4.6 Stage 5 — Deterministic Accessibility Compilers
`NoteGraphCompiler` emits three synchronized artifacts:
1. **WCAG 2.2 AA HTML5 + MathML 4 `intent` + SRE:** Maps cancellations to `<menclose notation="updiagonalstrike" intent="cancelled($x)">` and `\cancelto` to `<mover intent="reduces-to($term, $val)">`, binds margin notes via `aria-details` (`Alt+A` / `Alt+Backspace`), and toggles Clean Study Mode vs. Audit Mode (`Alt+M`).
2. **`DIAGcess` Interactive SVG + 3-Level XML:** Compiles parametric sketches into semantic `<g id="...">` groups and Level 0/1/2 `active`/`passive`/`grouped` XML trees navigable by `↑`/`↓`/`←`/`→` with `O`-key pitch sonification on continuous curves.
3. **BANA Tactile Graphics & Braille:** Enforces $\ge 1.5\text{ pt}$ stroke widths and $\ge 3.0\text{ mm}$ callout repulsion clearance with `Liblouis` Nemeth/UEB Braille labels.

## 5. Data Engineering & Sim-to-Real Protocol

- **`STEM-NoteGraph-50K` (45,000 Synthetic Training Pages):** Addresses all 4 sim-to-real axes—4 notebook substrates (including Indian register double-margin paper), reverse-side ink bleed-through, 4 physical pen profiles (65% same-pen monochrome), `UVDoc` 3D warps + smartphone optics, biomechanical Bézier arrows (30% >300 px, 40% deliberate crossings), scale-normalized near-miss gaps $\delta \sim \text{TruncNormal}(0.6 h_{\text{eq}}, 0.4 h_{\text{eq}})$, and anti-shortcut hard negatives for 3-way slashes. Trained via a 2-stage curriculum (40% clean structure $\rightarrow$ 60% full physical randomization).
- **`RealSTEM-Notes-500` (Writer-Disjoint Real Benchmark):** 500 real smartphone-captured lecture pages across Physics, Calculus, Linear Algebra, and Chemistry from 20–25 distinct writers, split strictly by writer ID (400 completely unseen test pages) with 4-layer `NoteGraph` annotations verified to Cohen's $\kappa \ge 0.85$ on a 50-page double-annotated overlap.

## 6. Experimental Design, Hypotheses & Evaluation Protocol

### 6.1 Five Falsifiable Hypotheses
- **H1:** `InkDet-FPN-14M` + `CurvatureTracer` achieves **>93%** endpoint attribution F1 on long (>300 px) crossing arrows, beating pure 7B open-source VLMs (~58%) by >30 points.
- **H2:** `NoteGAT-4M` matches or exceeds `Qwen2.5-VL-7B` Set-of-Marks prompting on 9-class relation Macro-F1 at **<1/100th the inference latency** (<5 ms CPU).
- **H3:** Algebraic symmetry features inside `NoteGAT-4M` cut `MATHEMATICAL_CANCELLATION` vs. `EDITORIAL_DELETION` confusion by **>50%** vs. vision-only classifiers.
- **H4:** From-scratch `InkHMER-12M` trained on `MathWriting` + `\cancel` syntax delivers tighter MathML AST bounding boxes and higher cancellation ExpRate than pretrained HMER/VLM baselines.
- **H5:** Notebook-specialized `DewarpNet-8M` + `RuledLineEraser` significantly lowers horizontal-line straightness error ($\sigma_y$) and arrow-fracture rates vs. generic `UVDoc`.

### 6.2 Master Dual-Factor Ablation Matrix

| System Variant | Factor | Params | Long-Arrow F1 (>300 px) | AST Anchor Acc | 9-Rel Macro-F1 | Slash Confusion $\downarrow$ | ExpRate | Latency / Page |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **B1: Pure Open-Source VLM (`Qwen2.5-VL-7B`)** | Open-Source | ~7B | Measure | Measure | Measure | Measure | Measure | Measure |
| **B2: Open-Source Modular (`UVDoc` + `YOLOv11` + `Surya` + `Uni-MuMER` + SoM VLM)** | Open-Source | ~7.5B | Measure | Measure | Measure | Measure | Measure | Measure |
| **A1: Scratch w/o `CurvatureTracer` (Box Proximity Only)** | From-Scratch | ~50M | Measure | Measure | Measure | Measure | Measure | Measure |
| **A2: Scratch w/o Symbolic Slash Symmetry** | From-Scratch | ~50M | Measure | Measure | Measure | Measure | Measure | Measure |
| **A3: Scratch w/o Supervised BBox Head (Attention Peak Only)** | From-Scratch | ~49M | Measure | Measure | Measure | Measure | Measure | Measure |
| **Full `InkGraph-A11y` (100% From-Scratch)** | **From-Scratch** | **~50M** | **Target >93%** | **Target >92%** | **Target >90%** | **Lowest** | **Competitive** | **<1.5s** |

### 6.3 Controlled Blind STEM Student UX Evaluation
1. **Automated Gate:** Zero critical/serious `axe-core` WCAG 2.2 AA violations + 100% valid SRE/MathCAT enriched MathML parsing.
2. **Within-Subjects Crossover Study (NVDA / VoiceOver):** Compare linear OCR/VLM output vs. `InkGraph-A11y` on 4 metrics: (a) **5-Question Relational Comprehension Quiz** (testing sub-term vanishing reasons, cancelled variables, and FBD/circuit topology), (b) **Task Completion Time**, (c) **NASA-TLX Cognitive Load** (Clean Study Mode vs. Audit Mode), and (d) **Keystroke Navigation Efficiency**.

## 7. Hardware Budget, Risk Matrix & Phased Execution Plan

- **Compute Feasibility:** All 5 neural modules (~50M params combined) train independently in mixed precision (`bf16`/`fp16`) in **~4–6 total GPU days on a single 24 GB GPU** (RTX 3090/4090/L4/A10G) or **~1.5–2 days on 1× A100**.
- **Top 3 Risks & Mitigations:**
  1. *Sim-to-real gap on unseen handwriting:* Mitigated by Stage B full domain randomization + optional offline pseudo-labeling distillation from open-source `TrOCR` into `InkHTR-10M`.
  2. *Low-angle same-pen crossings:* Mitigated by `InkDet-FPN` Associative Embedding fused into `CurvatureTracer`'s Hungarian global assignment.
  3. *Audio clutter for screen-reader users:* Mitigated by Clean Study Mode default + `Alt+M` Audit toggle + `aria-details` pull-on-demand notes.

## 8. Consolidated References

1. **Verhoeven et al. (SIGGRAPH Asia 2023):** *UVDoc: Neural Grid-based Document Unwarping* — [arXiv:2302.02887](https://arxiv.org/html/2302.02887v2) · [Dataset](https://github.com/tanguymagne/UVDoc)
2. **Gervais, Fadeeva & Maksai (Google Research, 2024):** *MathWriting: A Dataset For Handwritten Mathematical Expression Recognition* — [arXiv:2404.10690](https://arxiv.org/abs/2404.10690) · [GitHub](https://github.com/google-research/google-research/tree/master/mathwriting)
3. **Zhao & Gao (ECCV 2022):** *CoMER: Modeling Coverage for Transformer-based HMER* — [arXiv:2207.04410](https://arxiv.org/html/2207.04410v2)
4. **Guan et al. (2024):** *PosFormer: Recognizing Complex HMER with Position Forest Transformer* — [arXiv:2407.07764](https://arxiv.org/html/2407.07764v1)
5. **Zhu et al. (AAAI 2025):** *TAMER: Tree-Aware Transformer for HMER* — [arXiv:2408.08578](https://arxiv.org/abs/2408.08578)
6. **Zhang & Suen (1984):** *A Fast Parallel Algorithm for Thinning Digital Patterns*, CACM 27(3); **Writing Order Recovery (2024)** — [arXiv:2406.03194](https://arxiv.org/pdf/2406.03194)
7. **Schäfer, Keuper & Stuckenschmidt (ICDAR 2021):** *Arrow R-CNN for Handwritten Diagram Recognition*; **Liu et al. (2024):** *Flowmind2Digital*
8. **Wang et al. (2024):** *DocGraphLM: Documental Graph Language Model for Information Extraction* — [arXiv:2401.02823](https://arxiv.org/html/2401.02823v1)
9. **Brody, Alon & Yahav (ICLR 2022):** *How Attentive are Graph Attention Networks? (GATv2)* — [arXiv:2105.14491](https://arxiv.org/html/2105.14491v3)
10. **Lee, Chung & Lee (ICDAR 2021):** *GNHK: A Dataset for English Handwriting in the Wild* — [GitHub (CC-BY-4.0)](https://github.com/GoodNotes/GNHK-dataset)
11. **W3C Math Working Group (2025/2026):** *Mathematical Markup Language (MathML) Version 4.0* — [W3C Spec](https://www.w3.org/TR/mathml4/) · *Author Intent* — [arXiv:2407.06720](https://arxiv.org/html/2407.06720v2)
12. **Fitzpatrick & Sorge:** *DIAGcess & Accessible Data Visualisation* — [NIST Slides](https://www.nist.gov/document/volker-sorge-slidespdf) · [PreFigure Reference](https://github.com/davidaustinm/prefigure)
