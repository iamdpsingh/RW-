# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 7 (`InkDet-FPN-14M` Architecture, CenterNet Focal Loss, Adaptive Wing Keypoints & Associative Embedding Theory)

**Mode:** Pure Research & Mathematical Theory (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**From-Scratch `InkDet-FPN-14M` Multi-Task Stride-4 Detector**) vs. Factor 2 (**Open-Source `YOLOv11m-Seg` + `YOLOv11m-Pose` COCO-Pretrained Baselines**)  
**Scope:** Complete theoretical design of Project 4's primary vision backbone—explaining why natural-image anchor/stride-8 detectors fail on handwritten meta-ink, how a `P2`–`P5` stride-4 multi-task FPN resolves 1–2 px strokes and tiny carets, and the exact mathematics of multi-label overlapping masks, CenterNet penalty-reduced focal loss, Adaptive Wing keypoint loss, Associative Embedding pull/push grouping, and homoscedastic uncertainty loss balancing.

## 1. Why Off-the-Shelf Object Detectors (`YOLOv11`, Faster R-CNN) Struggle on Handwritten Meta-Ink

Standard object detectors are engineered for COCO natural photographs (solid opaque objects like cars, dogs, and people). Handwritten STEM pages violate **four core assumptions** of COCO detectors:

1. **The Hollow-Box / Extreme-Aspect-Ratio Paradox:** A curved 450 px margin arrow occupies a huge $400 \times 400\text{ px}$ bounding box whose interior is **98% unrelated equations and whitespace**. Standard RoIAlign / box-based instance heads pool features from all those unrelated equations, causing massive feature contamination. Similarly, a vertical curly brace (`}`) spanning 4 lines has an aspect ratio of $1:15$, while a single prose line has an aspect ratio of $20:1$.
2. **The Stride-8 Resolution Cliff:** `YOLOv11` and standard FPNs start detection at `P3` (stride 8). On a $1024 \times 1440$ input, an inline caret (`^`), footnote asterisk (`*`), or thin 2 px arrowhead barb is only $8\text{–}14\text{ px}$ wide—collapsing into a single $1 \times 1$ feature cell at stride 8 and losing sub-pixel directional precision.
3. **Mutually Exclusive Softmax Masks Fail on Overlapping Ink:** In natural scenes, a pixel belongs to either a person *or* a chair. On handwritten STEM notes, a diagonal cancellation slash (`slash_stroke`) physically **crosses the exact same ink pixels** as an equation (`math_display`), and an arrow shaft crosses right through a prose line. Mutually exclusive softmax forces the network to delete one class to predict the other!
4. **Disconnected Detection vs. Keypoint Stages:** Running `YOLOv11-Seg` and `YOLOv11-Pose` as two separate models doubles inference latency and breaks shared feature representations between arrow masks and arrow `(tail, head)` keypoints.

## 2. `InkDet-FPN-14M`: Stride-4 Multi-Task Architecture Design

`InkDet-FPN-14M` solves all four issues in a single unified **~14M-parameter** from-scratch PyTorch architecture:

### 2.1 Backbone & `P2`–`P5` Feature Pyramid Budget
- **Lightweight ConvNeXt-Tiny / Residual Stem (From Scratch):**
  - Instead of an aggressive $4 \times 4$ stride-4 patchify stem (which blurs 1–2 px strokes), use two sequential $3 \times 3$ stride-2 convolutions with GroupNorm/BatchNorm and SiLU/GELU to preserve crisp edge gradients down to `C2` (stride 4).
  - Four hierarchical stages (`C2` stride 4, `C3` stride 8, `C4` stride 16, `C5` stride 32) totaling **~10.5M parameters**.
- **Top-Down `P2`–`P5` Feature Pyramid + Multi-Scale Fusion (~2.0M parameters):**
  - Standard lateral $1 \times 1$ projections + top-down $2\times$ upsampling unify channel width to $C = 128$ across `P2`–`P5`.
  - **Why Both `P2` and `P5` Are Essential:** `P2` (stride 4) gives **4× higher spatial resolution** than `P3` to pinpoint $10\text{ px}$ carets and arrowhead tips, while top-down semantic pathways from `P5` (stride 32, full-page receptive field) tell `P2` whether a small `^` sits inside prose (`CARET_INSERTION`) or inside an equation (`exponent`).
  - Fuse upsampled `P5`, `P4`, `P3` into `P2` (Panoptic-FPN style) to produce one unified high-resolution **stride-4 feature map** $F_{\text{shared}} \in \mathbb{R}^{128 \times H/4 \times W/4}$ feeding all three task heads (~1.5M parameters combined).

## 3. Head 1: Multi-Label Overlapping Dual-Stream Segmentation Head

Head 1 predicts **$K = 12$ independent binary probability maps** (via per-channel **sigmoid**, never softmax!) at stride 4 (upsampled $4\times$ during training):
- **Stream A (6 Content Channels):** `prose_line`, `math_display`, `math_inline`, `margin_note`, `table`, `stem_diagram`.
- **Stream B (6 Meta-Ink Channels):** `arrow_stroke`, `slash_stroke`, `caret`, `curly_brace`, `enclosure_box`, `ref_symbol`.

### Composite Loss for Extreme Foreground Sparsity
Because `arrow_stroke` or `caret` pixels occupy $< 0.2\%$ of a page, standard BCE collapses to predicting all zeros. Supervise each channel $c$ with a composite **Focal + Dice + Topological `clDice` Loss**:

$$\mathcal{L}_{\text{seg}} = \sum_{c=1}^{K} \left( \lambda_{\text{foc}} \mathcal{L}_{\text{Focal}}^{(c)} + \lambda_{\text{dice}} \mathcal{L}_{\text{Dice}}^{(c)} \right) + \lambda_{\text{cl}} \sum_{c \in \{\text{arrow, slash, brace}\}} \mathcal{L}_{\text{clDice}}^{(c)}$$

Adding soft-skeleton `clDice` strictly on the thin linear meta-ink channels (`arrow_stroke`, `slash_stroke`, `curly_brace`) directly penalizes 1-pixel topological breaks before Zhang-Suen thinning ever runs!

## 4. Head 2: CenterNet Anchor-Free Content Box Head & Penalty-Reduced Focal Loss

For Stream A content blocks (prose lines, equations, margin notes, sketches) and compact meta-ink symbols (carets, boxes, reference symbols), Head 2 adopts **CenterNet** (Zhou et al., 2019) directly on $F_{\text{shared}}$ (stride $R = 4$):

### 4.1 Gaussian Peak Rendering
For each ground-truth object box of class $c$ with center $p = (c_x, c_y)$ mapped to stride-4 grid coordinates $\tilde{p} = \lfloor p / R \rfloor$, splat a 2D Gaussian peak onto ground-truth heatmap $Y \in [0, 1]^{H/4 \times W/4 \times C_{\text{box}}}$:

$$Y_{xyc} = \exp\!\left( -\frac{(x - \tilde{p}_x)^2 + (y - \tilde{p}_y)^2}{2\sigma_p^2} \right)$$

where $\sigma_p$ is an object-size-adaptive standard deviation.

### 4.2 Penalty-Reduced Pixel-Wise Focal Loss
Unlike hard binary classification (which harshly penalizes predicting a center 1 pixel away from $\tilde{p}$), CenterNet weights negative locations near the center by $(1 - Y_{xyc})^\beta$:

$$\mathcal{L}_{\text{hm}} = -\frac{1}{N} \sum_{x, y, c} \begin{cases} (1 - \hat{Y}_{xyc})^\alpha \log(\hat{Y}_{xyc}) & \text{if } Y_{xyc} = 1 \\ (1 - Y_{xyc})^\beta (\hat{Y}_{xyc})^\alpha \log(1 - \hat{Y}_{xyc}) & \text{otherwise} \end{cases}$$

with standard $\alpha = 2, \beta = 4$. Two sibling $3\times 3$ conv branches regress:
- **Sub-Pixel Quantization Offset $\hat{O} \in \mathbb{R}^{H/4 \times W/4 \times 2}$:** Recovering $\frac{p}{R} - \tilde{p}$ via L1 loss at center peaks.
- **Box Dimensions $\hat{S} \in \mathbb{R}^{H/4 \times W/4 \times 2}$:** Regressing $(w, h)$ via L1 + GIoU loss—with **zero hand-tuned anchor aspect ratios**, handling $20:1$ prose lines and $1:15$ curly braces seamlessly!

## 5. Head 3: Directional Arrow Keypoint Head & Adaptive Wing Loss

`CurvatureTracer` (Part 3) depends critically on sub-pixel accuracy of the two directional arrow keypoints: $K_{\text{tail}} = (x_t, y_t)$ and $K_{\text{head}} = (x_h, y_h)$.

### 5.1 Why Standard MSE/L2 Heatmap Loss Fails on Arrowhead Tips
In standard pose estimation, keypoint heatmaps are trained with pixel-wise MSE: $\mathcal{L}_{\text{MSE}} = (y - \hat{y})^2$. On a sparse $256 \times 360$ heatmap where $>99.5\%$ of pixels are background ($y = 0$), MSE suffers from two fatal pathologies:
1. As predicted error $|y - \hat{y}| \rightarrow 0$ near the true peak ($y = 1$), the quadratic gradient $2(y - \hat{y})$ vanishes too early—leaving blurry, flattened peaks that drift by 3–6 pixels (enough to miss a $20\times 20\text{ px}$ variable in Cone LCA!).
2. MSE treats background pixels ($y = 0$) and peak foreground pixels ($y = 1$) with identical quadratic curvature.

### 5.2 Adaptive Wing Loss Mathematics (Wang et al., ICCV 2019)
**Adaptive Wing Loss** solves both pathologies by making the loss exponent $\alpha - y$ **adapt dynamically to the ground-truth heatmap intensity $y \in [0, 1]$**:

$$\text{AWing}(y, \hat{y}) = \begin{cases} \omega \ln\!\left(1 + \left|\frac{y - \hat{y}}{\epsilon}\right|^{\alpha - y}\right) & \text{if } |y - \hat{y}| < \theta \\ A |y - \hat{y}| - C & \text{otherwise} \end{cases}$$

Where $A = \omega \frac{1}{1 + (\theta/\epsilon)^{\alpha - y}} (\alpha - y) \frac{(\theta/\epsilon)^{\alpha - y - 1}}{\epsilon}$ and $C = \theta A - \omega \ln(1 + (\theta/\epsilon)^{\alpha - y})$ guarantee $C^1$ continuity at threshold $\theta$ (typical hyperparameters: $\omega = 14, \theta = 0.5, \epsilon = 1, \alpha = 2.1$).

**Geometric Intuition:**
- **At Background Pixels ($y = 0$):** Exponent $\alpha - y = 2.1 > 2$, so $\text{AWing}$ behaves like smooth MSE—preventing gradient explosion from millions of zero background pixels.
- **At Arrowhead Peaks ($y = 1$):** Exponent $\alpha - y = 1.1 \approx 1$, so $\text{AWing}$ keeps a **strong, non-vanishing gradient all the way to sub-pixel convergence** right on the exact tip of $K_{\text{head}}$ and $K_{\text{tail}}$!

## 6. Associative Embedding: Pull/Push Grouping for Crossing Arrows

When 4 arrows cross on a dense Physics derivation page, Head 3 detects 4 tail peaks $\{K_{\text{tail}}^{(1)}, \dots, K_{\text{tail}}^{(4)}\}$ and 4 head peaks $\{K_{\text{head}}^{(1)}, \dots, K_{\text{head}}^{(4)}\}$. How does `InkDet-FPN-14M` tell `CurvatureTracer` which tail belongs to which head?

Following **Associative Embedding** (Newell, Huang & Deng, NeurIPS 2017), add a lightweight 2-channel **Embedding Tag Map** $h \in \mathbb{R}^{H/4 \times W/4 \times d_{\text{tag}}}$ ($d_{\text{tag}} = 1$ or $2$) to Head 3. For each ground-truth arrow $k \in \{1, \dots, N\}$ with tail coordinate $p_{k,\text{tail}}$ and head coordinate $p_{k,\text{head}}$, read its predicted tags $h_{k,\text{tail}}, h_{k,\text{head}}$ and define its mean arrow tag $\bar{h}_k = \frac{1}{2}(h_{k,\text{tail}} + h_{k,\text{head}})$.

Train the tag field with two competing forces:
1. **Pull Loss (Intra-Arrow Cohesion):** Pulls each arrow's tail and head tags together toward their shared mean $\bar{h}_k$:
   $$\mathcal{L}_{\text{pull}} = \frac{1}{N} \sum_{k=1}^{N} \left( \|h_{k,\text{tail}} - \bar{h}_k\|_2^2 + \|h_{k,\text{head}} - \bar{h}_k\|_2^2 \right)$$
2. **Push Loss (Inter-Arrow Separation):** Pushes the mean tags of *different* arrows $k \neq k'$ apart using a Gaussian repulsion kernel:
   $$\mathcal{L}_{\text{push}} = \frac{1}{N(N-1)} \sum_{k=1}^{N} \sum_{k' \neq k} \exp\!\left( -\frac{\|\bar{h}_k - \bar{h}_{k'}\|_2^2}{2\sigma_{\text{tag}}^2} \right)$$

### Synergy with `CurvatureTracer` (Part 3)
At inference, the pairwise embedding distance $D_{\text{tag}}(a, b) = \|h_{\text{tail}}^{(a)} - h_{\text{head}}^{(b)}\|_2$ feeds directly as an additive compatibility term into `CurvatureTracer`'s **Global Bipartite Assignment** cost matrix $C_{a,b}$—giving a learned visual prior that resolves even the hardest $15^\circ$ same-pen grazing intersections!

## 7. Multi-Task Loss Balancing (Homoscedastic Uncertainty Weighting)

`InkDet-FPN-14M` simultaneously optimizes **5 losses on wildly different numerical scales**: $\mathcal{L}_{\text{seg}}$ (Focal+Dice+clDice), $\mathcal{L}_{\text{hm}}$ (CenterNet Focal), $\mathcal{L}_{\text{box}}$ (Offset+Size), $\mathcal{L}_{\text{kpt}}$ (Adaptive Wing), and $\mathcal{L}_{\text{ae}}$ (Pull+Push). Hand-tuning five static weights $\lambda_1 \dots \lambda_5$ is brittle and wastes GPU days.

Adopt **Homoscedastic Uncertainty Weighting** (Kendall, Gal & Cipolla, CVPR 2018), introducing 5 learnable log-variance scalars $s_i = \log \sigma_i^2$:

$$\mathcal{L}_{\text{total}} = \sum_{i=1}^{5} \left( \frac{1}{2} e^{-s_i} \mathcal{L}_i + \frac{1}{2} s_i \right)$$

As any task's residual noise shrinks, its learned precision $e^{-s_i}$ automatically scales up while the regularization term $+\frac{1}{2} s_i$ prevents $\sigma_i \rightarrow \infty$. This guarantees balanced gradient flow across segmentation, boxes, keypoints, and associative embeddings from Epoch 1 of from-scratch training.

## 8. Dual-Factor Comparison: `InkDet-FPN-14M` vs. Open-Source `YOLOv11`

| Architectural Property | Factor 2: Open-Source `YOLOv11m-Seg` + `YOLOv11m-Pose` | Factor 1: From-Scratch `InkDet-FPN-14M` |
| :--- | :--- | :--- |
| **Total Parameters & Passes** | ~45M combined across 2 separate models / 2 forward passes | **~14M total in 1 unified forward pass** |
| **Finest Feature Stride** | Stride 8 (`P3`) — loses 10 px carets & thin barbs | **Stride 4 (`P2`)** fused with `P5` full-page context |
| **Overlapping Slash/Math Masks** | Instance mask NMS suppresses overlapping classes | **Multi-label sigmoid channels** + `clDice` connectivity |
| **Arrowhead Tip Precision** | Standard OKS/MSE keypoint loss | **Adaptive Wing Loss** (sharp sub-pixel peak gradient) |
| **Crossing-Arrow Pairing** | Relies on hollow bounding-box IoU | **Associative Embedding Pull/Push** fused with `CurvatureTracer` |
| **License & Ownership** | Ultralytics AGPL-3.0 | **100% yours (MIT/Apache-2.0 clean from scratch)** |
