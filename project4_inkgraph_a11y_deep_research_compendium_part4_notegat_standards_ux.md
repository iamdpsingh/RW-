# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 4 (`NoteGAT`, D-LoS Graphs, W3C MathML 4 `intent`, `DIAGcess` & Blind STEM UX Evaluation)

**Mode:** Pure Research & Theoretical Architecture (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**From-Scratch `NoteGAT-4M` & Deterministic Accessibility Compilers**) vs. Factor 2 (**Open-Source `Qwen2.5-VL-7B` SoM Prompting & Standard Runtimes `MathJax`/`SRE`/`DIAGcess.js`/`Liblouis`**)  
**Scope:** Deep theoretical analysis of `DocGraphLM` Direction Line-of-Sight (D-LoS) graph construction, `GATv2` dynamic edge-conditioned attention mathematics, W3C MathML 4 `intent`/`arg` semantics, `DIAGcess` multi-layered XML hierarchy design, and controlled blind STEM student UX evaluation protocols.

## 1. Document Graph Construction: `DocGraphLM` D-LoS + Explicit Meta-Ink Edges

To classify pedagogical relationships across a handwritten STEM page without running a heavy 7B+ VLM at inference, `NoteGAT` represents the entire page as a **Heterogeneous Typed Graph** $\mathcal{G} = (\mathcal{V}, \mathcal{E})$.

### 1.1 Node Types ($\mathcal{V} = \mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}$)
1. **Page-Level Content Nodes ($\mathcal{V}_{\text{content}}$):**
   - `prose_line`, `math_display`, `math_inline`, `margin_note`, `table`, `stem_diagram` (freehand sketch), `ref_symbol` (`*`, `†`, `(1)`), and `slash_candidate`.
2. **Sub-Expression MathML AST Nodes ($\mathcal{V}_{\text{ast}}$):**
   - Internal `<mrow>`, `<mfrac>`, `<msup>`, `<msub>`, and `<menclose>` nodes plus leaf `<mi>`, `<mn>`, `<mo>` nodes inside every equation, each carrying its tight pixel bounding box $B(n)$ from `InkHMER` (Part 2).

### 1.2 Why `DocGraphLM`'s Direction Line-of-Sight (D-LoS) Beats $k$-NN
In standard document graphs, connecting each node to its $k$ Euclidean nearest neighbors fails on cluttered pages: a margin note on the right might have 5 tiny tokens from the equation directly above it as its $k$-NN, completely missing the equation directly to its left.

Following **DocGraphLM** (Wang et al., 2024, [arXiv:2401.02823](https://arxiv.org/html/2401.02823v1)), Project 4 constructs **implicit spatial edges** $\mathcal{E}_{\text{D-LoS}}$ by partitioning the $360^\circ$ plane around every node $u$ into **eight $45^\circ$ directional sectors** $\{S_0, S_1, \dots, S_7\}$ (N, NE, E, SE, S, SW, W, NW) and connecting $u$ to its **nearest visible neighbor in each sector**.
- **What D-LoS Captures Automatically:**
  - Caret insertions (`^`) sitting directly above a prose line (Sector N/S).
  - Unlinked margin notes aligned horizontally beside a proof step (Sector E/W).
  - Vertically stacked derivation lines `eq_1` $\rightarrow$ `eq_2` $\rightarrow$ `eq_3` (Sector S).
  - Small scalar values ($0, 1, \infty$) hovering near the tip of a `\cancelto` diagonal slash (Sector NE).

### 1.3 Fusing Implicit D-LoS Edges with Explicit Meta-Ink Edges ($\mathcal{E} = \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}$)
D-LoS alone cannot link a margin note in the top-right corner to a sub-term in the bottom-left equation when 400 pixels and 3 equations sit in between. Therefore, Project 4 injects **explicit skeleton-traced edges** $\mathcal{E}_{\text{ink}}$ produced by `CurvatureTracer` (Part 3):
- Directed edges $(u \rightarrow n^*)$ from source annotation/equation nodes to exact MathML AST sub-nodes $n^* \in \mathcal{V}_{\text{ast}}$.
- Brace-grouping candidate edges spanning vertical line intervals $[L_i, L_j]$.
- Slash-to-node overlap edges for 3-way cancellation classification.

## 2. `NoteGAT`: Edge-Conditioned `GATv2` Dynamic Attention Mathematics

### 2.1 Why Original `GAT` Fails & Why `GATv2` Is Mathematically Required
In the original Graph Attention Network (Veličković et al., 2018), attention logits between query node $i$ and key node $j$ are computed as:

$$e_{ij}^{\text{GAT}} = \text{LeakyReLU}\!\left( \mathbf{a}^\top [W h_i \,\|\, W h_j] \right)$$

As proven by **Brody, Alon & Yahav (ICLR 2022, [arXiv:2105.14491](https://arxiv.org/html/2105.14491v3))**, because linear layers $W$ and $\mathbf{a}$ are applied consecutively with no non-linearity between them, they collapse into a single linear function—meaning **GAT computes only *static* attention** (there exists a single neighbor $j^*$ that scores highest regardless of which query node $i$ is asking!). On a STEM note where a margin note node needs to attend strongly to its arrow-targeted `<mrow>` while an equation node needs to attend strongly to its sibling derivation line, static attention is fundamentally incapable of representing query-dependent routing.

**`GATv2` fixes this** by applying the shared linear projection *before* the non-linearity and $\mathbf{a}^\top$ *after* it—making it a **universal approximator of dynamic attention**.

### 2.2 Edge-Conditioned `GATv2` Formulation for `NoteGAT-4M`
Extend `GATv2` to incorporate explicit **edge feature vectors** $e_{ij} \in \mathbb{R}^{d_e}$ (encoding skeleton arc length, Elastica bending energy, D-LoS sector one-hot, head-to-target distance normalized by $h_{\text{eq}}$, ink-color match, and algebraic cancellation symmetry):

$$e_{ij}^{(l)} = \mathbf{a}^\top \, \text{LeakyReLU}\!\left( W_q h_i^{(l)} + W_k h_j^{(l)} + W_e e_{ij} \right)$$

$$\alpha_{ij}^{(l)} = \frac{\exp\!\left(e_{ij}^{(l)}\right)}{\sum_{k \in \mathcal{N}(i)} \exp\!\left(e_{ik}^{(l)}\right)}, \qquad h_i^{(l+1)} = \sigma\!\left( \sum_{j \in \mathcal{N}(i)} \alpha_{ij}^{(l)} \left( W_v h_j^{(l)} + W_{ev} e_{ij} \right) \right)$$

Using $M = 4$ attention heads across $L = 3$ message-passing layers with residual connections and LayerNorm keeps `NoteGAT` at **~3M–5M parameters** while allowing every node to aggregate multi-hop geometric, textual, and algebraic context.

### 2.3 Joint Multi-Task Output Heads & Loss Function
`NoteGAT` outputs two synchronized predictions from final node embeddings $h_u^{(L)}, h_v^{(L)}$ and edge features $e_{uv}$:
1. **9-Class Pedagogical Edge Classifier:** Classifies every candidate edge $(u, v) \in \mathcal{E}$ over the 9 pedagogical relations (`EXPLAINS_SUBTERM`, `STEP_TRANSITION_REASON`, `MATHEMATICAL_CANCELLATION`, `ASYMPTOTIC_REDUCTION`, `EDITORIAL_DELETION`, `EDITORIAL_REPLACEMENT`, `CARET_INSERTION`, `BRACE_GROUPING`, `SYMBOLIC_REFERENCE`) plus `NO_RELATION` (crucial for pruning spurious D-LoS edges!).
2. **Enclosure & Slash Node Classifier:** Classifies emphasis boxes (`DOUBLE_BOXED_KEY_RESULT`, `CIRCLED`, `UNDERLINED`) and validates the 3-way slash semantics using symbolic cancellation symmetry features (whether the struck sub-tree appears in both numerator/denominator or both sides of `=`).

Trained with focal cross-entropy (to handle class imbalance against `NO_RELATION` D-LoS edges) plus `DocGraphLM`-style local-neighborhood distance weighting $(1 - r_{u,v})$ on implicit spatial edges.

## 3. W3C MathML 4 `intent` Semantics & SRE Integration Theory

Once `NoteGraph` is constructed, the compiler must emit **W3C MathML 4** ([W3C MathML 4 Spec](https://www.w3.org/TR/mathml4/), [arXiv:2407.06720](https://arxiv.org/html/2407.06720v2)) so **Speech Rule Engine (SRE)** and **MathCAT** voice mathematical structure—including handwritten cancellations—accurately.

### 3.1 Core `intent` & `arg` Mechanics
- Any MathML presentation element accepts `intent="..."` (specifying semantic function/concept + speech hints) and `arg="name"` (labeling child sub-trees referenced as `$name` inside `intent`).
- **Safety Rule:** If an `intent` string has invalid syntax or references a non-existent `arg`, Assistive Technology (AT) falls back to literal presentation reading—so `NoteGraphCompiler` must validate every generated `arg` reference deterministically.
- **Invisible Operators:** Always insert `&#x2061;` (*ApplyFunction*) between function names (`sin`, `f`) and arguments, and `&#x2062;` (*InvisibleTimes*) in products like $u\,t$ so SRE recognizes $ut$ as a multiplicative `<mrow>` rather than a two-letter identifier.

### 3.2 Exact MathML 4 `intent` Mappings for Project 4's Meta-Ink Primitives

| Handwritten Phenomenon | MathML 4 Structure + `intent` / `arg` Attributes | Resulting SRE / AT Spoken Output |
| :--- | :--- | :--- |
| **Algebraic cancellation** ($\cancel{m}$) | `<menclose notation="updiagonalstrike" intent="cancelled($x)"><mi arg="x">m</mi></menclose>` | *"cancelled m"* |
| **Asymptotic reduction** ($\cancelto{0}{ut}$) | `<mover intent="reduces-to($term, $val)"><menclose notation="updiagonalarrow"><mrow arg="term"><mi>u</mi><mo>&#x2062;</mo><mi>t</mi></mrow></menclose><mn arg="val">0</mn></mover>` | *"u times t reduces to 0"* |
| **Indian combinatorics** ($^n C_r$) | `<msubsup intent="binomial-coefficient($n, $r)"><mi>C</mi><mi arg="r">r</mi><mi arg="n">n</mi></msubsup>` (or `:literal` when ambiguous) | *"n choose r"* (not *"C sub r super n"*) |
| **Sub-expression margin arrow** (arrow from note to $ut$) | `<mrow id="eq_4_term_1" aria-details="margin_note_2"><mi>u</mi><mo>&#x2062;</mo><mi>t</mi></mrow>` | *"u times t — has annotation"* (`Alt+A` jumps to `<aside id="margin_note_2">`) |
| **Editorial mistake** (scribbled word) | `<del class="note-edit-del" hidden>` (Clean Study Mode) / visible in Audit Mode (`Alt+M`) | Silent during clean study; *"deleted: accelerashun"* when auditing |

### 3.3 Avoiding the Two MathML Accessibility Pitfalls (W3C Gap Analysis)
1. **Equation System vs. Matrix (`<mtable>`):** A multi-line aligned derivation (`s = ...`, `v = ...`) rendered inside `<mtable>` causes screen readers to announce *"2 by 2 matrix"* unless wrapped with `intent="system-of-equations($rows)"` or split into linked equation blocks via `NoteGAT`.
2. **Literal Notation vs. Semantic Meaning:** Coordinate pairs `(x, y)` or intervals `[a, b]` need `intent="point($x, $y)"` or `intent="closed-interval($a, $b)"` when `NoteGAT`'s surrounding prose context indicates geometry or calculus, rather than *"open paren x comma y close paren"*.

## 4. `DIAGcess` Multi-Layered XML Hierarchy & Tactile Compilation Theory

For freehand STEM sketches (Free-Body Diagrams, circuits, coordinate plots), alt-text alone fails because it forces a **linear summary** onto a **2D relational structure**. Following **Fitzpatrick & Sorge's `DIAGcess` architecture** ([NIST Slides](https://www.nist.gov/document/volker-sorge-slidespdf)), `InkGraph-A11y` compiles every vectorized SVG sketch into two synchronized files:
1. **Clean Semantic SVG** where every meaningful visual component has a unique `<g id="...">` identifier.
2. **Multi-Layered `DIAGcess` XML Navigation Tree** classifying nodes into three structural roles:
   - **`active` nodes:** Independently inspectable components (`block`, `inclined_plane`, `force_gravity`, `force_normal`, `resistor_1`).
   - **`passive` nodes:** Decorative or auxiliary labels/arrowheads read as properties of their parent active node.
   - **`grouped` nodes:** Composite subsystems (`forces_acting_on_block`, `parallel_branch_AB`) enabling hierarchical zoom.

### Three-Level Navigation Tree Design (Example: Inclined-Plane FBD)
- **Level 0 (Root Overview):** *"Free-body diagram of a block resting on an inclined plane at angle theta, showing three force vectors."*
  - Press `↓` to enter **Level 1 (Structural Groups):**
    1. `group_geometry`: *"Surface and Object: inclined plane at angle theta with block."*
    2. `group_forces`: *"Force Vectors: 3 forces acting on the block."*
    3. `group_axes`: *"Coordinate Axes: x parallel to incline, y perpendicular."*
  - Press `↓` on `group_forces` to enter **Level 2 (Atomic Elements):**
    - `vec_mg`: *"Weight vector m g, pointing vertically downward."* (`←`/`→` cycles to `vec_N` *"Normal force N, perpendicular to incline"* and `vec_fs` *"Static friction f sub s, pointing up the incline"*).
  - **Continuous Curve Sonification (`O` key):** For coordinate plots ($y = f(x)$), `DIAGcess` maps $y$-amplitude to audio pitch frequency across $x$ so blind learners hear slopes, peaks, and intercepts directly.

### BANA Tactile Graphics Constraints (Pre-Embossing Verification Theory)
When exporting the companion B&W Tactile SVG for Swell-Paper or ViewPlus embossers, the compiler must enforce physical fingertip-resolution invariants:
- **Minimum tactile stroke width:** $\ge 1.5\text{ pt}$ ($\sim 0.53\text{ mm}$).
- **Minimum inter-element clearance:** $\ge 3.0\text{ mm}$ between parallel lines/hatching and text boxes (if a hand-drawn arrow label sits closer than $3\text{ mm}$, the compiler pushes the Braille callout radially outward and adds a thin leader line).
- **Braille Translation:** Every text label inside the SVG is replaced by Unicode Braille patterns translated via **Liblouis** (UEB Grade-2 for prose labels, Nemeth or UEB Math for variables/equations) at fixed $24\text{ pt}$ Braille cell spacing so characters never overlap when embossed.

## 5. Blind STEM Student UX Evaluation Protocols

Technical accuracy (mAP, ExpRate, F1) does not guarantee human usability. A rigorous evaluation of Project 4 requires a **two-phase accessibility study** modeled on assistive-technology HCI protocols:

### 5.1 Automated Pre-Screening (Zero-Human Gate)
- **`axe-core` WCAG 2.2 AA Audit:** Zero critical/serious ARIA, heading-hierarchy, contrast, or keyboard-focus violations across all generated HTML5 pages.
- **SRE & MathCAT Determinism Check:** Programmatically verify every generated `<math>` block parses into valid enriched MathML with zero broken `arg` or `aria-details` IDs.

### 5.2 Controlled Human Study with Screen-Reader Users (NVDA / VoiceOver / JAWS)
Recruit blind or low-vision STEM learners (or certified accessibility specialists operating blindfolded with screen-reader-only audio) in a **within-subjects crossover design** comparing:
- **Condition A (Baseline):** Standard linear OCR/VLM Markdown + LaTeX output.
- **Condition B (`InkGraph-A11y`):** Clean Study Mode + `Alt+M` Audit Mode + `aria-details` sub-expression jumps + `DIAGcess` diagram explorer.

**Four Quantitative & Qualitative UX Metrics:**
1. **Comprehension Accuracy (5-question quiz per lecture page):** Specifically testing *relational* questions that linear OCR breaks (e.g., *"Which exact term in the kinematic equation vanished, and why?"*, *"Where did mass $m$ go between step 2 and step 3?"*, *"Which direction does static friction point on the FBD?"*).
2. **Task Completion Time (seconds):** Time to locate a specific margin justification and return to the equation.
3. **Cognitive Load (NASA-TLX):** Mental demand and frustration scores comparing Clean Study Mode vs. verbose inline annotations.
4. **Navigation Efficiency (Keystroke Count):** Number of `Tab`/`Arrow`/`Alt+A` keystrokes needed to inspect an annotated derivation step.

## 6. Complete Pure-Research Synthesis (Parts 1–4)

Across Parts 1–4, you now hold the complete **zero-code theoretical foundation** for building Project 4 (`InkGraph-A11y`) from first principles:

| Research Pass | Core Subsystem Solved | Key From-Scratch Innovation |
| :--- | :--- | :--- |
| **Part 1** | Whole-System Hypergraph & SOTA Gaps | Formulated $\mathcal{G} = (\mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}, \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}})$, 6 open research gaps, and 5 falsifiable ablation hypotheses. |
| **Part 2** | Symbol-Grounded HMER (`InkHMER-12M`) | Combined `PosFormer` Position Forest + `TAMER` parent-child matrix + `\cancel`/`\cancelto` grammar + supervised `MathWriting` visible-token BBox head. |
| **Part 3** | Topological Arrow Tracing (`CurvatureTracer`) | Solved Zhang-Suen spurs & Double-Y artifacts via EDT pruning + brotherhood merging + directed line-graph Elastica Dijkstra + global bipartite matching + cone LCA. |
| **Part 4** | Graph Reasoning (`NoteGAT-4M`), Standards & UX | Fused D-LoS + skeleton edges in edge-conditioned `GATv2`; mapped outputs to W3C MathML 4 `intent`, `DIAGcess` XML, BANA Tactile SVG, and NASA-TLX blind UX evaluation. |

**Remaining Pure-Research Passes (Optional):**
- **Part 5:** Ruled-Line Signal Processing (CIELAB, 2D FFT notch filtering, morphological bridging) & `UVDoc` 3D coupled-grid notebook dewarping theory.
- **Part 6:** `STEM-NoteGraph-50K` Sim-to-Real Data Generation Theory (ink bleed, paper physics, procedural Bézier meta-ink distributions, and `RealSTEM-Notes-500` annotation guidelines).
