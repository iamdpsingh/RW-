# Project 4 (`InkGraph-A11y`): Deep Research Compendium — Part 9 (`InkHTR-10M` Prose & Margin Handwriting Recognition Theory)

**Mode:** Pure Research & Mathematical Theory (Zero Code)  
**Dual-Factor Lens:** Factor 1 (**From-Scratch `InkHTR-10M` Hybrid CTC-Attention Model**) vs. Factor 2 (**Open-Source `TrOCR` (334M) & `Surya` Baselines + Offline Teacher Distillation**)  
**Scope:** Deep theoretical analysis of why STEM margin notes break standard HTR, architectural trade-offs between CRNN+CTC and Mini-ViT+Seq2Seq, mathematical causes and cures of CTC blank-collapse, `IAM` + `GNHK` + STEM synthetic vocabulary design, and sequence/logit distillation from `TrOCR` into a 10M from-scratch student.

## 1. Why STEM Margin Notes Are Harder Than Standard HTR (`IAM` / `RIMES`)

Standard offline Handwriting Text Recognition (HTR) benchmarks (`IAM`, `RIMES`) assume clean, horizontally ruled, dictionary-English paragraphs scanned on flatbeds. Classroom STEM margin annotations violate four assumptions simultaneously:

1. **Extreme Cramping & Slant ($5^\circ\text{–}25^\circ$):** Margin notes are squeezed into narrow 2–4 cm page edges, often tilting upward or wrapping awkwardly into 2–3 short stacked lines.
2. **Dense STEM Abbreviations & Inline Symbols:** Notes like *"vanishes since u=0"*, *"by IBP => const"*, *"neglect O(h^2)"*, or *"$\because \Delta G < 0$"* mix English words with mathematical variables, Greek letters, and logic arrows (`=>`, `->`, `!=`).
3. **Out-of-Vocabulary (OOV) Domain Terms:** Scientific terms (*eigenvalue*, *stoichiometry*, *enthalpy*, *Lagrangian*, *isothermal*) rarely appear in general English handwriting corpora like `IAM`.
4. **Verbatim Preservation on `EDITORIAL_DELETION`:** When a student crosses out a misspelled word (*"accelerashun"*), heavy LLM/Seq2Seq language priors silently "autocorrect" it to *"acceleration"*, destroying the true edit record needed for Audit Mode (`Alt+M`).

## 2. Architectural Showdown: CRNN + CTC vs. Mini-ViT + Seq2Seq vs. Hybrid CTC-Attention

When building `InkHTR-10M` from random initialization on a single GPU, choosing the right encoder-decoder inductive bias is decisive:

| Architectural Dimension | Option A: `CRNN + CTC` (~6M–8M params) | Option B: `Mini-ViT + Seq2Seq Decoder` (~10M–12M params) | Recommended: **Hybrid ConvStem + BiGRU/Transformer + Joint CTC-Attention (`InkHTR-10M`)** |
| :--- | :--- | :--- | :--- |
| **Alignment Mechanism** | Strict monotonic left-to-right dynamic programming (CTC). | Soft learned cross-attention over 2D visual patches. | **Joint CTC + Attention** ($\mathcal{L} = \lambda \mathcal{L}_{\text{CTC}} + (1-\lambda)\mathcal{L}_{\text{CE}}$). |
| **Arbitrary Strip Aspect Ratios** | Native (handles `64×120` to `64×1200` with zero aspect distortion). | Fixed square/grid ViT patches distort very wide lines unless windowed. | Native asymmetric-stride CNN encoder handles any strip width seamlessly. |
| **Hallucination & Repetition Risk** | **Zero** (cannot loop or invent unseen dictionary words). | Prone to attention drift and hallucinating English words over `u=0`. | CTC regularizes attention monotonicity, suppressing hallucination & loops. |
| **Contextual Spelling & STEM Symbols** | Weak (CTC assumes conditional independence across frames). | Strong autoregressive language modeling over characters/subwords. | Strong contextual decoding on noisy cursive while preserving literal `u=0` tokens. |
| **Data Efficiency (From Scratch)** | **Very High** (converges reliably on 30K–100K lines). | Low (pure ViT lacks translation equivariance without millions of samples). | **High** (convolutional inductive bias + CTC fast convergence). |
| **Inference Speed** | ~2–4 ms / line (CPU/GPU). | ~15–30 ms / line (autoregressive). | ~4 ms (CTC fast path) or ~10 ms (hybrid rescoring on low-confidence lines). |

### Mathematical Formulation of Hybrid CTC-Attention Decoding
Following the joint CTC-Attention paradigm (Watanabe et al.), a shared asymmetric-stride CNN encoder produces a horizontal visual sequence $H = [h_1, \dots, h_{T'}] \in \mathbb{R}^{T' \times d}$, which feeds two parallel heads during training:
1. **CTC Head:** Projects $H$ directly to frame-wise character probabilities $P_{\text{CTC}}(Y \mid H)$ via the forward-backward algorithm over all valid monotonic blank-padded alignments $\pi \in \mathcal{B}^{-1}(Y)$.
2. **Lightweight 3-Layer Transformer Decoder:** Autoregressively predicts $P_{\text{att}}(y_t \mid y_{<t}, H)$.

Joint training objective:

$$\mathcal{L}_{\text{InkHTR}} = \lambda \, \mathcal{L}_{\text{CTC}}(Y, H) + (1 - \lambda) \, \mathcal{L}_{\text{CE}}(Y, H), \qquad \lambda \in [0.3, 0.5]$$

At inference, run fast CTC greedy/prefix beam search; whenever CTC frame entropy exceeds threshold $\tau_H$ (messy cursive or cramped margin note), rescore top-$K$ candidates using the fused log-probability $\alpha \log P_{\text{CTC}} + (1 - \alpha) \log P_{\text{att}}$.

## 3. CTC Blank-Collapse Failure Modes & Mathematical Stabilization

Anyone training a CRNN or Hybrid CTC model **from scratch** encounters the notorious **CTC Blank-Collapse** failure mode: during Epochs 1–5, loss plateaus at $\approx 3.0\text{–}4.0$ and the model predicts 100% `<blank>` tokens on every image.

### 3.1 Exact Mathematical Causes of Blank-Collapse
1. **Sequence-Length Feasibility Violation ($T' < L + R_{\text{rep}}$):** CTC requires at least one blank token between any two identical consecutive characters (e.g., `ll` in `velocity` needs `l - <blank> - l`). If a dense margin line has $L = 45$ characters with 5 repeated pairs, the visual encoder *must* output $T' \ge 50$ horizontal time steps—otherwise valid alignment probability is **identically zero** ($\mathcal{L}_{\text{CTC}} = +\infty$), injecting `NaN` or destructive gradients.
2. **Blank Prior Dominance:** On thin handwriting with wide whitespace margins, $>80\%$ of horizontal frames contain empty background. Early random weights find a trivial local minimum by pushing the `<blank>` logit high everywhere.
3. **Deep Recurrent / Unnormalized Gradient Drift:** Without normalization before the CTC linear projection, frame logits saturate early, collapsing softmax entropy before meaningful alignments emerge.

### 3.2 Four Mathematically Grounded Cures
1. **Asymmetric Downsampling Strides (Height $32\times$, Width $4\times$):** Standard ResNet downsamples both $H$ and $W$ by $32\times$, destroying horizontal resolution on narrow handwriting! Design `InkHTR-10M`'s CNN encoder with **asymmetric pooling/strides**—collapsing height $64 \rightarrow 1$ ($64\times$) while downsampling width only by **$4\times$** (so a $64 \times 400$ line yields $T' = 100$ frames, guaranteeing $T' \gg 2L + 1$).
2. **Character-Level + STEM-Symbol Vocabulary (~110 Tokens, Not Large BPE):** Keep CTC's output space compact: 26 lowercase + 26 uppercase + 10 digits + ~30 punctuation/math/logic symbols (`=`, `+`, `-`, `/`, `^`, `(`, `)`, `>`, `<`, `=>`, `\alpha`, `\theta`, `\Delta`) + `<blank>`. Compact character vocabularies converge $3\times$ faster from scratch and never suffer OOV collapse on unseen physics terms or misspelled deleted words.
3. **Length-Curriculum Warmup (Epochs 1–3):** Sort or filter training batches to start with short 3–18 character crops (words & short margin tags) before introducing 60-character full prose lines—dramatically shrinking the CTC alignment search space during early random initialization.
4. **Zero-Infinity Guard + LayerNorm + Cosine Warmup:** Apply `LayerNorm` before the CTC head, clip gradient norm at $5.0$, and zero out any pathological infinite-loss batch items where $T' < L_{\text{min}}$.

## 4. Training Corpus Design: `IAM` + `GNHK` + Synthetic STEM Margin Notes

| Data Source | Role in From-Scratch `InkHTR-10M` | Strengths | Blind Spots Covered by Other Sources |
| :--- | :--- | :--- | :--- |
| **`IAM` Handwriting Database** | Core English cursive & print writer diversity (~657 writers, ~13K lines) | Rich real-world human cursive styles and character shapes. | Clean flatbed grayscale; almost zero STEM terminology or math symbols. |
| **`GNHK` (ICDAR 2021, CC-BY-4.0)** | Real-world smartphone camera handwriting in the wild | Authentic phone shadows, tilt, ballpoint/gel/pencil contrast, lined/grid paper. | General notes; limited physics/calculus/chemistry equations and symbols. |
| **Synthetic STEM Margin Corpus** (Part of `STEM-NoteGraph-50K`) | Domain-specific STEM vocabulary, abbreviations & inline math | Exact coverage of *"vanishes since u=0"*, *"by IBP"*, *"$\Delta G < 0$"*, Indian phrasing (*"LHS = RHS"*, *"Q.E.D."*), and intentional misspellings. | Rendered/stitched ink lacks full diversity of 1,000+ human writers. |

**Data Augmentation Invariants for HTR:** Apply mild shear ($\pm 12^\circ$), random baseline tilt ($\pm 8^\circ$), elastic stroke warping, random horizontal padding, and Stage-1 residual ruled-line noise—never horizontal flips (which mirror characters!) or aggressive vertical crops (which cut off ascenders/descenders `b, d, g, p, y`).

## 5. Cross-Factor Knowledge Distillation: Open-Source `TrOCR` Teacher $\rightarrow$ `InkHTR-10M` Student

Prose handwriting recognition is the one subsystem where **Factor 2 (Open-Source)** holds a massive pretraining advantage: Microsoft's `TrOCR-base-handwritten` (334M params) was pretrained on millions of printed and handwritten lines. Instead of shipping a slow 334M model in your pipeline, use `TrOCR` strictly **offline during training** as a knowledge-distillation teacher to supercharge your **10M from-scratch student**:

### 5.1 Two-Stage Distillation Protocol
1. **Sequence-Level Pseudo-Labeling (Kim & Rush, 2016):** Collect unlabeled public real-world handwriting line crops (or cropped prose lines from open student notebooks), run `TrOCR-large-handwritten` offline to generate transcriptions, and retain only **high-confidence samples** (mean token probability $> 0.92$ and zero hallucinated repetition loops). This expands real human writer diversity for `InkHTR-10M` by $5\times$–$10\times$ at zero manual labeling cost.
2. **Selective Temperature-Scaled Logit Distillation ($\mathcal{L}_{\text{KD}}$):** On clean English prose lines (where `TrOCR` excels), align `InkHTR-10M`'s Transformer decoder distribution $P_S^{(T)}$ to the teacher's softened distribution $P_T^{(T)}$ (temperature $T = 2.0$):
   $$\mathcal{L}_{\text{KD}} = T^2 \, D_{\text{KL}}\!\left( P_T^{(T)} \,\|\, P_S^{(T)} \right)$$
   **Crucial Selective Masking Rule:** Turn **OFF** `TrOCR` distillation on synthetic STEM-symbol margin notes (*"u=0"*, *"$\Delta G < 0$"*) and `EDITORIAL_DELETION` typos—where `TrOCR` itself hallucinates—and train `InkHTR-10M` strictly on ground-truth labels there!

## 6. Dual-Factor Comparison: `InkHTR-10M` vs. Open-Source `TrOCR` & `Surya`

| Criterion | Factor 2: Open-Source `TrOCR-base` (334M) / `Surya` | Factor 1: From-Scratch `InkHTR-10M` (Hybrid CTC-Attention) |
| :--- | :--- | :--- |
| **Model Size & Latency** | 334M params (~60–150 ms/line on GPU) | **~10M params (~4–10 ms/line on CPU/GPU)** |
| **STEM Margin Symbols (`u=0`, `=>`, `\Delta`)** | Frequently autocorrects `u=0` to English words (*"use"*, *"no"*) | **Native character + STEM symbol vocabulary** |
| **Verbatim Misspellings (`<del>` Audit Mode)** | Strong English LM prior silently fixes typos | **CTC alignment preserves literal crossed-out spelling** |
| **Messy Unseen Human Cursive** | Strong zero-shot generalization | Strong after `IAM` + `GNHK` + selective offline `TrOCR` distillation |
| **Ownership & End-to-End Integration** | Heavy external checkpoint | **100% custom PyTorch weights trained from scratch** |
