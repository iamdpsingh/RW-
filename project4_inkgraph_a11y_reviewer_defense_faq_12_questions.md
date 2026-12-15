# Project 4 (`InkGraph-A11y`): Peer-Review & Prof. Volker Sorge Defense FAQ (12 Toughest Questions)

**Mode:** Pure Research Stress-Test (Zero Code)  
**Purpose:** Prepare rigorous, mathematically grounded, and experimentally falsifiable defenses against the hardest objections a top-tier conference reviewer (ICDAR / ASSETS / AAAI) or accessibility researcher (Prof. Volker Sorge's group) will raise about building `InkGraph-A11y` from scratch versus using open-source VLMs.

## Q1. "Why build a ~50M-parameter 5-stage pipeline from scratch when frontier VLMs (GPT-5, Gemini, Qwen2.5-VL) keep improving every six months?"

**The Trap:** Dismissing VLMs hand-wavily as "bad at math." Reviewers know VLMs (`Uni-MuMER`, 77.94% CROHME 16) are strong on clean single-line LaTeX.

**Rigorous Defense:**
1. **Patch-Resolution Physics:** Vision Transformers tokenize a $2000 \times 2800$ notebook photo into coarse $14\times 14$ or $28\times 28$ patches. A 2-pixel-wide curved margin arrow spanning 450 pixels across 3 crossing equations occupies $<0.08\%$ of page pixels and fractures across 30+ cluttered patches. Scaling language parameters from 7B to 70B does not fix sub-patch topological connectivity.
2. **Exact Sub-Expression AST Coordinates:** Accessibility via SRE (`aria-details="margin_note_2"` bound to `<mrow id="eq_4_term_1">`) requires **exact pixel-to-MathML-node grounding**, not prose guesses. `InkHMER-12M` + `CurvatureTracer` + Cone LCA provide deterministic geometric bindings that autoregressive text-only VLM decoders cannot guarantee.
3. **Offline Privacy, Latency & Cost for Blind Students:** A ~50M specialist system runs locally on a student laptop or institutional CPU/edge GPU in <1.5 seconds/page with zero per-page cloud API cost and zero leakage of private classroom/exam notes.
4. **Scientific Falsifiability:** We explicitly benchmark our ~50M scratch pipeline head-to-head against 7B+ open-source VLMs (Baselines B1 & B2) on writer-disjoint `RealSTEM-Notes-500` to prove the claim empirically.

## Q2. "Doesn't a 5-stage modular pipeline suffer from catastrophic cascading error propagation compared to an end-to-end model?"

**The Trap:** Claiming each stage is "99% accurate." Reviewers immediately multiply $0.95^5 = 0.77$.

**Rigorous Defense:**
1. **Entropy Reduction vs. Error Accumulation:** Stage 1 (`DewarpNet-8M` + `RuledLineEraser`) is not a lossy bottleneck—it *reduces* geometric and photometric entropy for every downstream stage (flattening curved arrows and eliminating false grid edges).
2. **Built-In Cross-Stage Redundancy (Graceful Recovery):**
   - If `CurvatureTracer` fails on a broken arrow, `NoteGAT-4M` still has **8-sector D-LoS spatial edges** plus lexical symbol overlap to recover proximity-linked margin notes.
   - If `InkDet-FPN-14M` misses a crossing pair visually, `CurvatureTracer`'s **Euler's Elastica** path energy still pairs tails and heads; conversely, if two same-pen arrows cross at $15^\circ$, `InkDet-FPN`'s **Associative Embedding** tag distance resolves the tie inside Hungarian global assignment.
3. **Controlled Sensitivity Ablations:** Ablations A1–A3 isolate exact per-stage error contributions rather than hiding them inside an opaque black box.

## Q3. "Your `InkHMER-12M` trains heavily on `MathWriting` (online touch ink) and synthetic `\cancel` overlays—won't it collapse on real smartphone ballpoint photos?"

**The Trap:** Relying on clean 2 px black-on-white InkML rasterization.

**Rigorous Defense:**
1. **Physical Online-to-Offline Rasterization:** We explicitly model velocity-dependent stroke thinning, corner ink pooling, graphite paper-tooth noise, reverse-side paper bleed-through, Stage-1 residual grid artifacts, and scale augmentation $s \in [0.7, 1.4]$ (proven in `CoMER`).
2. **Real-World Calibration & Writer-Disjoint Testing:** We combine `MathWriting` with offline `CROHME` / `HME100K` and evaluate strictly on **400 unseen real smartphone pages from 16+ unseen writers** in `RealSTEM-Notes-500`—measuring ExpRate and AST anchor accuracy directly on real ink, never claiming synthetic test scores as real-world performance.

## Q4. "In `CurvatureTracer`, what happens if a student draws a deliberate $90^\circ$ L-shaped arrow right next to a crossing, or lifts the pen leaving a 10 px gap in the shaft?"

**Rigorous Defense:**
1. **Deliberate $90^\circ$ Elbows:** Solved by **Global Page-Level Bipartite Assignment (Hungarian Algorithm)** over all $N$ detected `(tail, head)` pairs in a connected component (Part 3). Even if Arrow 1 has a sharp $90^\circ$ corner, swapping its head with crossing Arrow 2 forces Arrow 2 into a physically impossible hairpin U-turn, keeping the true assignment globally minimum-cost—reinforced by `InkDet-FPN`'s Associative Embedding tag distance $D_{\text{tag}}(a, b)$.
2. **Mid-Shaft Pen Lifts (5–15 px Gaps):** Handled by two mechanisms: (a) Stage 1's structure-tensor directional bridging closes collinear micro-gaps ($\le 8\text{ px}$), and (b) in `CurvatureTracer`, any remaining degree-1 dead-end inside an arrow mask that is *not* near $K_{\text{tail}}$ or $K_{\text{head}}$ can add a penalized virtual collinear jump edge in $\mathcal{L}(G)$ to another aligned dead-end within $2.5\,\bar{w}_{\text{stroke}}$.

## Q5. "How do you guarantee `RuledLineEraser`'s 2D FFT notch filter won't erase or blur horizontal `\frac` bars, `=` signs, or minus signs?"

**Rigorous Defense:**
1. **Spectral Separation (Periodic vs. Aperiodic):** Naive $u=0$ axis-zeroing *does* destroy fraction bars. Instead, we apply a **discrete harmonic comb Gaussian notch** $H_{\text{comb}}(u, v)$ strictly at the notebook's exact periodic harmonics $(0, \pm k H / \Delta y)$—leaving the continuous aperiodic spectrum of finite-length `\frac` and `=` bars intact.
2. **CIELAB High-Contrast Chrominance Gate:** Spatial blending $I_{\text{clean}} = M_{\text{rule}} I_{\text{fft}} + (1 - M_{\text{rule}}) I_{\text{gray}}$ restricts FFT attenuation *only* to low-contrast pixels matching the notebook's ruled-line chroma/lightness signature inside periodic row bands. High-contrast dark pen fraction bars have $M_{\text{rule}} \approx 0$ and pass through **100% untouched**.

## Q6. "Why design and train `InkDet-FPN-14M` from scratch instead of simply fine-tuning `YOLOv11m-Seg` + `YOLOv11m-Pose`?"

**Rigorous Defense:**
1. **Stride-4 (`P2`) vs. Stride-8 (`P3`):** `YOLOv11` starts detection at stride 8, collapsing $10\text{ px}$ carets (`^`) and thin arrowhead barbs into a single coarse cell. `InkDet-FPN-14M` fuses `P2`–`P5` at **stride 4** while keeping global `P5` page context.
2. **Overlapping Multi-Label Masks:** `slash_stroke` physically overlaps `math_display`. Our 12-channel sigmoid segmentation + soft-skeleton `clDice` preserves overlapping thin strokes without instance-NMS suppression.
3. **Sub-Pixel Keypoints & Single Pass:** Adaptive Wing Loss maintains sharp gradients at arrowhead peaks (avoiding MSE peak drift), Associative Embedding pairs crossing tails/heads without hollow-box IoU contamination, and everything runs in **one 14M pass** (vs. ~45M across two AGPL-3.0 YOLO models).

## Q7. "Isn't `NoteGAT`'s algebraic cancellation check brittle if `InkHMER` misreads one cancelled variable (e.g., reading `m` on the LHS as `n`)?"

**Rigorous Defense:**
Algebraic symmetry is **not** a hard brittle `if LHS_token == RHS_token` rule—it is one continuous input feature alongside visual diagonal-slash geometry (angle $30^\circ\text{–}70^\circ$, single/double pass vs. dense horizontal scribble), AST node type (`math` vs. `prose`), and **soft character/embedding similarity** inside `NoteGAT-4M`. If a clean single diagonal slash crosses a math variable on both sides of `=` even with a noisy OCR character, `NoteGAT` still weights the strong visual + structural symmetry evidence; Ablation A2 quantifies the exact gain of symbolic features vs. vision-only classification.

## Q8. "What if a hand-drawn arrow points vaguely between two symbols (e.g., between `u` and `t` in $ut$) and even two human annotators disagree on the exact MathML node?"

**Rigorous Defense:**
1. **Scale-Normalized Cone LCA with Sibling-Tie Promotion (Part 3):** Whenever the top two leaf candidates inside the dynamic search cone ($\delta_{\max} = \gamma h_{\text{eq}}$) have nearly tied affinity scores ($|\text{Score}(n_1) - \text{Score}(n_2)| < \tau_{\text{tie}}$) and share a multiplicative or fractional parent `<mrow>`, the binder deterministically promotes the anchor to $\text{LCA}(n_1, n_2)$ (`<mrow>u t</mrow>`), avoiding false over-specific binding to `u` alone.
2. **Rigorous Benchmark Adjudication:** In `RealSTEM-Notes-500`, our annotation protocol codifies this exact LCA rule and verifies **Cohen's $\kappa \ge 0.85$** and **$\ge 95\%$ AST node agreement** across a 50-page double-annotated overlap.

## Q9. "(Prof. Volker Sorge Lens) Adding `aria-details`, `<menclose>`, `<del>`, and `DIAGcess` can overwhelm a blind student with verbal clutter. How do you prove your output is genuinely usable?"

**Rigorous Defense:**
Accessibility fails when every visual mark is read loudly inline. `InkGraph-A11y` enforces **Progressive Disclosure**:
- **Clean Study Mode (Default):** Caret insertions are spliced smoothly; editorial deletions (`<del>`) are silent; margin notes are *not* dumped inline—SRE gives a brief non-intrusive cue (*"has annotation"*) and the student pulls the note on demand via `Alt+A` and snaps straight back to that exact MathML sub-term via `Alt+Backspace`.
- **Audit Mode (`Alt+M`):** Optional toggle exposing `<ins>`/`<del>` edits when reviewing a teacher's corrections.
- **Empirical Human Validation:** Our within-subjects crossover study with screen-reader users measures **NASA-TLX cognitive load**, **5-question relational comprehension**, **task time**, and **keystroke efficiency** directly against linear OCR/VLM output.

## Q10. "(Prof. Volker Sorge Lens) `MathWriting`'s normalizer turns `\sin` into `sin` and `\binom{n}{r}` into a 2-row matrix. Doesn't that silently break W3C MathML 4 `intent` and SRE?"

**Rigorous Defense:**
Yes—which is why Part 2 explicitly audits and **overrides** `MathWriting`'s normalizer for Project 4! Our custom canonicalizer:
1. Restores `\sin`/`\cos`/`\log` function macros and injects invisible `&#x2061;` (*ApplyFunction*) and `&#x2062;` (*InvisibleTimes*) operators before MathML generation.
2. Preserves `\binom{n}{r}` and Indian combinatorics `${}^n C_r$` with `intent="binomial-coefficient($n, $r)"` rather than collapsing them into matrices.
3. Preserves `\vec`, `\hat`, and `\mathcal` for Physics/Linear Algebra and deterministically validates every `intent`/`arg` reference so AT never silently drops malformed attributes.

## Q11. "Your `Stroke-GNN-2M` targets Free-Body Diagrams, circuits, and 2D coordinate plots. What happens on an organic chemistry mechanism or a 3D geometry sketch?"

**Rigorous Defense:**
`SketchDeRenderer` is architected for **graceful domain-agnostic degradation**:
- Stages A–C (label separation, RDP corner splitting, and RANSAC/BIC parametric line/arc/circle/Bézier fitting) are **100% domain-agnostic**—they still produce a clean, non-soup parametric SVG with bound labels for any sketch.
- For unseen diagram families outside the 3 trained archetypes, the compiler falls back cleanly to a generic Level 0/1 spatial-quadrant `DIAGcess` tree + BANA tactile SVG, while the modular primitive-graph design lets new domains (e.g., organic chemistry hexagonal rings + curved electron-pushing arrows) be added simply by expanding `Stroke-GNN-2M`'s synthetic sketch templates.

## Q12. "Can a single researcher or small student team actually train ~50M parameters across 5 models from scratch without a massive GPU cluster?"

**Rigorous Defense:**
Yes—because **50M total parameters across 5 decoupled specialist modules** is fundamentally different from training one 50M or 7B monolithic foundation model:
- Each module is tiny (`DewarpNet` 8M, `InkDet-FPN` 14M, `InkHMER` 12M, `InkHTR` 10M, `NoteGAT` 4M, `Stroke-GNN` 2M) and trains **independently** on focused crops or compact graphs in mixed precision (`bf16`/`fp16`).
- Total wall-clock training across all modules is **~4–6 GPU days on a single 24 GB RTX 3090/4090/L4** (or ~1.5–2 days on one A100)—and every module can be debugged and validated on a 10% subset in under 2 hours before scaling up.
