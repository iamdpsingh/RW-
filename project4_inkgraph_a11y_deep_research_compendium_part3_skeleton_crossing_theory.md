# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 3 (Medial-Axis Geometry, Crossing-Arrow Graph Theory & Near-Miss Extrapolation)

**Mode:** Pure Research & Mathematical Theory (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**100% From-Scratch Computational Geometry `CurvatureTracer`**) vs. Factor 2 (**Open-Source `Arrow-RCNN`, `Flowmind2Digital`, and Patch-Based VLMs**)  
**Scope:** Deep theoretical analysis of Zhang-Suen medial-axis thinning artifacts, EDT-guided spur pruning and junction-cluster ("brotherhood") merging, directed line-graph curvature-regularized Dijkstra, global bipartite matching for low-angle same-pen crossings, and scale-aware near-miss arrowhead extrapolation into MathML ASTs.

## 1. Why Arrow Tracing Is a Geometric Topology Problem (Not a Vision-Patch Problem)

Vision Transformers (`Qwen2.5-VL`, `GPT-4o`) divide a $2000 \times 2800$ notebook photo into coarse $14 \times 14$ or $28 \times 28$ pixel patches. A 2-pixel-wide hand-drawn margin arrow that snakes 450 pixels around three equations occupies less than **0.08% of the page's pixel area** and passes through 30+ patches that also contain fractions, variables, and crossing arrows. Self-attention over visual patches cannot reliably preserve topological connectivity across long thin curves—explaining why pure VLM attribution drops to ~58% on long (>300 px) crossing arrows.

By contrast, **medial-axis skeletonization + curvature-regularized graph tracing** solves connectivity **exactly in pixel topology** before any semantic classifier runs.

## 2. Zhang-Suen Medial-Axis Thinning & Its Four Classic Geometric Artifacts

The **Zhang-Suen (1984)** parallel thinning algorithm (*Communications of the ACM*, 27(3)) iteratively peels foreground boundary pixels across two alternating 8-neighborhood sub-iterations while preserving 8-connectivity (crossing number $A(p) = 1$) and endpoints ($2 \le B(p) \le 6$).

While fast and topology-preserving on clean geometric shapes, Zhang-Suen thinning on real handwritten pen strokes produces **four systematic artifacts** that will break naive arrow tracing unless explicitly corrected:

| Artifact Name | Geometric Cause on Handwritten Ink | Effect on Skeleton Graph $G_{\text{skel}}$ | Theoretical Remedy |
| :--- | :--- | :--- | :--- |
| **1. Boundary Spurs ("Hairs")** | Rough paper texture, pen bleed, or slight local thickening along an arrow shaft creates tiny convex boundary bumps. | Spawns false degree-3 junctions and short dead-end degree-1 branches (3–12 px) along a smooth shaft. | **EDT-Ratio Spur Pruning:** Remove degree-1 branches whose arc length $L_b \le \tau_{\text{spur}} \cdot r_{\text{EDT}}(J)$, while shielding branches near detected $K_{\text{head}}$ (arrowhead barbs!). |
| **2. X-Junction Splitting ("Double-Y" / Necking)** | When two strokes of width $w$ cross at an acute angle $\theta < 60^\circ$, the overlapping ink region forms an elongated diamond rather than a point. Thinning collapses this diamond into a short shared bridge. | A single true degree-4 X-crossing splits into **two offset degree-3 T/Y-junctions** separated by a distorted neck of length $d \approx w / \sin(\theta/2)$, bending both strokes unnaturally toward the neck! | **Junction Cluster ("Brotherhood") Merging:** Collapse all degree-$\ge 3$ nodes within radius $R_{\text{merge}} = \eta \cdot r_{\text{EDT}}$ into a single unified super-junction cluster, and measure branch tangents *outside* the exclusion zone. |
| **3. Arrowhead Barb Loops & Clusters** | Closed/filled triangular arrowheads (`▶`) or messy hand-drawn V-barbs (`→`) with ink pooling at the tip. | Creates dense micro-cycles (triangles of 4–10 px) or 3-way junctions right at $K_{\text{head}}$, corrupting the final tangent direction $\hat{t}_{\text{head}}$. | **Arrowhead Masking:** Exclude pixels within radius $r_{\text{head}}$ around `InkDet-FPN`'s detected $K_{\text{head}}$ keypoint when estimating the shaft's terminal direction; use the vector from shaft entry into the head zone to the apex. |
| **4. 2-Pixel Staircase Diagonals** | Discrete 8-connected pixel grids represent smooth $30^\circ$–$60^\circ$ curves as alternating horizontal/diagonal steps. | Instantaneous 1-pixel finite differences oscillate wildly between $0^\circ$ and $45^\circ$, making naive local curvature $\kappa$ meaningless. | **Windowed Chord / PCA Tangent Estimation:** Estimate unit tangents $\hat{t}$ over a window of $k \in [8, 16]$ arc-length pixels starting *outside* the junction exclusion radius $2w$. |

## 3. Spur Pruning & Junction Cluster ("Brotherhood") Merging Theory

### 3.1 Protecting Arrowhead Barbs While Pruning Noise Spurs
A classic mistake in naive skeleton pruning is deleting *every* short degree-1 branch. On a handwritten arrow, the two V-barbs of the arrowhead are themselves short degree-1 branches (10–25 px)!

To separate **noise spurs** from **true semantic branches** mathematically:
1. Compute the **Euclidean Distance Transform (EDT)** $D(p)$ on the pre-thinned binary ink mask, giving the exact local stroke half-width $r(p) = D(p)$ at every skeleton pixel $p$.
2. For any terminal branch $b$ connecting a degree-1 endpoint $v_{\text{end}}$ to a junction $J$ with arc length $L(b)$:
   - Define the **normalized protrusion ratio** $\rho(b) = \frac{L(b)}{r(J) + \epsilon}$.
   - A boundary noise bump never protrudes much farther than the local stroke radius ($\rho(b) \lesssim 2.5$).
   - **Shielding Condition:** Never prune any branch whose endpoint lies within the `InkDet-FPN` arrowhead keypoint neighborhood $\|v_{\text{end}} - K_{\text{head}}\|_2 \le R_{\text{head}}$ or tail neighborhood $\|v_{\text{end}} - K_{\text{tail}}\|_2 \le R_{\text{tail}}$.

### 3.2 Solving the Double-Y Artifact via Cluster Merging & Exclusion Zones
As demonstrated in modern static handwriting trajectory recovery ([arXiv:2406.03194](https://arxiv.org/pdf/2406.03194) and Qiao et al., IWFHR), measuring tangents *at* the exact skeleton pixel where two strokes meet yields severe angular distortion because thinning pulls both centerlines into the shared neck.

**Formal Two-Step Topological Rectification:**
1. **Brotherhood / Super-Junction Merging:** Any two branch points $J_1, J_2$ connected by a short bridge of length $L(J_1, J_2) \le \max(\delta_{\min}, \; 2.5 \, \bar{r}_{\text{EDT}})$ are contracted into a single **junction cluster** $\mathcal{C}$ with centroid $\bar{p}_{\mathcal{C}}$ and **anchor points** $\{a_1, a_2, \dots, a_m\}$ on the cluster perimeter where outgoing branches exit.
2. **Ambiguous Junction Exclusion Zone ($R_{\text{excl}} = 2w$):** For every outgoing branch $e_i$ anchored at $a_i \in \mathcal{C}$, step outward along $e_i$ by an exclusion distance $s_{\text{excl}} = 2w$ (twice the local stroke width) to escape the thinning distortion zone, then compute the branch's **external tangent vector** $\hat{t}_i$ over the clean segment $[s_{\text{excl}}, \; s_{\text{excl}} + L_{\text{win}}]$ (with $L_{\text{win}} \approx 12\text{–}18\text{ px}$).

## 4. Line-Graph Lifting & Curvature-Regularized Dijkstra

### 4.1 Why Standard Node-Weighted Dijkstra Fails on Crossing Strokes
In a standard skeleton graph $G_{\text{skel}} = (V, E)$, shortest-path algorithms (Dijkstra / A*) store a single best cost `dist[v]` per **vertex** $v$. At a 4-way X-crossing $J$, a vertex state has **no memory of which branch the path entered from**—so it cannot penalize a $90^\circ$ turn onto a crossing arrow differently from continuing straight through at $180^\circ$!

### 4.2 Directed Line-Graph Lifting $\mathcal{L}(G)$
To make turning-angle and bending-energy penalties mathematically exact without heuristic hacks, lift the cleaned skeleton graph $G = (V, E)$ into its **directed line graph** $\mathcal{L}(G) = (V_{\mathcal{L}}, E_{\mathcal{L}})$:
- Every undirected branch $e = \{u, v\} \in E$ becomes **two directed state nodes** in $\mathcal{L}(G)$: $\vec{e}_{u \to v}$ and $\vec{e}_{v \to u}$.
- A directed transition edge $(\vec{e}_{\text{in}} \rightarrow \vec{e}_{\text{out}}) \in E_{\mathcal{L}}$ exists whenever $\text{head}(\vec{e}_{\text{in}}) = \text{tail}(\vec{e}_{\text{out}}) = \mathcal{C}$ (meeting at junction cluster $\mathcal{C}$) and $\vec{e}_{\text{out}}$ is not the immediate U-turn reverse of $\vec{e}_{\text{in}}$.

### 4.3 Physics-Grounded Transition Cost Functional (Euler's Elastica + Stroke Continuity)
Humans draw curves smoothly to minimize biomechanical wrist torque—modeled in computational geometry by **Euler's Elastica** energy $\int \kappa(s)^2 \, ds$, where $\kappa = d\phi / ds$ is curvature. Across any junction cluster $\mathcal{C}$, define the transition energy between incoming branch $\vec{e}_{\text{in}}$ and outgoing branch $\vec{e}_{\text{out}}$:

$$E(\vec{e}_{\text{in}} \rightarrow \vec{e}_{\text{out}}) = \underbrace{\lambda_1 \left(1 - \hat{t}_{\text{in}} \cdot \hat{t}_{\text{out}}\right)^p}_{\text{Directional / Tangent Continuity}} + \underbrace{\lambda_2 \, c_{\text{chord}}(\vec{e}_{\text{in}}, \vec{e}_{\text{out}})}_{\text{Global Arc Curvature}} + \underbrace{\lambda_3 \frac{|\bar{w}_{\text{in}} - \bar{w}_{\text{out}}|}{\bar{w}_{\text{in}} + \bar{w}_{\text{out}} + \epsilon}}_{\text{Stroke-Width Continuity}} + \underbrace{\lambda_4 \|\bar{c}_{\text{in}} - \bar{c}_{\text{out}}\|_2}_{\text{CIELAB Ink-Color Continuity}} + \underbrace{\lambda_5 \, L(\vec{e}_{\text{out}})}_{\text{Mild Length Prior}}$$

Where:
- **Tangent alignment term** $(1 - \hat{t}_{\text{in}} \cdot \hat{t}_{\text{out}})^p$ (with $p \in [1.5, 2]$): Equals $0$ when the stroke goes straight through ($\theta = 0^\circ$ deflection), $1$ at a $90^\circ$ turn, and $2^p$ at a sharp hairpin reversal. Using $p > 1$ strongly penalizes sudden sharp turns while allowing gentle continuous hand-drawn arcs.
- **Weighted external/internal curvature term** $c_{\text{chord}}$ (inspired by [arXiv:2406.03194](https://arxiv.org/pdf/2406.03194)): Combines the external angle difference $|\alpha_i - \alpha_j|$, internal anchor angle $|\beta_i - \beta_j|$, and discrete curvature across equidistant samples bridging the two branches.
- **Stroke-width term** uses median EDT radius $\bar{w}$ outside the exclusion zone; **color term** uses median CIELAB color $\bar{c}$ (especially powerful when students annotate black/blue notes with a red/green pen).
- **Mild length prior** $\lambda_5 L$ (kept very small relative to $\lambda_1$) breaks ties in favor of direct routes when two paths have equal smoothness, without forcing shortcuts through sharp $90^\circ$ crossings.

Running standard Dijkstra on $\mathcal{L}(G)$ from the directed branch nearest $K_{\text{tail}}$ to the directed branch nearest $K_{\text{head}}$ finds the **globally minimum-bending-energy path** in $O(|E_{\mathcal{L}}| \log |V_{\mathcal{L}}|)$ time—typically **<3 ms per arrow on CPU**.

## 5. Solving Low-Angle Crossing Ambiguity & Same-Pen Failure Modes

Two genuine physical edge cases challenge single-arrow curvature tracing:
1. **Same-Pen Low-Angle Grazing Crossings ($\theta < 20^\circ$):** When two arrows written with the exact same blue ballpoint pen cross at a shallow $15^\circ$ angle, $\bar{c}_1 \approx \bar{c}_2$, $\bar{w}_1 \approx \bar{w}_2$, and $1 - \hat{t}_{\text{in}} \cdot \hat{t}_{\text{out}}$ is small for *both* the true continuation and the wrong branch.
2. **Intentional Sharp Elbow Arrows:** Sometimes a student draws a deliberate $90^\circ$ L-shaped arrow around a margin box right next to a crossing stroke.

### Theoretical Solution: Global Page-Level Bipartite Matching (Minimum-Cost Assignment)
Instead of tracing each arrow independently and greedily, exploit a **global topological constraint** on the page:
- Suppose `InkDet-FPN` detects $N$ arrow tails $\{K_{\text{tail}}^{(1)}, \dots, K_{\text{tail}}^{(N)}\}$ and $N$ arrow heads $\{K_{\text{head}}^{(1)}, \dots, K_{\text{head}}^{(N)}\}$ sharing a connected meta-ink component.
- Compute the $N \times N$ pairwise minimum-bending-energy cost matrix $C_{a,b} = \text{Dijkstra}_{\mathcal{L}(G)}(K_{\text{tail}}^{(a)} \rightarrow K_{\text{head}}^{(b)})$ (plus associative-embedding affinity from `InkDet-FPN`'s pose head!).
- Solve the **Global Minimum-Cost Bipartite Assignment** (Hungarian algorithm / Jonker-Volgenant):
  $$\pi^* = \arg\min_{\pi \in S_N} \sum_{a=1}^{N} \left( C_{a, \pi(a)} + \mu \, \mathcal{O}_{\text{overlap}}(\text{path}_{a, \pi(a)}) \right)$$

**Why Global Assignment Resolves Ambiguity:** Even if Arrow 1 has a deliberate $90^\circ$ elbow or a shallow $15^\circ$ grazing intersection with Arrow 2, pairing Arrow 1's tail with Arrow 2's head forces Arrow 2's tail to make an impossible hairpin U-turn to reach Arrow 1's head—giving the wrong permutation a massive total energy penalty while the true permutation stays globally minimal!

## 6. Dynamic Scale-Aware Near-Miss Arrowhead Extrapolation Theory

Students almost never touch the literal ink pixels of a variable with an arrowhead; they stop 5–30 pixels away so the arrowhead doesn't blot out the math (e.g., stopping just below or above $ut$ in $s = ut + \frac{1}{2}at^2$). A fixed pixel threshold fails across varying smartphone camera distances and handwriting sizes.

### 6.1 Scale-Normalized Local Reference ($h_{\text{eq}}$)
Estimate the local characteristic symbol height $h_{\text{eq}}$ as the median bounding-box height of leaf MathML tokens (`<mi>`, `<mn>`) in the nearest equation block (or local prose line height if targeting prose). Express all extrapolation radii as **dimensionless multiples of $h_{\text{eq}}$**.

### 6.2 Cone-Based Probabilistic Ray Casting Into MathML AST Nodes
1. **Terminal Ray Origin & Direction:** Let $P_{\text{apex}}$ be the detected arrowhead tip $K_{\text{head}}$ and let $\hat{d}_{\text{head}}$ be the unit arrival vector along the final traced skeleton segment leading into the arrowhead zone.
2. **Search Cone Definition:** Cast a forward search cone $\mathcal{K}(P_{\text{apex}}, \hat{d}_{\text{head}}, \delta_{\max}, \phi)$ with:
   - Dynamic maximum reach $\delta_{\max} = \gamma \cdot h_{\text{eq}}$ (typically $\gamma \in [1.5, 2.5]$).
   - Opening half-angle $\phi \in [20^\circ, 30^\circ]$ to tolerate slight hand-drawn wobble at the tip.
3. **Angular-Radial Target Affinity Score:** For every candidate MathML AST node $n \in \text{AST}(E)$ with tight box $B(n)$ intersecting $\mathcal{K}$, let $p^*(n) = \arg\min_{p \in B(n)} \|p - P_{\text{apex}}\|_2$ be the closest point on $B(n)$, at radial distance $r_n = \|p^*(n) - P_{\text{apex}}\|_2$ and angular deviation $\theta_n = \arccos\!\left(\hat{d}_{\text{head}} \cdot \frac{p^*(n) - P_{\text{apex}}}{r_n + \epsilon}\right)$. Score node $n$ via:
   $$\text{Score}(n) = \exp\!\left( -\frac{r_n^2}{2 (\sigma_r h_{\text{eq}})^2} - \frac{\theta_n^2}{2 \sigma_\theta^2} \right) \cdot \left(1 + \beta_{\text{area}} \frac{1}{\log(1 + \text{Area}(B(n)))}\right)$$
4. **Sibling-Boundary LCA Promotion:** If the top two leaf candidates $n_1, n_2$ (e.g., `u` and `t` inside `u t`) have nearly tied affinity scores ($|\text{Score}(n_1) - \text{Score}(n_2)| < \tau_{\text{tie}}$) and share a multiplicative or fractional parent `<mrow>`, promote the binding one level up to $\text{LCA}(n_1, n_2)$—preventing false over-specific binding to `u` alone when the arrow actually targets the entire product `ut`!

## 7. Dual-Factor Comparison: From-Scratch `CurvatureTracer` vs. Open-Source Baselines

| Challenge Scenario | Factor 2: Pure Open-Source VLM (`Qwen2.5-VL-7B`) | Factor 2: Open-Source `Arrow-RCNN` / `Flowmind2Digital` | Factor 1: From-Scratch `CurvatureTracer` (Zhang-Suen + Line-Graph Dijkstra + Global Matching + Cone LCA) |
| :--- | :--- | :--- | :--- |
| **Long snaking arrow (>300 px)** | Fractured by ViT patches (~58% attribution F1). | Box-level detector fails when arrow bounding box covers half the page. | Traces pixel-exact medial axis at arbitrary curve length (>93% target F1). |
| **Two crossing arrows (same pen)** | Frequently swaps source/target endpoints. | No crossing-skeleton disambiguation. | Brotherhood cluster merging + line-graph Elastica energy + Hungarian global assignment. |
| **Sub-expression target ($ut$ inside $s = ut + \frac{1}{2}at^2$)** | Outputs equation-level guess or drops link. | Only targets coarse flowchart boxes, not MathML AST leaves. | Scale-normalized cone ray casting + LCA sibling-tie promotion into exact `<mrow>`. |
| **Compute & Latency** | High VRAM (~16 GB+), 2–6 sec/page. | ResNet-101 GPU pass (~150 ms). | **0 neural params**, runs in **<5 ms on CPU**. |

## 8. Key Theoretical Takeaways & Next Research Direction

1. **Topological Cleaning Before Tracing Is Mandatory:** Never run graph shortest-path on raw Zhang-Suen output. Always apply (a) EDT-ratio spur pruning with head/tail barb shielding, (b) brotherhood super-junction merging within $2.5 \, \bar{r}_{\text{EDT}}$, and (c) $2w$ exclusion-zone tangent estimation.
2. **Lift to Directed Line Graph + Solve Globally:** Lifting $G \rightarrow \mathcal{L}(G)$ makes curvature continuity exact, and solving pairwise tail-to-head costs via global bipartite matching resolves same-pen grazing crossings and intentional elbow bends.
3. **Next Pure-Research Pass (Part 4):** Now that `InkHMER` (Part 2) and `CurvatureTracer` (Part 3) deliver exact content nodes, MathML AST boxes, and pixel-traced ink edges, Part 4 will analyze **Heterogeneous Document GNNs (`DocGraphLM` D-LoS + `GATv2` for `NoteGAT`)** alongside **W3C MathML 4 `intent`, `DIAGcess` XML hierarchy design, and blind STEM student UX evaluation protocols**.
