# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 8 (Offline Sketch De-Rendering, RANSAC Primitives & From-Scratch `Stroke-GNN-2M` for `DIAGcess`)

**Mode:** Pure Research & Mathematical Theory (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**From-Scratch `SketchDeRenderer` + `Stroke-GNN-2M` (~2M params)**) vs. Factor 2 (**Open-Source `VTracer` + 7B Diagram VLMs**)  
**Scope:** Complete theoretical pipeline for turning raw freehand STEM sketches (Free-Body Diagrams, electrical circuits, and 2D coordinate plots) into clean parametric SVGs, topological netlists, `DIAGcess` multi-layered XML trees with sonification, and BANA-compliant tactile graphics.

## 1. Why General Vectorizers & VLMs Fail on Handwritten STEM Sketches

When a blind STEM student encounters a hand-drawn Free-Body Diagram (FBD), resistor circuit, or calculus graph inside lecture notes, existing open-source tools fail in opposite ways:

- **General Image Captioning / VLMs (`Qwen2.5-VL`, `GPT-4o`):** Emit a flat 1–2 sentence prose summary (*"A block on a ramp with forces"*). The student cannot independently navigate components, inspect which resistors are in parallel, verify exact vector angles, or hear the shape of a curve via pitch sonification. Worse, VLMs routinely hallucinate circuit connectivity and arrow directions.
- **General Raster-to-SVG Vectorizers (`VTracer`, `Potrace`):** Trace the *outer boundary contour* of ink blobs rather than the *1D geometric centerline*, producing "path soup"—hundreds of ungrouped double-walled `<path>` polygons with no semantic IDs (`<g id="vec_mg">`), no topological connectivity, and no distinction between a force vector and a text label.

`InkGraph-A11y` solves this via **5-stage structured de-rendering**: Label Separation $\rightarrow$ Centerline RDP Simplification $\rightarrow$ RANSAC/MDL Primitive Fitting $\rightarrow$ `Stroke-GNN-2M` Semantic Grouping $\rightarrow$ `DIAGcess` + Tactile Compilation.

## 2. Stage A: Separating Text/Math Labels from Diagram Geometry

A freehand STEM sketch mixes two incompatible visual modalities in the same bounding box: **geometric strokes** (planes, force arrows, wires, axes, curves) and **embedded labels** ($mg$, $N$, $f_s$, $\theta$, $R_1 = 10\,\Omega$, axis tick numbers).

1. **Label-vs-Geometry Masking:** `InkDet-FPN-14M` (Part 7) predicts overlapping `math_inline` / `margin_note` / `prose_line` masks alongside `stem_diagram`. Any compact connected component inside `stem_diagram` whose stroke density, bounding-box aspect ratio, and `InkDet-FPN` math/text probability exceed threshold $\tau_{\text{lbl}}$ is extracted as a **floating label node** $v_L \in \mathcal{V}_{\text{label}}$ with centroid $(x_L, y_L)$ and routed to `InkHMER-12M` / `InkHTR-10M`.
2. **Clean Geometry Residual:** Removing label pixels leaves a pure geometric line drawing—preventing letters like `N` or `R` from being misparsed as triangular trusses or circuit loops!

## 3. Stage B: Centerline Extraction, Corner Splitting & Ramer-Douglas-Peucker (RDP)

Because offline notebook sketches have no temporal pen-up/pen-down $(x, y, t)$ order (unlike online datasets), atomic strokes must be recovered geometrically:

1. **Topological Skeletonization:** Apply Part 3's Zhang-Suen thinning + EDT-ratio spur pruning + brotherhood cluster merging to extract clean 1-pixel centerlines partitioned at junctions into ordered pixel chains $P = \{p_1, p_2, \dots, p_m\}$.
2. **Scale-Normalized Ramer-Douglas-Peucker (RDP) Simplification:** Recursively discard interior pixels whose perpendicular distance to the chord $\overline{p_1 p_m}$ is smaller than $\epsilon_{\text{RDP}} = \kappa \cdot \bar{w}_{\text{stroke}}$ (typically $\kappa \in [0.8, 1.5]$). This filters out hand-tremor staircase noise while strictly preserving true corners (rectangle vertices, V-barbs, resistor peaks).
3. **High-Curvature Corner Splitting:** Students frequently draw a 4-sided FBD block or an L-shaped circuit wire in one continuous stroke without lifting the pen. At every remaining RDP vertex $v_k$, compute the discrete turning angle:
   $$\Delta\phi_k = \arccos\!\left( \frac{(v_k - v_{k-1}) \cdot (v_{k+1} - v_k)}{\|v_k - v_{k-1}\|_2 \, \|v_{k+1} - v_k\|_2} \right)$$
   Whenever $\Delta\phi_k > \phi_{\text{corner}}$ (e.g., $45^\circ\text{–}55^\circ$) and adjacent segment lengths exceed $3\,\bar{w}_{\text{stroke}}$, split the polyline at $v_k$ into distinct atomic stroke primitives—while keeping alternating high-frequency zigzags flagged as candidate periodic components (resistors/springs).

## 4. Stage C: Multi-Model RANSAC Geometric Primitive Fitting & BIC Selection

For every atomic stroke $S = \{q_1, \dots, q_n\}$, fit four parametric geometric hypotheses via **RANSAC** (Random Sample Consensus) to reject hand-drawn endpoint hooks or minor ink blobs:

| Parametric Hypothesis $M$ | Mathematical Equation | Degrees of Freedom ($k$) | Typical STEM Diagram Roles |
| :--- | :--- | :---: | :--- |
| **1. Straight Line Segment** | $a x + b y + c = 0, \; a^2 + b^2 = 1$ | 2 (+ 2 endpoints) | Inclined planes, block edges, wires, force shafts, axes, capacitor plates. |
| **2. Circle / Circular Arc** | $(x - x_0)^2 + (y - y_0)^2 = r^2$ | 3 (+ 2 arc angles) | Pulleys, voltage/current sources, angle arcs ($\theta$), circuit junctions, lenses. |
| **3. Periodic Zigzag / Coil** | Alternating $\text{sgn}(\Delta\phi_k) = -\text{sgn}(\Delta\phi_{k-1})$ with uniform period $\lambda$ & amplitude $A$ | 4 | Resistors, inductors, mechanical springs. |
| **4. Smooth Cubic Bézier** | $B(t) = (1-t)^3 P_0 + 3(1-t)^2 t P_1 + 3(1-t) t^2 P_2 + t^3 P_3$ | 8 | Continuous function curves $y = f(x)$, field lines, curved reaction arrows. |

### Bayesian Information Criterion (BIC) / MDL Model Selection
A cubic Bézier ($k = 8$) can *always* fit a slightly wobbly hand-drawn straight line with lower raw residual error than a straight line ($k = 2$). To prevent overfitting straight physics lines into wavy splines, select the optimal primitive $M^*$ minimizing the **BIC / Minimum Description Length score**:

$$M^* = \arg\min_{M} \left( n \ln\!\left(\frac{\text{RSS}(M)}{n} + \epsilon\right) + k_M \ln(n) \right)$$

where $\text{RSS}(M)$ is the sum of squared orthogonal point-to-primitive residuals. Because BIC penalizes extra degrees of freedom by $k_M \ln(n)$, a straight line wins decisively unless the stroke exhibits genuine macroscopic curvature!

## 5. Stage D: From-Scratch `Stroke-GNN-2M` (Hierarchical Primitive Grouping & Semantics)

Once a sketch is decomposed into $N_p$ clean parametric primitives $\mathcal{V}_{\text{prim}}$ (typically 10–40 primitives per diagram) and $N_L$ transcribed label nodes $\mathcal{V}_{\text{label}}$, build a **Primitive Interaction Graph** $\mathcal{G}_{\text{sketch}} = (\mathcal{V}_{\text{prim}} \cup \mathcal{V}_{\text{label}}, \; \mathcal{E}_{\text{touch}} \cup \mathcal{E}_{\text{prox}})$:

- **Primitive Node Features:** Primitive type one-hot (`line`, `arc`, `circle`, `zigzag`, `bezier`), normalized center $(c_x, c_y)$, scale-normalized length/radius, orientation $(\cos 2\theta, \sin 2\theta)$, closed-loop indicator, and stroke-width ratio.
- **Label Node Features:** Normalized center $(x_L, y_L)$, aspect ratio, and symbolic STEM category flags (physics force token like `mg`/`N`/`f`, angle token `\theta`, electrical unit `\Omega`/`V`/`F`, coordinate axis label `x`/`y`/`t`).
- **Geometric Edge Features ($e_{ij}$):** Minimum endpoint-to-endpoint gap normalized by diagram scale, relative intersection angle $|\theta_i - \theta_j|$, **parallelism indicator** ($|\sin(\theta_i - \theta_j)| < 0.1$), **perpendicularity indicator** ($|\cos(\theta_i - \theta_j)| < 0.1$), T-junction indicator, and **containment indicator** (e.g., `+` / `-` inside a circle = DC source).

### Compact 3-Layer Edge-Conditioned `GATv2` (`Stroke-GNN-2M`, ~2M Parameters)
Using the exact dynamic `GATv2` formulation from Part 4, `Stroke-GNN-2M` runs 3 message-passing layers and outputs **three synchronized predictions**:
1. **Same-Component Grouping Affinity ($P_{\text{group}}(i, j)$):** Predicts which atomic primitives merge into one semantic STEM object (e.g., 1 straight shaft + 2 acute barbs $\rightarrow$ `force_vector`; 4 perpendicular touching segments forming a closed cycle $\rightarrow$ `block_mass`; 2 parallel unequal-length segments $\rightarrow$ `dc_battery`).
2. **Component Semantic Class:** Classifies each merged cluster across domain primitives (`inclined_plane`, `block`, `pulley`, `force_vector`, `angle_arc`, `resistor`, `capacitor`, `voltage_source`, `wire`, `coord_axis`, `function_curve`).
3. **Label-to-Component Binding ($P_{\text{bind}}(v_L \rightarrow C_k)$):** Attaches every transcribed MathML/text label ($mg$, $R_1$, $\theta$) to its exact geometric component.

## 6. Stage E: Deterministic Compilation Into `DIAGcess` XML, Sonification & BANA Tactile SVG

Because `Stroke-GNN-2M` outputs **exact parametric geometry + semantic component topology**, the compiler generates standards-compliant accessible outputs **deterministically without hallucination**:

| STEM Sketch Archetype | Extracted Parametric / Topological Facts | `DIAGcess` Level 0 / 1 / 2 Hierarchy & Interaction |
| :--- | :--- | :--- |
| **1. Free-Body Diagram (Mechanics)** | Incline angle $\theta$ from line slope; exact unit direction of every force vector relative to vertical and incline normal; contact surfaces. | **L0:** Overview of object + surface + force count. **L1:** `Surface & Object`, `Force Vectors`, `Reference Angles`. **L2:** Individual `<g id="vec_mg">` reading exact direction (*"Weight $mg$ pointing vertically downward"*). |
| **2. Electrical Circuit (Physics / EE)** | Graph-theoretic **netlist extraction** from wire junctions: automatically detects **series chains** (degree-2 nodes) and **parallel branches** (shared node pairs) plus component values ($R_1 = 10\,\Omega$). | **L0:** Circuit type, source voltage, total loops. **L1:** `Power Source`, `Series Branch`, `Parallel Sub-network`. **L2:** Individual components with exact connectivity (*"Resistor $R_1$, 10 ohms, connected in parallel with $R_2$ between nodes A and B"*). |
| **3. 2D Coordinate Plot (Calculus / Physics)** | Calibrated $(x, y)$ axes from straight orthogonal lines + ticks; Bézier curve sampled to find **monotonicity intervals, local extrema (peaks/troughs), and axis intercepts**. | **L0:** Axes labels, domain/range, global trend. **L1:** `Axes & Grid`, `Plotted Curves`, `Key Points (Intercepts/Extrema)`. **L2:** Piecewise curve segments supporting **`O`-key pitch sonification** mapping $y(x)$ to audio frequency! |

**Companion BANA Tactile SVG Export:** Because every component is already a clean parametric SVG primitive (not raster path soup), exporting a Swell-Paper / ViewPlus Tactile SVG simply sets uniform tactile stroke widths ($\ge 1.5\text{ pt}$), applies a force-directed repulsion pass on Braille callout boxes to guarantee $\ge 3.0\text{ mm}$ fingertip clearance, and translates every bound label via **Liblouis** (Nemeth/UEB).

## 7. Dual-Factor Comparison: From-Scratch `Stroke-GNN-2M` vs. Open-Source `VTracer` + VLM

| Evaluation Criterion | Factor 2: Open-Source `VTracer` + 7B Diagram VLM | Factor 1: From-Scratch `SketchDeRenderer` + `Stroke-GNN-2M` |
| :--- | :--- | :--- |
| **SVG Output Quality** | Hundreds of double-walled contour paths ("path soup"), no semantic `<g>` IDs. | Clean parametric single-centerline SVG primitives grouped by exact semantic ID. |
| **Topological Accuracy (Circuits / FBDs)** | VLM frequently confuses series vs. parallel loops and force angles. | Exact graph-theoretic netlist and exact trigonometric vector angles from RANSAC lines. |
| **`DIAGcess` & Sonification Ready** | Cannot produce piecewise navigable SVG curves or `active`/`grouped` XML reliably. | Native 3-level `DIAGcess` XML + piecewise curve sonification + BANA tactile clearance. |
| **Parameters & Compute** | ~7B parameters, 3–6 sec on 16 GB+ GPU. | **~2M parameters**, trains in **~3–6 hours** on synthetic STEM sketches, runs in **<15 ms on CPU**. |

## 8. Milestone Check: All 8 Pure-Research Pillars Complete!

With Parts 1–8 finished, you now have a **complete, zero-code, end-to-end theoretical specification** for building **100% of Project 4 (`InkGraph-A11y`) from scratch (~50M total parameters across all 5 neural modules)** alongside controlled Open-Source baselines:
- **Part 1:** Hypergraph Formulation, 2017–2026 SOTA Benchmarks, 6 Open Gaps & 5 Falsifiable Hypotheses
- **Part 2:** `MathWriting` Normalization, `CoMER` ARM, `PosFormer` Position Forest, `TAMER` Tree Matrix & `\cancel`/BBox Grammar Extensions
- **Part 3:** Zhang-Suen Artifacts, EDT Spur Pruning, Brotherhood Merging, Directed Line-Graph Elastica Dijkstra & Scale-Aware Cone LCA
- **Part 4:** `DocGraphLM` D-LoS + `GATv2` (`NoteGAT-4M`), W3C MathML 4 `intent`/`arg`, `DIAGcess` XML & Blind Student UX Protocol
- **Part 5:** `UVDoc` Coupled-Grid Notebook Dewarping (`DewarpNet-8M`), CIELAB Shadow Normalization, Chroma-Gated Comb 2D FFT & Bridging
- **Part 6:** `STEM-NoteGraph-50K` Sim-to-Real Physics, Biomechanical Meta-Ink Distributions & Writer-Disjoint `RealSTEM-Notes-500` Protocol
- **Part 7:** `InkDet-FPN-14M` Stride-4 Multi-Task Architecture, Multi-Label `clDice`, CenterNet Focal, Adaptive Wing & Associative Embedding
- **Part 8:** Offline Sketch De-Rendering, RDP/RANSAC/BIC Primitives & `Stroke-GNN-2M` for `DIAGcess` + BANA Tactile Graphics
