# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 6 (`STEM-NoteGraph-50K` Sim-to-Real Theory, Meta-Ink Physics & `RealSTEM-Notes-500` Protocol)

**Mode:** Pure Research & Data-Engineering Theory (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**Training From-Scratch Specialist Models Without Sim-to-Real Collapse**) vs. Factor 2 (**Unbiased Real-World Evaluation Against Open-Source VLM Baselines**)  
**Scope:** Formalizing the four axes of sim-to-real domain shift, physical paper/ink/bleed/optical synthesis, biomechanical Bézier meta-ink distributions, anti-shortcut class balancing across all 9 pedagogical relations, and the `RealSTEM-Notes-500` writer-disjoint human annotation protocol.

## 1. The Four Axes of Sim-to-Real Domain Shift

When training from-scratch neural networks (`DewarpNet-8M`, `InkDet-FPN-14M`, `InkHMER-12M`, `NoteGAT-4M`) primarily on synthetic pages (`STEM-NoteGraph-50K`) and deploying them on real smartphone-photographed student notebooks (`RealSTEM-Notes-500`), performance drops whenever $P_{\text{sim}}(X, Y) \neq P_{\text{real}}(X, Y)$. Formally, this shift decomposes into **four orthogonal axes**:

| Domain-Shift Axis | What Causes Naive Synthetic Data to Fail | Consequence on From-Scratch Models | Required Theoretical Countermeasure |
| :--- | :--- | :--- | :--- |
| **1. Radiometric & Photometric** | Pure `#FFFFFF` backgrounds, uniform `#000000` ink, zero shadows, zero paper tooth or bleed-through. | `InkDet-FPN` confuses reverse-side ghost ink or paper shadows with faint arrows or carets. | Physical substrate + reverse-side show-through + pen-type shading + `UVDoc` lighting baking + JPEG artifacts. |
| **2. Geometric & Kinematic** | Perfectly smooth mathematical splines with uniform 2 px width and rigid horizontal baselines. | `InkDet-FPN` and `InkHMER` break on real wrist tremor, slanted baselines, and curved spiral bindings. | Ornstein-Uhlenbeck hand tremor, velocity-coupled stroke width, tilted handwriting lines, and `UVDoc` 3D $u,v$ warps. |
| **3. Topological & Structural** | Short straight arrows in wide open whitespace; zero crossings; arrows always touching exact target boxes. | `CurvatureTracer` and `NoteGAT` fail on >300 px snaking arrows, $15^\circ$ crossings, and 15 px near-miss gaps. | Heavy-tailed arrow lengths, deliberate low-angle same-pen crossings, and scale-normalized near-miss gap sampling. |
| **4. Semantic & Pedagogical** | Random meaningless equations paired with random margin words; fake slashes with unnatural thickness. | `NoteGAT` memorizes visual thickness shortcuts instead of true algebraic cancellation symmetry and STEM semantics. | Algebraically valid cancellation pairs, domain-matched margin notes, and matched stroke physics across all 3 slash classes. |

## 2. Physical Paper, Ink & Optical Degradation Synthesis Theory

To close Axis 1 and Axis 2, every synthetic page in `STEM-NoteGraph-50K` is modeled as a **layered physical document** rather than flat black pixels on a white canvas:

### 2.1 Four Authentic Notebook Substrates
Sample page backgrounds across real student stationery distributions:
1. **Plain White / Cream Loose-Leaf Paper** (subtle Perlin fiber grain + warm paper tint).
2. **Standard College-Ruled Paper** (cyan, pale blue, or light grey horizontal rules with $\Delta y \in [26, 38]\text{ px}$ at 300 DPI + vertical pink/red margin line).
3. **Indian Classmate / College Register Format** (double red vertical left margin, blue horizontal rules, top header rule + corner Date/Page box—crucial for real Indian classroom notes!).
4. **Engineering Quad-Grid / Graph Paper** (5 mm or 10 mm horizontal + vertical grid lines with major/minor intensity hierarchy).

### 2.2 Reverse-Side Ink Show-Through (Bleed-Through Physics)
Thin 60–70 GSM notebook paper transmits faint, horizontally mirrored ink from the reverse side of the sheet. Model this physically by taking an unrelated synthetic page, flipping it horizontally, applying low-pass Gaussian blur ($\sigma \in [1.2, 2.5]\text{ px}$), and blending it into the substrate at low opacity ($\alpha_{\text{bleed}} \in [0.04, 0.14]$). Training `RuledLineEraser` and `InkDet-FPN` with show-through prevents false-positive stroke detections on real thin paper.

### 2.3 Multi-Pen Ink Physics
Real students switch pens or write with worn ballpoints and pencils. Render every content and meta-ink stroke using one of four physical ink profiles:
- **Ballpoint Pen (Blue / Black):** Moderate contrast, micro ink-skipping gaps on fast curves, slight directional stroke tapering.
- **Gel / Rollerball Pen:** High saturation, uniform stroke width, slight **ink pooling** (darkened radius enlargement) at sharp vertices and arrow start/stop points.
- **Graphite Pencil:** Lower contrast, modulated by high-frequency paper-tooth noise (grainy alpha mask along the stroke).
- **Multi-Color Highlighter / Annotation Pen (Red / Green / Purple):** Used on ~35% of pages for margin notes, boxes, and arrows so models exploit color when available *without* becoming dependent on it (65% remain **same-pen monochrome**!).

### 2.4 Coupled `UVDoc` 3D Geometry & Smartphone Camera Optics
Take the flat composite page and map it onto one of `UVDoc`'s **4,032 real physical paper geometries** using its exact $(u, v)$ parameterization, multiplying by the corresponding real lighting-baked illumination map. Apply realistic smartphone post-processing: slight radial lens defocus, sensor shot noise, white-balance drift (warm tungsten desk lamp vs. cool fluorescent tube), and JPEG quantization ($Q \in [60, 92]$).

## 3. Procedural Meta-Ink Kinematic & Statistical Distributions

### 3.1 Biomechanical Cubic Bézier Arrow Synthesis
Instead of straight line segments, generate arrows as smooth $C^1$-continuous cubic or piecewise Bézier curves routed around (or deliberately across) existing content boxes:
- **Hand Tremor Perturbation:** Perturb control points and dense arc-length samples with correlated low-amplitude **Ornstein-Uhlenbeck (or 1D Perlin) noise** perpendicular to the curve tangent, mimicking natural wrist micro-jitter.
- **Arrowhead Taxonomy:** Sample across all four real-world hand-drawn arrowhead styles: (a) open two-barb V (`→`), (b) closed/filled triangle (`▶`), (c) single-stroke continuous loop-back barb, and (d) slight asymmetric/overshot barb where one side extends past the tip.
- **Heavy-Tailed Length & Crossing Stratification:**
  - 30% short local arrows ($< 150\text{ px}$).
  - 40% medium margin arrows ($150\text{–}300\text{ px}$).
  - **30% long snaking arrows ($> 300\text{ px}$)** curving around 2–4 equations.
  - **Deliberate Crossing Injection:** On at least 40% of pages, force two or more arrows to cross at controlled angles—explicitly oversampling hard **low-angle grazing crossings ($15^\circ\text{–}35^\circ$)** and **intentional $90^\circ$ L-shaped elbow bends** written with the **same pen**.

### 3.2 Scale-Normalized Near-Miss Gap Distribution
To train `CurvatureTracer`'s Cone LCA and `NoteGAT`'s edge-distance features for real student stopping behavior, never snap synthetic arrow tips directly onto symbol centroids. Instead, terminate each arrowhead at a sampled radial offset $\delta$ scaled to local equation height $h_{\text{eq}}$:

$$\delta \sim \text{TruncNormal}\!\left(\mu = 0.6\, h_{\text{eq}}, \; \sigma = 0.4\, h_{\text{eq}}, \; [0, \; 2.2\, h_{\text{eq}}]\right)$$

with angular arrival jitter $\Delta\theta \sim \mathcal{N}(0, 12^\circ)$.

### 3.3 Anti-Shortcut Synthesis of the 3 Slash Classes
A classic synthetic-data trap is drawing `MATHEMATICAL_CANCELLATION` with a neat thin diagonal line and `EDITORIAL_DELETION` with a huge thick messy scribble—causing `NoteGAT` to ignore algebra and cheat via stroke thickness!

**Anti-Shortcut Design Rule:**
1. **`MATHEMATICAL_CANCELLATION`:** Generate algebraically valid equations containing matching factors in numerator/denominator ($\frac{\cancel{(x-2)}(x+3)}{\cancel{(x-2)}}$), identical terms on both sides of `=` ($\cancel{m}gh = \frac{1}{2}\cancel{m}v^2$), or opposite-sign additive pairs ($\cancel{+3x} - \cancel{3x}$). Draw single or double diagonal slashes at $30^\circ\text{–}70^\circ$ with realistic hand jitter.
2. **`ASYMPTOTIC_REDUCTION` (`\cancelto`):** Pierce a term ($ut$, $\frac{1}{n}$, $e^{-\infty}$) with a diagonal arrow terminating at a small handwritten scalar ($0, 1, \infty$) placed at the upper-right tip.
3. **`EDITORIAL_DELETION` (With Hard Negatives):** Include both classic dense horizontal scribbles over misspelled prose *and* **hard-negative single diagonal slashes** over non-matching false-start math fragments (e.g., crossing out a mistaken $2x$ that has no algebraic cancelling partner). This forces `NoteGAT` to rely genuinely on **visual + algebraic symmetry together**.

## 4. Stratified Relation Coverage & Curriculum Design (`STEM-NoteGraph-50K`)

To ensure balanced learning across all 9 pedagogical relations and prevent `NO_RELATION` D-LoS edges from drowning rare classes, stratify the 45,000 synthetic pages across four STEM domains (**Physics 35%**, **Calculus 25%**, **Linear Algebra 20%**, **Chemistry 20%**) with explicit per-page relation quotas:

| Pedagogical Relation / Primitive | Target Frequency in `STEM-NoteGraph-50K` | Source Primitives Composited | Key Anti-Shortcut Hard Negative |
| :--- | :--- | :--- | :--- |
| **`EXPLAINS_SUBTERM`** | ~1.8 edges/page | `MathWriting` / `CROHME` AST sub-terms + `IAM` / `GNHK` margin phrases | Unlinked margin note placed near an equation with *no* arrow. |
| **`STEP_TRANSITION_REASON`** | ~1.2 edges/page | Stacked multi-line derivation steps + right-margin justification arrows | Adjacent equations with no logical arrow (vertical D-LoS only). |
| **`MATHEMATICAL_CANCELLATION`** | ~0.8 pairs/page | Algebraically balanced cancelling factors + diagonal slashes | Single diagonal slash on an unmatched false-start math typo. |
| **`ASYMPTOTIC_REDUCTION`** | ~0.5 edges/page | Physics/limit terms + diagonal arrow + small handwritten $0, 1, \infty$ | Standard superscript exponent right next to a slashed term. |
| **`EDITORIAL_DELETION` / `REPLACEMENT`** | ~1.0 instances/page | Crossed-out prose words + optional above-line rewrite | Underlined or boxed emphasis word (must not be deleted). |
| **`CARET_INSERTION`** | ~0.7 instances/page | `^` symbol between prose words + smaller above-line inserted text | Inline exponent `^` inside a math expression. |
| **`BRACE_GROUPING`** | ~0.4 instances/page | Vertical hand-drawn `{` or `}` spanning 2–4 lines + shared note | Single-line set notation $\{x \in \mathbb{R}\}$ inside math. |
| **`SYMBOLIC_REFERENCE`** | ~0.5 pairs/page | Matching inline `*`, `†`, `(1)` and bottom/margin anchor | Multiplication asterisk `*` or numbered equation label `(1)`. |
| **`EMPHASIS_ENCLOSURE`** | ~0.8 instances/page | Hand-drawn single/double box, circle, or double underline around final law | Rectangular block inside a Free-Body Diagram or circuit. |

**Curriculum Progression for From-Scratch Training:**
- **Stage A (Clean Structural Pretraining — 40% epochs):** Flat pages, mild ruled lines, zero bleed-through, clean ink—lets `InkDet-FPN`, `InkHMER`, and `NoteGAT` converge rapidly on core geometry and grammar.
- **Stage B (Full Physical Domain Randomization — 60% epochs):** Full `UVDoc` 3D curl, shadows, reverse-side bleed, low-angle same-pen crossings, and JPEG compression—closing the sim-to-real gap before real-world fine-tuning.

## 5. `RealSTEM-Notes-500`: Real-World Benchmark & Annotation Protocol

Synthetic metrics alone never prove real-world generalization. `RealSTEM-Notes-500` serves as the **gold-standard real-world evaluation benchmark** (and optional tiny validation/few-shot adaptation set) comparing Factor 1 (From-Scratch) vs. Factor 2 (Open-Source).

### 5.1 Stratified Real-World Collection Matrix (500 Pages)
- **Subjects:** Physics (150 pages), Calculus & Analysis (125 pages), Linear Algebra & Discrete Math (125 pages), Chemistry (100 pages).
- **Writer Diversity:** Minimum **20–25 distinct human writers** (different handwriting slants, cursive vs. print, neat vs. rushed lecture notes).
- **Stationery & Capture Diversity:** Equal representation across plain, college-ruled, Indian register-ruled, and quad-grid paper; captured on mid-range Android phones, iPhones, and flatbed/tablet scans across daylight, dim desk-lamp, and overhead-shadow lighting.
- **Strict Writer-Disjoint Splitting:** Partition strictly **by writer ID** (never by page!)—e.g., 100 real pages from 4 writers reserved for optional domain-adaptation validation, and **400 completely unseen pages from 16+ unseen writers** locked as the blind test set.

### 5.2 Multi-Layer Annotation Protocol & Inter-Annotator Agreement (IAA)
Every page in `RealSTEM-Notes-500` is annotated across **four synchronized layers** matching the canonical `NoteGraph` JSON:
1. **Layer 1 (Content Regions & Transcriptions):** Tight polygons/boxes for prose lines, equations, margin notes, and sketches + canonical LaTeX/MathML (including `\cancel`, `\cancelto`) and prose text.
2. **Layer 2 (Meta-Ink Masks & Keypoints):** Pixel masks for arrows, slashes, carets, braces, boxes, and exact `(K_tail, K_head)` keypoints.
3. **Layer 3 (Sub-Expression AST Anchors):** Exact binding of every `EXPLAINS_SUBTERM` arrow to its ground-truth MathML node ID (with a formal adjudication rule: if an arrow targets the midpoint of a multiplicative product like $ut$, bind to the parent `<mrow>`).
4. **Layer 4 (9-Class Pedagogical Edges & `DIAGcess` Sketch Trees):** Directed relation labels plus Level 0/1/2 component labels for every freehand STEM sketch.

**Quality Control Gate:** Double-annotate a 10% overlap subset (50 pages) independently by two STEM annotators and verify **Cohen's $\kappa \ge 0.85$** on the 9 relation classes and **$\ge 95\%$ exact agreement** on sub-expression AST target nodes before locking the benchmark.

## 6. Dual-Factor Synthesis: Why This Data Pipeline Anchors Your Entire Thesis

- **For Factor 1 (From-Scratch):** `STEM-NoteGraph-50K` provides the exact pixel-level masks, `(tail, head)` keypoints, `MathWriting` symbol bounding boxes, `\cancel` AST trees, and `NoteGraph` edges needed to train all ~50M parameters of your own models from random initialization—without paying for millions of human labels.
- **For Factor 2 (Open-Source Baselines):** Evaluating both your 50M from-scratch pipeline and 7B+ open-source VLMs (`Qwen2.5-VL-7B`, `Uni-MuMER`) on the exact same writer-disjoint `RealSTEM-Notes-500` test set guarantees a **publishable, zero-leakage apples-to-apples benchmark**.

**Remaining Pure-Research Pass (Part 7):** If you want one final deep-research theoretical monograph before ever touching code, **Part 7** can cover **`InkDet-FPN-14M` Architecture & Multi-Task Loss Theory** (stride-4 `P2`–`P5` feature pyramid design, CenterNet penalty-reduced focal loss, Adaptive Wing keypoint loss, and Associative Embedding pull/push grouping).
