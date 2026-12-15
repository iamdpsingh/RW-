# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 5 (CIELAB Shadow Normalization, 2D FFT Ruled-Line Filtering, Morphological Bridging & `UVDoc` Notebook Dewarping)

**Mode:** Pure Research & Mathematical Theory (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**From-Scratch `DewarpNet-8M` + Signal-Processing `RuledLineEraser`**) vs. Factor 2 (**Open-Source `UVDoc` Printed-Doc Weights & Raw-Image VLM Pipelines**)  
**Scope:** Deep mathematical analysis of Stage 1 image restoration—why dewarping must precede frequency-domain filtering, how CIELAB decouples illumination from ink chrominance, how periodic comb 2D FFT + chroma gating erases ruled/grid lines without damaging `\frac` bars, and how directional bridging preserves 1–2 px arrow connectivity.

## 1. Why Stage 1 Image Physics Determines Everything Downstream

In Project 4, a single 2-pixel break in a curved margin arrow or a missing fraction bar inside $\frac{1}{2}at^2$ causes cascading failures in `CurvatureTracer` (disconnected skeleton) and `InkHMER` (misread expression). Real smartphone photos of student notebooks introduce four coupled physical degradations:

1. **Non-Rigid 3D Paper Curl (Especially Spiral Bindings):** Pages curve sharply toward the spiral spine, bending straight ruled lines into parabolas and distorting aspect ratios of equations near the gutter.
2. **Low-Frequency Illumination Gradients:** Desk lamps, hand shadows, and smartphone flash create 40–100 luminance-level drops across a single page, breaking global thresholding (Otsu).
3. **Periodic Ruled & Grid Backgrounds:** College notebooks use cyan, blue-grey, or faint grey horizontal rules (and engineering quad grids) whose stroke width (1–2 px) is nearly identical to a ballpoint pen arrow shaft.
4. **Ink-Over-Rule Intersections:** Every vertical or shallow-angle arrow crosses 5 to 20 ruled lines. Removing the ruled line naively punches 2–4 px holes directly through the arrow skeleton.

**Fundamental Ordering Theorem of Stage 1:**  
*3D Geometric Dewarping MUST run **before** 2D FFT Ruled-Line Filtering.*  
When a notebook page is curved, horizontal ruled lines are bent across multiple angles $\theta(x, y)$, smearing their Fourier spectrum across broad curved arcs in $(u, v)$ space. Once `DewarpNet-8M` flattens the page, every ruled line becomes strictly horizontal ($\theta \approx 0^\circ$) with uniform spacing $\Delta y$, collapsing its spectral energy into **razor-sharp discrete impulse spikes** along $u = 0$ that can be notched cleanly without touching diagonal handwriting.

## 2. `UVDoc` Coupled-Grid 3D Dewarping Theory for Spiral Notebooks

### 2.1 Why Coupled Coarse Grids Beat Dense Pixel Flow (`DewarpNet-8M`)
Predicting a dense $2000 \times 2800 \times 2$ displacement field directly requires heavy encoder-decoder networks (40M+ params) and suffers from high-frequency pixel jitter that warps thin handwritten strokes. Following **UVDoc** (Verhoeven et al., SIGGRAPH Asia 2023, [arXiv:2302.02887](https://arxiv.org/html/2302.02887v2)):
- Take a downsampled warped RGB image $I_w \in \mathbb{R}^{488 \times 712 \times 3}$.
- Pass it through a lightweight convolutional stem, **3 dilated residual blocks**, and a **spatial pyramid of stacked dilated convolutions** (~8M parameters total).
- Output **two parallel coarse `45 × 31` grids**:
  1. $\hat{G} \in \mathbb{R}^{45 \times 31 \times 2}$: The **2D backward unwarping grid** mapping each unwarped grid point to its source $(x, y)$ coordinate in $I_w$.
  2. $\hat{W} \in \mathbb{R}^{45 \times 31 \times 3}$: The **3D paper surface mesh** $(X, Y, Z)$ acting as a physical geometric regularizer.

During training from scratch, optimize the coupled loss:

$$\mathcal{L}_{\text{dewarp}} = \alpha \|G - \hat{G}\|_1 + \beta \|W - \hat{W}\|_1 + \gamma \|I_{\text{gt}} - \text{BilinearSample}(I_w, \text{Upsample}(\hat{G}))\|_1$$

At inference, bilinearly upsample $\hat{G}$ to the original high-resolution smartphone photo ($2000 \times 2800+$) and apply `grid_sample` once—preserving crisp 1–2 px pen stroke edges with zero neural blur.

### 2.2 Specializing `DewarpNet-8M` for Spiral-Bound Notebooks (From-Scratch Advantage)
Open-source `UVDoc` checkpoints are trained on flat-ish printed books, magazines, and invoices. Because `UVDoc` releases its physical $u,v$-parameterizations for 1,008 real deformed paper geometries (4,032 flipped), training your own `DewarpNet-8M` from scratch lets you inject:
- **Ruled & Quad-Grid Notebook Textures:** Gives the network explicit horizontal-line straightness cues ($\sigma_y$ metric from `UVDoc`) along every notebook line.
- **Spiral-Gutter Shadows & Occlusions:** Synthetic spiral rings and steep spine curvature near the left/top margin so the model does not collapse near the binding.

## 3. CIELAB Illumination Normalization & Chroma Preservation

Before detecting or erasing ruled lines, uneven shadows must be removed **without** destroying ink color (which separates blue/black/red pen ink from faint cyan/grey notebook rules).

### 3.1 Why RGB Fails and CIELAB Works
In RGB space, a shadow darkens $R$, $G$, and $B$ together, shifting both luminance and color thresholds. Transforming to **CIELAB** $(L^*, a^*, b^*)$ decouples **achromatic lightness** $L^* \in [0, 100]$ from **chromaticity** $(a^* \text{ green–red}, \; b^* \text{ blue–yellow})$.

### 3.2 Morphological Illumination Envelope Division
1. **Background Envelope Estimation:** Apply a large-kernel grayscale morphological closing $\hat{L}_{\text{bg}} = \text{Close}(L^*, K_{\text{bg}})$ (where kernel diameter exceeds the thickest handwritten stroke or filled arrowhead, e.g., $25\text{–}35\text{ px}$ at 300 DPI). Closing erases all dark ink strokes and ruled lines while preserving the smooth paper-and-shadow surface.
2. **Reflectance Normalization (Retinex Approximation):** Recover shadow-free lightness via multiplicative division:
   $$L_{\text{norm}}(x, y) = \text{clip}\!\left( \frac{L^*(x, y)}{\hat{L}_{\text{bg}}(x, y) + \epsilon} \cdot L_{\text{target}}, \; 0, \; 255 \right)$$
3. **Result:** Uniform white paper ($L_{\text{norm}} \approx 245$) everywhere—even inside deep smartphone hand shadows—while preserving $(a^*, b^*)$ ink color untouched for downstream chrominance gating and `CurvatureTracer` color continuity.

## 4. Chroma-Gated 2D FFT Periodic Notch Filtering for Ruled & Grid Lines

### 4.1 Spectral Signature of Dewarped Notebook Paper
Let $I_{\text{gray}}(x, y)$ be the shadow-normalized grayscale image of size $H \times W$, and $F(u, v) = \mathcal{F}\{I_{\text{gray}}\}$ its centered 2D Discrete Fourier Transform.
- **Horizontal ruled lines** with uniform vertical spacing $\Delta y$ (in pixels) act as a periodic impulse train along $y$ and constant along $x$. In frequency space, their energy concentrates along the **vertical axis $u = 0$** at discrete harmonic frequencies:
  $$v_k = \pm \frac{k \cdot H}{\Delta y}, \qquad k = 1, 2, \dots, K$$
- **Graph / Quad-grid paper** adds a symmetric set of horizontal-spacing harmonics along $v = 0$ at $u_k = \pm \frac{k \cdot W}{\Delta x}$.

### 4.2 The Fatal Flaw of Naive Axis-Zeroing (Protecting `\frac` Bars & Minus Signs!)
A common naive tutorial error is zeroing out a vertical strip $|u| \le \tau_u$ across the entire Fourier spectrum. **In STEM notes, that is catastrophic:** horizontal fraction bars (`\frac`), equals signs (`=`), minus signs (`-`), and horizontal arrow shafts *also* have spectral energy near $u \approx 0$! Zeroing the whole $u=0$ axis blurs or erases fraction bars!

**How Fraction Bars Differ Spectrally from Ruled Lines:**
- **Ruled lines** are **globally periodic** across the entire page height $H$, concentrating energy strictly at sharp discrete comb peaks $(0, \pm k H / \Delta y)$ (plus tiny sidebands if minor residual tilt $\Delta\theta$ remains).
- **Fraction bars & `=` signs** are **aperiodic, finite-length pulses**, spreading their energy broadly and continuously along $v$ rather than peaking at $k / \Delta y$.

### 4.3 Comb Notch Filter + CIELAB Chrominance Gating
To erase ruled lines with **zero degradation to fraction bars**:
1. **Fundamental Period Estimation ($\Delta y$):** Project the 1D horizontal intensity profile $p(y) = \frac{1}{W}\sum_x (255 - I_{\text{gray}}(x,y))$ or inspect the 1D power spectrum $|F(0, v)|^2$ (excluding DC $v=0$) to find the sharp fundamental peak $v_1 = H / \Delta y$.
2. **Harmonic Comb Gaussian Notch Mask $H_{\text{comb}}(u, v)$:** Place narrow 2D Gaussian notches *only* at the discrete harmonics $(0, \pm k v_1)$ for $k = 1 \dots K$ (and $( \pm k u_1, 0)$ for grid paper), leaving all non-harmonic frequencies—and the DC component $(0, 0)$—100% untouched:
   $$H_{\text{comb}}(u, v) = \prod_{k=1}^{K} \left( 1 - \exp\!\left( -\frac{u^2}{2\sigma_u^2} - \frac{(v - k v_1)^2}{2\sigma_v^2} \right) \right) \left( 1 - \exp\!\left( -\frac{u^2}{2\sigma_u^2} - \frac{(v + k v_1)^2}{2\sigma_v^2} \right) \right)$$
3. **Chroma- & Contrast-Gated Spatial Blending:** Invert $I_{\text{fft}} = \mathcal{F}^{-1}\{F \cdot H_{\text{comb}}\}$ and compute the local **Rule-Likelihood Mask** $M_{\text{rule}}(x, y) \in [0, 1]$ from CIELAB/HSV properties:
   - High $M_{\text{rule}}$ where pixels match the notebook's low-contrast cyan/grey rule signature and align with detected periodic row bands $y \equiv y_0 \pmod{\Delta y}$.
   - Zero $M_{\text{rule}}$ where high-contrast pen ink sits (e.g., dark black/blue/red ink strokes).
   - Blend softly: $I_{\text{clean}} = M_{\text{rule}} \cdot I_{\text{fft}} + (1 - M_{\text{rule}}) \cdot I_{\text{gray}}$. This mathematically guarantees that no dark pen fraction bar or minus sign can ever be attenuated!

## 5. Intersection-Safe Morphological Bridging & Optional `clDice` U-Net

Even with chroma-gated comb filtering, when a thin 1.5 px blue ballpoint arrow crosses a blue-cyan ruled line at a shallow $20^\circ$ angle, 2–4 pixels at the exact intersection can share the rule's color/frequency signature and get attenuated—creating a micro-gap that breaks 8-connectivity in Zhang-Suen thinning.

### 5.1 Classical Directional Bridging Theory (Zero Neural Params)
1. **Structure-Tensor Orientation Field:** Compute the 2D gradient structure tensor $J_\rho$ on the cleaned binary ink mask $B_{\text{ink}}$ to estimate the dominant local stroke tangent $\hat{t}(p)$ at every foreground pixel.
2. **Endpoint Detection Inside Rule Bands:** Identify degree-1 skeleton/boundary endpoints $(p_a, p_b)$ that sit on opposite sides of an erased ruled-line band $M_{\text{rule}}$ within gap distance $\|p_a - p_b\|_2 \le d_{\max}$ (typically $d_{\max} \approx 2.5 \, w_{\text{rule}} \le 8\text{ px}$).
3. **Collinear Compatibility Check:** Bridge $p_a$ and $p_b$ with a stroke of width $\min(w_a, w_b)$ if and only if:
   - Both tangents align with the connecting chord $\hat{d}_{ab} = \frac{p_b - p_a}{\|p_b - p_a\|_2}$:
     $$\left(\hat{t}_a \cdot \hat{d}_{ab} > \cos 25^\circ\right) \quad \text{and} \quad \left(\hat{t}_b \cdot \hat{d}_{ab} > \cos 25^\circ\right)$$
   - No unrelated perpendicular stroke blocks the chord.

### 5.2 Optional From-Scratch 1.5M U-Net Inpainter with Topological `clDice` Loss
For extreme cases (faint pencil over dark printed quad-grid paper), you can train a tiny 4-level U-Net (~1.5M params) from scratch on synthetic `ink + grid` pairs. Standard pixel-wise BCE/L1 loss treats a 2-pixel gap in a 500-pixel arrow as negligible (0.4% pixel error). Instead, supervise with **Centerline Dice (`clDice`)** (Shit et al., CVPR 2021):

$$\mathcal{L}_{\text{clDice}} = 1 - \frac{2 \cdot \text{Tprec}(S_{\text{pred}}, V_{\text{gt}}) \cdot \text{Tsens}(S_{\text{gt}}, V_{\text{pred}})}{\text{Tprec} + \text{Tsens}}$$

where $S_{\text{pred}}, S_{\text{gt}}$ are soft-skeletonized masks. Because `clDice` directly penalizes broken 1-pixel topological connectivity, even a 1.5M-parameter U-Net learns to bridge intersections cleanly while ignoring background grids.

## 6. Dual-Factor Comparison: Stage 1 Restoration

| Degradation Challenge | Factor 2: Generic Open-Source (`UVDoc` printed weights + no line eraser) | Factor 1: From-Scratch `DewarpNet-8M` + `RuledLineEraser` (CIELAB + Comb FFT + Bridging) |
| :--- | :--- | :--- |
| **Spiral-bound notebook gutter curl** | Trained on flat printed books; residual curl bends arrows near spine. | Trained on `UVDoc` 3D geometries re-textured with ruled/grid notebooks & spine curl. |
| **Desk-lamp shadows** | Affects binary thresholding and attention contrast downstream. | Decoupled via CIELAB morphological illumination division, preserving ink hue. |
| **Horizontal ruled / quad grids** | Left intact—triggers false horizontal strokes in YOLO/skeletonization. | Erased cleanly via periodic harmonic comb notch + chrominance gate. |
| **Fraction bars (`\frac`) & `=` signs** | Unharmed if no filter, or blurred by naive $u=0$ axis-zeroing. | **100% preserved** (aperiodic spectrum + high-contrast chroma gate). |
| **Arrow crossings over ruled lines** | Not applicable / fractures under naive thresholding. | Preserved via structure-tensor directional bridging (or `clDice` 1.5M U-Net). |

## 7. Next Pure-Research Direction (Final Pass: Part 6)

With **Stage 1 (Part 5)**, **HMER & AST Boxes (Part 2)**, **Skeleton Tracing (Part 3)**, and **`NoteGAT` + Accessibility Compilers (Part 4)** all theoretically complete, only one pure-research pillar remains:
- **Part 6 — `STEM-NoteGraph-50K` Sim-to-Real Data Theory:** Analyzing physical ink-bleed and paper-grain synthesis, procedural Bézier meta-ink distributions (curvature, crossing density, near-miss gap statistics), balanced sampling across all 9 pedagogical relations, and the `RealSTEM-Notes-500` human annotation protocol.
