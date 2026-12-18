# Project 4 (`InkGraph-A11y`): Research Scientist & Senior ML Engineer Pitch Playbook, Dual-Track Architecture (From-Scratch vs. Fine-Tuning), Production Systems & Prof. Volker Sorge Defense Guide

**Target Audience:** **Prof. Volker Sorge** (*Professor of Document Analysis & Accessibility, University of Birmingham; Lead for Assistive Technology, MathJax Consortium; Creator of Speech Rule Engine `SRE` & `DIAGcess`; W3C Math WG Invited Expert on MathML 4 `intent`; IIT Delhi Assistech Collaborator*)  
**Engineering & Research Standard:** Publication-Grade Research (**ICDAR · ACM ASSETS · AAAI · W4A**) + Production ML Systems Engineering (**Zero Hype · Zero Unverified Claims · Strict Dual-Track Comparison**)  
**Two-Track Paradigm:**
- **Track A (From-Scratch Specialist Track):** Compact `~50M`-parameter modular neural architecture + zero-parameter geometric topology built from first principles for offline privacy, full white-box inspectability, Apache-2.0/MIT cleanliness, and edge deployability.
- **Track B (Pretrained & Fine-Tuned Track):** Industry-grade domain-adaptive fine-tuning (Full FT / LoRA / QLoRA) of strong open-weight vision, HMER, HTR, and multimodal foundation models (`UVDoc`, `RT-DETR`/`YOLOv11`, `TAMER`/`Uni-MuMER`, `TrOCR`/`Surya`, `Qwen2.5-VL-7B` + Set-of-Marks), sharing the **exact same deterministic `NoteGraph` contract and accessibility compilers**.
- **Track C (Evidence-Driven Hybrid Option):** After benchmarking Tracks A and B head-to-head on writer-disjoint real classroom notes, deploy whichever subsystem empirically wins under a given hardware/latency/licensing constraint.

**Companion References in Workspace:**
- Unabridged 19-Part Technical Compendium: [04_Master_Project4_InkGraph_A11y_Complete_Handbook.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/04_Master_Project4_InkGraph_A11y_Complete_Handbook.md)
- Standalone 2013–2026 Connected Research Papers Map (for studying from first principles): [master_research_papers_reference_2013_2026_projects_1_2_4.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/master_research_papers_reference_2013_2026_projects_1_2_4.md)
- Prof. Sorge Dossier & Competition Playbook: [00_Volker_Sorge_Profile_and_Competition_Playbook.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/00_Volker_Sorge_Profile_and_Competition_Playbook.md)

---

## 1. Epistemic Discipline: Verified Facts Today vs. Research Hypotheses & Possibilities (Zero Fake Promises)

A world-class research professor immediately trusts candidates who draw a **razor-sharp boundary** between (1) what has already been verified empirically, (2) what is a falsifiable hypothesis or engineering target, and (3) what is explicitly out of scope. **Never blur these three tiers during your pitch.**

### 1.1 Three-Tier Truth Contract for Your Presentation

| Evidence Tier | Exact Claims You Can State With 100% Honesty Today | How to Phrase It in the Room |
| :--- | :--- | :--- |
| **Tier 1: Empirically Verified Facts (Already Tested / Published)** | 1. **Live `speech-rule-engine@5.0.0-rc.5` verification:** `<menclose notation="updiagonalstrike"><mi>m</mi></menclose>` voices natively in ClearSpeak as `"crossed out m"`. Conversely, `<mover intent="reduces-to($term,$val)"><menclose notation="updiagonalarrow"><mrow arg="term"><mi>u</mi><mo>&#x2062;</mo><mi>t</mi></mrow></menclose><mn arg="val">0</mn></mover>` preserves `intent`, `arg`, and `data-semantic-role="updiagonalarrow"` inside `toEnriched()`, **but `toSpeech()` currently ignores the `intent` template**, speaking `"enclosed with diagonal arrow u t with 0 above"`.<br>2. **Live DOM forensics on Prof. Sorge's STEM example pages:** Real authoring defects such as `Joule (J) = N.m` in math italics, `0^{o}`/`90^{o}` instead of `^\circ`, `|v|` vs `|A|`, `\because`, un-tagged `HBr`, and `77.8%` missing diagram `alt` on `alphysi`.<br>3. **Published HMER literature baselines (CROHME):** `CoMER` (62.97% C19), `PosFormer` (64.97% C19), `TAMER` (60.26% C16, >92% bracket match), `Uni-MuMER` (77.94% C16), `MathWriting` (630K expressions, 2024). | *"Before proposing any ML architecture, we verified `SRE 5.0.0-rc.5` directly in Node and audited real STEM markup—here is the exact gap our deterministic adapter must bridge."* |
| **Tier 2: Research Hypotheses & Engineering Targets (To Be Tested Empirically)** | 1. **Hypothesis `H1`:** Stride-4 keypoints + medial-axis `CurvatureTracer` may significantly outperform coarse-patch VLMs on >300 px curved crossing arrows (design target: `>90–93%` F1 vs. expected baseline degradation on pure VLMs—*to be measured on `RealSTEM-Notes-500`*).<br>2. **Hypothesis `H2`:** Edge-conditioned `NoteGAT-4M` may match or rival fine-tuned `Qwen2.5-VL-7B` (SoM) on 9-class relation classification at orders-of-magnitude lower latency (`<5 ms` CPU vs. seconds on GPU).<br>3. **Hypothesis `H3`:** Soft algebraic factor symmetry + diagonal slash geometry should substantially reduce cancellation-vs-editorial-deletion confusion (target: `>50%` relative error reduction in Ablation `A2`).<br>4. **Hypothesis `H4`–`H5`:** Supervised `MathWriting` visible-token BBoxes and Ordering-Theorem restoration (`Dewarp` $\to$ `FFT Comb`) should improve AST anchor accuracy and reduce `\frac`/arrow fracture.<br>5. **Engineering Target Budget:** Track A target `<1.5 s/page` GPU (`~0.78 s` modeled budget), `<2.2 GB` VRAM, trainable in `~4–6` single-GPU days on 1× 24 GB GPU. | *"We treat every performance expectation as a falsifiable hypothesis to be measured on a writer-disjoint real test set. If Track B fine-tuning beats Track A on a specific subsystem—such as messy cursive HTR or clean equation ExpRate—our modular contract lets us report that honestly and adopt the stronger component."* |
| **Tier 3: Explicit Scope Boundaries & Non-Claims** | 1. We do **not** claim 100% transcription accuracy on severely illegible handwriting.<br>2. We do **not** claim synthetic `STEM-NoteGraph-50K` accuracy guarantees real-world performance—real-world generalization is strictly evaluated on unseen writers in `RealSTEM-Notes-500`.<br>3. We do **not** claim full semantic de-rendering for every possible STEM diagram type (beyond FBDs, electrical circuits, and 2D plots, Stage 4 degrades gracefully to clean parametric SVG + spatial-quadrant `DIAGcess` + BANA tactile output).<br>4. We do **not** pretend the full 6-model pipeline is already trained today—we distinguish clearly between what can be demonstrated as a pre-pitch deterministic/classical PoC vs. what is executed during the 12-week apprenticeship. | *"Where perception uncertainty is high, the right accessibility engineering behavior is calibrated abstention—surfacing an explicit low-confidence cue to the blind student rather than silently hallucinating a wrong formula or link."* |

### 1.2 Six Phrases That Destroy Credibility (And Their Research-Scientist Replacements)
- **Never say:** *"Our system achieves 93% F1 and beats GPT/Qwen."* $\rightarrow$ **Say:** *"Our hypothesis `H1` targets >90% F1 on >300 px crossing arrows by removing patch-token fracture; we will measure both Track A and fine-tuned Track B (`Qwen2.5-VL-7B` LoRA + SoM) under identical evaluation on writer-disjoint `RealSTEM-Notes-500`."*
- **Never say:** *"We just prompt a VLM to output Markdown + alt-text."* $\rightarrow$ **Say:** *"Linear Markdown strips sub-expression bindings, cancellation semantics, and hierarchical diagram exploration; our intermediate representation is a typed spatial-semantic hypergraph (`NoteGraph`) compiled deterministically to WCAG 2.2 AA HTML5, W3C MathML 4, `DIAGcess`, and BANA Braille."*
- **Never say:** *"From-scratch is always better than fine-tuning."* $\rightarrow$ **Say:** *"Each track has distinct engineering regimes: Track A minimizes VRAM, latency, licensing friction, and gives exact control over Stride-4/AST inductive biases; Track B leverages massive visual-linguistic pretraining for messy cursive generalization and faster Week-2 bootstrapping. Measuring both scientifically is a core contribution."*
- **Never say:** *"SRE 5.0 already speaks all MathML 4 `intent` natively."* $\rightarrow$ **Say:** *"Live testing against `SRE 5.0.0-rc.5` confirmed native ClearSpeak voicing for `<menclose notation='updiagonalstrike'>` (`'crossed out m'`), and revealed an `intent`-speech gap on `<mover>` `updiagonalarrow` that we bridge via `IntentToSREAdapter`."*
- **Never say:** *"Neural TTS reads the math naturally."* $\rightarrow$ **Say:** *"Deterministic `SRE` + `IntentToSREAdapter` resolves exact spoken mathematical text first; optional local `VoiceStudio` (`OmniVoice`) only synthesizes acoustic prosody and word timestamps from that verified string—zero generative math hallucination."*
- **Never say:** *"100% guaranteed to work on every notebook."* $\rightarrow$ **Say:** *"We pair calibrated confidence abstention with a deterministic compiler and an audit/review toggle so uncertain handwriting never fails silently."*

---

## 2. Dual-Track Research + Industry Architecture (Track A: From-Scratch vs. Track B: Fine-Tuning)

A Senior AI/ML Engineer never hardcodes model choices into the accessibility compiler. Instead, **`InkGraph-A11y` separates a Shared Deterministic Core from 6 Pluggable Learned Slots**, allowing **Track A (From-Scratch)** and **Track B (Fine-Tuned Pretrained)** to be swapped, ablated, and deployed through the exact same `NoteGraph` contract.

### 2.1 Unified Pluggable Two-Track Architecture

```mermaid
flowchart TD
    IN["Input: Smartphone Photo / Scan / Digital Tablet PDF"]

    subgraph SharedIn["Shared Deterministic Entry & Restoration Core (0 Neural Params)"]
        VEC["Stage 0: PyMuPDF get_drawings()<br/>Native Vector-Ink Fast Path (Bypasses Dewarp/FFT)"]
        CIELAB["CIELAB L* Illumination Division + Ink Color Clustering<br/>+ Chroma-Gated 2D FFT Comb Notch RuledLineEraser"]
    end

    subgraph Plug["6 Pluggable ML Slots — Identical Typed Contracts"]
        direction LR
        subgraph TrackA["TRACK A: 100% From-Scratch Specialist (~50M Total)"]
            A1["1. DewarpNet-8M (45x31 Grid)"]
            A2["2. InkDet-FPN-14M (Stride-4 + AWing + AE + clDice)"]
            A3["3. InkHMER-12M (CoMER + PosFormer-C + TAMER + BBox)"]
            A4["4. InkHTR-10M (64x4 Hybrid CTC-Attn + Masked KD)"]
            A5["5. NoteGAT-4M (3L Edge GATv2 + D-LoS + Reading Order)"]
            A6["6. Stroke-GNN-2M (Primitive Grouping & Netlists)"]
        end
        subgraph TrackB["TRACK B: Industry Fine-Tuned Pretrained (~400M–7.5B)"]
            B1["1. Fine-Tuned UVDoc (Spiral Notebook Domain FT)"]
            B2["2. Fine-Tuned RT-DETR (Apache-2.0) / YOLOv11-Seg+Pose"]
            B3["3. Fine-Tuned TAMER / Uni-MuMER LoRA + BBox Adapter"]
            B4["4. Fine-Tuned TrOCR-Base LoRA / Surya (STEM-Protected)"]
            B5["5. Fine-Tuned Qwen2.5-VL-7B (QLoRA/LoRA + SoM + Guided JSON)"]
            B6["6. Fine-Tuned VLM / Graph Head over RANSAC Primitives"]
        end
    end

    subgraph SharedGeo["Shared Deterministic Geometry, Calibration & Compilers (0 Neural Params)"]
        TRC["CurvatureTracer: Zhang-Suen + Brotherhood Merge + L(G) Elastica Dijkstra + Hungarian + Cone LCA"]
        SKG["SketchDeRenderer Stages A-C: Label Mask + RDP + Corner Split + Multi-Model RANSAC + BIC"]
        CAL["Calibrated Uncertainty & Abstention Gate<br/>(Flags Low-Confidence Anchors/Math Explicitly)"]
        NG["Canonical NoteGraph JSON v1.0 (Pydantic v2 Strict Schema)"]
        OUT["Deterministic lxml Compilers:<br/>1. WCAG 2.2 AA HTML5 + W3C MathML 4 + IntentToSREAdapter (SRE 5.0)<br/>2. DIAGcess 3-Level SVG+XML + O-Key Sonification<br/>3. BANA Tactile SVG (>=1.5pt, >=3mm) + Liblouis Braille (.brf)<br/>4. Optional Voice Layer: SRE -> VoiceStudio OmniVoice + OpenWhispr"]
    end

    IN --> VEC & A1 & B1
    A1 & B1 --> CIELAB --> A2 & B2
    VEC --> A2 & B2
    A2 & B2 --> TRC & A3 & B3 & A4 & B4 & SKG
    SKG --> A6 & B6
    TRC & A3 & B3 & A4 & B4 & A6 & B6 --> A5 & B5
    A5 & B5 --> CAL --> NG --> OUT
```

### 2.2 Complete 8-Subsystem Head-to-Head Matrix: Track A (From-Scratch) vs. Track B (Fine-Tuning)

| # | Subsystem | Track A: 100% From-Scratch Build | Track B: Industry Fine-Tuned Track | Track A Strengths / Risks | Track B Strengths / Risks |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **3D Page Dewarping** | `DewarpNet-8M` (`45×31` coupled 2D+3D grids trained on `UVDoc` 4,032 meshes re-textured with spiral notebooks) | **Fine-Tuned `UVDoc`** (pretrained checkpoint adapted at LR `5e-5` on spiral-ring & double-margin Indian notebook warps) | **+**: Clean from-scratch spiral-ring prior, ~12–24h training.<br>**−**: Needs strong 3D mesh texture augmentation. | **+**: Converges in ~2–4h with pretrained 3D surface geometry.<br>**−**: Must verify checkpoint license & avoid book-spine overfitting. |
| **2** | **Ruled-Line & Grid Erasure** | **Shared Pure Signal Processing (`0` params):** CIELAB division + chroma-gated 2D FFT comb notch + structure-tensor bridging (optional 1.5M `clDice` U-Net) | Same shared Stage 1 module (or fine-tuned lightweight segmentation U-Net if colored grid interference is severe) | **+**: Deterministic, preserves dark `\frac`/`=` bars provably.<br>**−**: Requires accurate Stage 1 dewarping (Ordering Theorem). | **+**: Same zero-param core; neural fallback only if needed.<br>**−**: Over-parameterized denoisers risk hallucinating ink. |
| **3** | **Content & Meta-Ink Detection + Arrow Keypoints** | `InkDet-FPN-14M` (Stride-4 `P2`–`P5`, 12-ch overlapping sigmoid + `clDice`, CenterNet boxes, Adaptive Wing keypoints, Associative Embedding, Kendall 5-loss) | **Fine-Tuned `RT-DETR` (Apache-2.0)** or **`YOLOv11m-Seg` + `YOLOv11m-Pose`** (`1024×1440` + tiled inference for small carets) | **+**: Solves Stride-8 tiny-caret cliff, overlapping masks, AE pairing, MIT/Apache-2.0 clean.<br>**−**: ~18–36h training + tuning 5 losses. | **+**: Fast convergence (~4–8h) using COCO/DocLayNet backbones.<br>**−**: `YOLOv11` is **AGPL-3.0**; Stride-8 hurts 10 px carets; two separate passes (Seg+Pose) lack AE tags. |
| **4** | **Arrow Crossing & Sub-Term Grounding** | **Shared Pure Geometry (`0` params):** `CurvatureTracer` (Zhang-Suen + EDT spur pruning + brotherhood Double-Y merging + $\mathcal{L}(G)$ Elastica Dijkstra + Hungarian + Cone LCA) | Same shared `CurvatureTracer` fed by Track B masks/keypoints (also compared against pure VLM `B1` without tracer in Ablation!) | **+**: Zero neural params, mathematically immune to patch-token fracture, interpretable debug overlays.<br>**−**: Sensitive to extreme >20 px gaps or totally fragmented masks. | **+**: Proves cleanly whether fine-tuned detectors + geometric tracing beat end-to-end VLMs.<br>**−**: Pure VLM (`B1`) lacks pixel-exact AST binding. |
| **5** | **Symbol-Grounded HMER (Handwritten Math)** | `InkHMER-12M` (DenseNet + `CoMER` ARM + Extended `PosFormer` Forest with `"C"` branch + `TAMER` $T\times T$ matrix + supervised `MathWriting` BBox head) | **Fine-Tuned `TAMER`/`CoMER`** OR **LoRA Fine-Tuned `Uni-MuMER` / `Qwen2.5-VL-7B`** + added lightweight visible-token BBox adapter head; same **4 `MathWriting` overrides** | **+**: Native `\cancel`/`\cancelto` forest supervision, direct leaf BBoxes, ~12M fast inference.<br>**−**: ~24–48h training; lower raw ExpRate ceiling than 7B VLM on noisy outliers. | **+**: Highest potential ExpRate on messy out-of-domain handwriting (`Uni-MuMER` 77.94% C16 baseline).<br>**−**: Higher VRAM/latency; harder to extract tight disjoint symbol BBoxes without a supervised head. |
| **6** | **Prose & Margin HTR** | `InkHTR-10M` (`64×4` asymmetric CNN + BiGRU/Transformer hybrid CTC-Attention, 110-char STEM vocab, 4 blank-collapse cures, selective masked offline `TrOCR` KD) | **LoRA / Full Fine-Tuned `TrOCR-base` (334M)** or **`Surya` OCR** adapted on `GNHK` + synthetic STEM margin lines (with STEM-symbol & typo preservation weighting) | **+**: Tiny (~10M), ~4–10 ms/line, never silently autocorrects `u=0` or `"accelerashun"`.<br>**−**: Needs strong `GNHK`+synthetic diversity for cursive styles. | **+**: Strong pretrained English cursive generalization out of the box.<br>**−**: 33× heavier; pretrained RoBERTa decoder tends to autocorrect Audit-Mode typos and rare STEM symbols unless carefully fine-tuned! |
| **7** | **9-Rel Graph, 3-Way Slashes & Reading Order** | `NoteGAT-4M` (3-layer edge-conditioned `GATv2` over 8-sector `DocGraphLM` D-LoS $\cup$ skeleton edges + soft algebraic symmetry + `P_next` Kahn topological sort) | **QLoRA/LoRA Fine-Tuned `Qwen2.5-VL-7B`** using **Set-of-Marks (SoM)** numbered overlays + **Constrained JSON Decoding** (`vLLM` / `Outlines`) | **+**: `<5 ms` CPU inference, explicit structural features, ~2–6h training.<br>**−**: Relies on upstream OCR text & geometric features. | **+**: Rich world/physics commonsense (*knows* "dropped from rest" semantically explains $ut$ even if arrow is faint!).<br>**−**: 2–6 s/page GPU, ~16 GB FP16 (or ~6 GB 4-bit) VRAM, harder deterministic auditing. |
| **8** | **Sketch De-Rendering & Compilers** | **Shared `SketchDeRenderer` Stages A–C** (Label Mask + RDP + RANSAC/BIC) + **`Stroke-GNN-2M`** + **Shared Deterministic Stage 5 Compilers** | Same Stages A–C + fine-tuned small VLM/GNN component classifier $\to$ **Exact Same Shared Stage 5 Compilers** (`HTML5`/`MathML 4`/`SRE 5.0`/`DIAGcess`/`BANA`) | **+**: Compact 2M GNN, fast netlist/FBD parsing, clean spatial-quadrant fallback.<br>**−**: Needs synthetic diagram coverage for new STEM domains. | **+**: Pretrained VLM can recognize novel diagram classes (e.g., optics lenses, chem rings) zero-shot.<br>**−**: Must never bypass RANSAC/SVG structure or emit flat alt-text. |

### 2.3 Concrete Engineering Recipes for BOTH Tracks

#### Track A (From-Scratch ~50M) — Training Engineering Spec
- **Hardware Feasibility:** 6 decoupled `2M`–`14M` PyTorch modules trained independently in `bf16` on **1× 24 GB GPU (`RTX 3090/4090/L4`)** in **~4–6 total GPU days** (modeled estimate; exact wall-clock validated during Weeks 5–10).
- **Mandatory Stability Guards (Non-Negotiable):**
  1. **Overfit-1-Batch Gate:** Every module must drive training loss near zero on 4–8 synthetic examples before launching any multi-hour run.
  2. **`InkDet-FPN-14M`:** Clamp Kendall learnable log-variances $s_i \in [-4, 4]$ so no task weight explodes; apply `clDice` strictly to thin linear channels (`arrow`, `slash`, `brace`).
  3. **`InkHTR-10M`:** Enforce $T' \ge 2L + 1$ length assertion (using `64×4` asymmetric width stride), `LayerNorm` before CTC projection, `zero_infinity=True`, gradient clip `5.0`, length-curriculum epochs 1–3, **zero horizontal-flip augmentation**.
  4. **`InkHMER-12M`:** Apply all **4 `MathWriting` normalizer overrides** *before* vocabulary tokenization; segment multi-line derivations line-by-line ($T \le 60$) to avoid $O(T^2)$ `TAMER` memory blowup.

#### Track B (Industry Fine-Tuning) — Concrete Adaptation Engineering Spec
- **`Qwen2.5-VL-7B` Relation & Slash Reasoner (QLoRA / LoRA on 1× 24 GB GPU):**
  - *Precision & Quantization:* 4-bit NF4 QLoRA (double quantization, `bf16` compute) for single-24 GB training, or `bf16` LoRA on 48–80 GB GPU.
  - *Adapters:* `r = 16` (ablate `r = 32`), `lora_alpha = 32`, `lora_dropout = 0.05`, targeting both vision-projector MLP and LLM attention/FFN (`q_proj`, `k_proj`, `v_proj`, `o_proj`, `gate_proj`, `up_proj`, `down_proj`).
  - *Visual Grounding Input:* Dynamic resolution cap (`max_pixels = 1280 * 28 * 28`) with deterministic **Set-of-Marks (SoM)** region boxes + `CurvatureTracer` candidate edge IDs rendered cleanly in high-contrast non-ink colors.
  - *Inference Guarantee:* Serve via `vLLM` with **FSM-constrained structured JSON decoding (`Outlines` / `xgrammar`)** bound to the `NoteGraph` Pydantic schema so malformed JSON is mathematically impossible.
- **`Uni-MuMER` / `TAMER` Fine-Tuning (HMER):**
  - Freeze early visual encoder stages for warmup (2 epochs), expand token embeddings cleanly for `\cancel`, `\cancelto`, `\binom`, `\vec`, `\hat`, fine-tune at cosine LR `5e-5` (visual `1e-5`), and attach a lightweight 2-layer MLP BBox regression head trained on `MathWriting` stroke-union boxes ($\mathcal{L}_{\text{L1}} + \mathcal{L}_{\text{GIoU}}$).
- **`TrOCR-base` LoRA Fine-Tuning (Margin HTR):**
  - Adapt cross-attention + decoder projections (`r = 16`, LR `1e-4`) on `GNHK` + synthetic STEM margin lines; evaluate specifically on **Symbolic Token Exact Match** (`u=0`, `\Delta G < 0`, `=>`) and **Literal Typo Retention Rate** (`"accelerashun"` must NOT be autocorrected in Audit Mode!).
- **Detector Fine-Tuning (`RT-DETR` Apache-2.0 vs. `YOLOv11m-Seg/Pose` AGPL-3.0):**
  - Evaluate **Apache-2.0 `RT-DETR` / `Mask2Former`** alongside `YOLOv11m-Seg/Pose` so Track B also has a **permissively licensed open-source path** for university/NGO deployment without `AGPL-3.0` contamination; train at `1024×1440` with multi-scale jitter (`[0.8, 1.2]`) and zero horizontal flips (which corrupt directional semantics like arrows/slashes/text).

### 2.4 Track C: Evidence-Driven Production Decision Matrix (Research $\to$ Industry)

| Deployment Scenario | Recommended Track | Why a Senior ML Engineer Chooses It |
| :--- | :--- | :--- |
| **Offline University / Indian NGO / Low-Resource Laptop (`<2.2 GB` VRAM or CPU-only, strict student privacy, MIT/Apache-2.0)** | **Track A (From-Scratch ~50M ONNX)** | Zero API fees, zero cloud data upload, fast ONNX FP16/INT8 execution, tiny deployment footprint, fully inspectable white-box failure analysis. |
| **Cloud / Campus GPU Server (`24–48 GB` GPU) Maximizing Messy Cursive & Novel Diagram Recall** | **Track B (Fine-Tuned Pretrained + Shared Geometry & Compilers)** | Leverages large-scale visual-linguistic pretraining on extreme handwriting styles and rare physics/chemistry notation while still preserving pixel-exact `CurvatureTracer` + deterministic `SRE 5.0`/`DIAGcess` output. |
| **Optimal Production Hybrid (Hypothesis to Validate in Week 10)** | **Track A Topology/Graph (`InkDet` + `CurvatureTracer` + `NoteGAT-4M`) + Confidence-Routed Track B Escalation** | Runs fast `<1 s` Track A on 85–90% of clean/standard regions and escalates **only high-entropy crops or low-margin relation edges** to Track B fine-tuned `Uni-MuMER`/`Qwen2.5-VL`—combining edge speed with VLM ceiling accuracy! |

---

## 3. Production AI/ML Systems Engineering Pillars (Beyond Academic Prototypes)

Including these five engineering pillars in your pitch proves to Prof. Sorge that you think like a **Senior ML Engineer**, not just a notebook script writer:

### 3.1 Calibrated Uncertainty, Abstention & Safe Blind-User Fallback
In STEM accessibility, **a silent hallucination is vastly worse than an explicit uncertainty cue**:
- **Three Quantifiable Confidence Signals:**
  1. *Arrow Attribution Margin:* Gap between optimal and second-best Hungarian assignment cost $\Delta C = C_{\pi_2} - C_{\pi^*}$ plus Cone LCA score margin.
  2. *HMER Structural Integrity:* `InkHMER` token sequence entropy + `TAMER` parent-child consistency score + strict LaTeX-to-MathML parse check.
  3. *Relation Calibration:* Temperature-scaled softmax probability on `NoteGAT-4M` (or Track B `Qwen2.5-VL` token log-probs), calibrated on the 100-page `RealSTEM-Notes-500` validation split (using **Split Conformal Prediction / Conformal Risk Control** to set abstention thresholds cleanly!).
- **Runtime Behavior on Low Confidence:** Instead of silently attaching a margin note to the wrong term or emitting a garbled formula, the compiler annotates `data-confidence="low"` and provides a brief non-intrusive ARIA/SRE cue (*"Low-confidence handwritten link—check source image or request sighted verification"*), and exposes a 1-click correction slot in the 3-pane human-review workbench.

### 3.2 Strict Contract-Driven Compiler Isolation & Automated A11y CI
- **Single Source of Truth (`NoteGraph v1.0`):** Validated with `Pydantic v2` (`extra="forbid"`, strict coordinate bounds `0 <= x1 < x2 <= W`, acyclic primary `reading_order`, valid node/subnode foreign keys).
- **Deterministic Post-Compile Invariants (`lxml` + `SRE` + `axe-core`):**
  1. Every `aria-details` ID resolves to an existing `<aside role="note">`.
  2. Every `$arg` referenced inside a W3C MathML 4 `intent` string matches a descendant `arg="..."` attribute.
  3. Automated Node harness runs `speech-rule-engine` + `IntentToSREAdapter` over every compiled `<math>` node and asserts non-empty, non-error speech strings.
  4. `Playwright` + `axe-core` enforces **0 WCAG 2.2 AA violations** in CI on a **10-page Golden Adversarial Regression Suite**.

### 3.3 Data Versioning, Writer-Disjoint Integrity & Provenance Governance
- **Zero Writer Leakage:** `RealSTEM-Notes-500` (20–25 writers across Physics, Calculus, Linear Algebra, Chemistry) is hashed and partitioned strictly by `writer_id` (`100` validation / `400` locked blind test). Validation is used *only* for hyperparameter tuning, calibration, and Track A/B model selection; the 400-page test set is touched strictly for final reporting.
- **Reproducible Data Engine:** `STEM-NoteGraph-50K` ships with deterministic per-page RNG seeds, `WebDataset` `.tar` SHA-256 checksums, `Apache Parquet` metadata manifests, and explicit **anti-shortcut hard negatives** (thin single slashes on non-cancelling prose/math fragments, 65% same-pen monochrome pages).
- **Dataset & Model License Hygiene:** Explicitly track license boundaries (`MathWriting` CC-BY, `GNHK` CC-BY-4.0, `IAM` research-only notice, `Qwen2.5-VL` Apache-2.0, `RT-DETR` Apache-2.0 vs. `YOLOv11` AGPL-3.0) so Track A remains cleanly distributable for academic/NGO adoption.

### 3.4 Quantization Verification, Latency Profiling & Memory Ceilings
- Every trained checkpoint passes an automated **Export & Drift Gate**: PyTorch `FP32`/`BF16` $\to$ `ONNX FP16` (GPU) / `INT8` (CPU) must stay within `<0.5%` absolute drop on key validation metrics (`Arrow F1`, `ExpRate`, `9-Rel Macro-F1`) before promotion.
- Track **P50, P95, and P99 per-page latency** and **peak VRAM** across both GPU and CPU profiles (`make bench`), never relying on single-image averages.

### 3.5 Privacy-First Deployment
Student classroom notes and instructor handouts often contain personal data or unreleased course materials. Both Track A and Track B (self-hosted open weights) run **100% locally with zero third-party cloud API telemetry**.

---

## 4. Complete 12-Slide High-Level Presentation Deck Blueprint (15 Min Pitch + Q&A)

| Slide | Time | Title | Visual On Slide | Honest Research-Scientist Spoken Focus |
| :---: | :---: | :--- | :--- | :--- |
| **1** | `0:00–0:45` | **Title & Research Thesis: `InkGraph-A11y`** | Messy ruled-paper Physics note $\to$ Hypergraph overlay $\to$ Synchronized HTML5/MathML + `DIAGcess` + BANA Braille | Frames the problem formally as **2D Pedagogical Spatial-Semantic Hypergraph Reconstruction**—explicitly aligning with MathJax, SRE 5.0, MathML 4 `intent`, and `DIAGcess`. |
| **2** | `0:45–2:00` | **Forensic Problem Analysis: 6 Classroom Failure Modes** | Annotated classroom note showing: curved sub-term pointer arrow ($ut$), crossing arrows, $\cancel{m}$ vs. typo `"accelerashun"`, caret `^`, curly brace, and freehand FBD | Contrasts flat OCR/VLM Markdown against what a blind STEM student actually loses; cites Prof. Sorge's own prompt (*"go beyond conventional handwriting recognition"*). |
| **3** | `2:00–3:15` | **Formal Problem Definition & 9-Relation Ontology** | Hypergraph equation $\mathcal{G} = (\mathcal{V}_{\text{content}} \cup \mathcal{V}_{\text{ast}}, \mathcal{E}_{\text{D-LoS}} \cup \mathcal{E}_{\text{ink}}, \Phi_{\text{node}}, \Phi_{\text{edge}})$ + compact 9-relation table | Shows formal mathematical discipline: content nodes, nested MathML AST nodes with tight boxes, implicit D-LoS edges, explicit meta-ink edges. |
| **4** | `3:15–4:45` | **Dual-Track Pluggable Architecture (Track A Scratch vs. Track B Fine-Tuning)** | Clean Mermaid architecture showing Shared Deterministic Core + 6 Pluggable Slots (Track A `~50M` vs. Track B Fine-Tuned `UVDoc`/`RT-DETR`/`Uni-MuMER`/`TrOCR`/`Qwen2.5-VL-7B` LoRA) | Explains *why* evaluating both tracks behind one `NoteGraph` contract is stronger science and better systems engineering than betting blindly on one paradigm. |
| **5** | `4:45–6:00` | **Stage 1: Vector-Ink Fast Path, Ordering Theorem & `RuledLineEraser`** | `PyMuPDF get_drawings()` tablet bypass + Ordering Theorem (`Dewarp` $\to$ CIELAB $\to$ Chroma-Gated 2D FFT comb notch) preserving `\frac` and `=` bars | Contrasts Track A (`DewarpNet-8M`) vs. Track B (fine-tuned `UVDoc`), plus signal-processing protection of dark fraction bars. |
| **6** | `6:00–7:30` | **Stage 2: Dual-Stream Detection & Zero-Param `CurvatureTracer`** | Stride-4 `InkDet-FPN-14M` (`clDice`, AWing, AE) vs. Fine-Tuned `RT-DETR`/`YOLOv11` $\to$ Zhang-Suen + Double-Y brotherhood merge + $\mathcal{L}(G)$ Elastica Dijkstra + Hungarian + Cone LCA | Deepest CV/topology contribution: explains mathematically how crossing curved arrows snap deterministically to `<mrow>u t</mrow>`. |
| **7** | `7:30–8:45` | **Stage 3: Symbol-Grounded HMER & Margin HTR (Both Tracks)** | `InkHMER-12M` (`CoMER` + Extended `PosFormer` `"C"` + `TAMER` + BBox) vs. Fine-Tuned `Uni-MuMER`/`TAMER` + **4 `MathWriting` normalizer overrides**; `InkHTR-10M` vs. Fine-Tuned `TrOCR` (typo/STEM preservation) | Demonstrates deep domain mastery: catching `MathWriting`'s SRE-breaking `\binom`/`\sin` normalization and preventing HTR autocorrect from erasing Audit-Mode diffs. |
| **8** | `8:45–10:00` | **Stage 4: `NoteGAT-4M` vs. Fine-Tuned `Qwen2.5-VL-7B` (SoM) & `SketchDeRenderer`** | `GATv2` (8-sector D-LoS + soft slash symmetry + Kahn reading order + lab tables) vs. QLoRA `Qwen2.5-VL-7B` (`vLLM` guided JSON); RDP + RANSAC/BIC + `Stroke-GNN-2M` $\to$ `DIAGcess` | Highlights honest trade-off: `<5 ms` CPU graph speed vs. 7B world knowledge, plus domain-agnostic spatial-quadrant fallback for unseen sketches. |
| **9** | `10:00–11:30` | **Stage 5: Verified `SRE 5.0` Empirical Finding, Deterministic Compilers & Abstention** | Live verified `SRE 5.0.0-rc.5` table (`<menclose>` works vs. `<mover>` `updiagonalarrow` gap + `IntentToSREAdapter`) + Clean Study vs. `Alt+M` Audit Mode + Calibrated Low-Confidence Abstention + optional `SRE -> VoiceStudio + OpenWhispr` | **Peak Prof. Sorge slide.** Grounded in real verified tests on his own engine, zero-hallucination compilation, Progressive Disclosure, and calibrated abstention. |
| **10** | `11:30–12:45` | **Sim-to-Real Data, Writer-Disjoint Benchmark, Ablations & Blind UX Study** | `STEM-NoteGraph-50K` (4 physical axes + anti-shortcut slashes) $\to$ writer-disjoint `RealSTEM-Notes-500` (100 val / 400 blind test, $\kappa \ge 0.85$); Dual-Track Ablation Table (`B1`, `B2-FT`, `A1`–`A3`, Full A, Hybrid C); Blind NASA-TLX + comprehension crossover | Methodologically airtight evaluation—zero fake numbers, explicit hypotheses `H1`–`H5`, transparent negative-result readiness. |
| **11** | `12:45–14:00` | **Production ML Engineering, Risk Register & 12-Week Dual-Track Roadmap** | CI gates (`Overfit-1-Batch`, ONNX drift `<0.5%`, 10 golden pages, `axe-core`), Track B first (W2–4) $\to$ Track A scratch swaps (W5–10) $\to$ Hybrid/UX/Paper (W11–12) | Proves Senior ML Engineer maturity: live Walking Skeleton by Day 14, licensing hygiene, explicit risk pivots. |
| **12** | `14:00–15:00` | **Honest Pre-Pitch PoC & Open-Source Apprenticeship Deliverables** | Show real verified `SRE 5.0` script + deterministic compiler prototype (no fake ML mockups!) + 4 open-source outputs (`InkGraph-A11y` Track A+B repo, `IntentToSREAdapter` PR, `STEM-NoteGraph-50K`, `RealSTEM-Notes-500`) | Ends with complete honesty, verifiable working artifacts today, and a clear open-source roadmap into Prof. Sorge's ecosystem. |

---

## 5. The 60-Second Technical Whiteboard Walkthrough

If Prof. Sorge interrupts your slides and asks *"Walk me through the exact pipeline of how a crossing margin arrow hits the exact `<mrow>` for $ut$ inside $s = ut + \frac{1}{2}at^2$,"* write these 5 equations/steps cleanly:
1. **Stage 1 (Ordering Theorem):** Dewarp curl first (Track A `DewarpNet-8M` or Track B fine-tuned `UVDoc`) so ruled lines become strictly periodic horizontal harmonics $(0, \pm k H/\Delta y)$; erase them via CIELAB luminance division + chroma-gated 2D FFT comb notches so dark `\frac` bars and arrow shafts survive 100% intact.
2. **Stage 2A (Detection):** Predict overlapping `arrow_stroke` mask (`clDice`-supervised) + sharp `(tail, head)` keypoints (Track A Stride-4 `InkDet-FPN-14M` with AWing + AE tags, or Track B fine-tuned `RT-DETR`/`YOLOv11`).
3. **Stage 2B (Topology, 0 Neural Params):** Thin mask via Zhang-Suen, prune EDT spurs while shielding arrowhead barbs, merge X-junction Double-Y splits into brotherhood super-junctions $\mathcal{C}$, lift to directed line-graph $\mathcal{L}(G)$, run Euler's Elastica Dijkstra, and solve global Hungarian bipartite assignment so crossing arrows cannot swap without forcing a hairpin U-turn.
4. **Stage 3A (Symbol-Grounded HMER):** Predict LaTeX with our 4 `MathWriting` overrides + supervised visible-token leaf bounding boxes ($\mathcal{L}_{\text{L1}} + \mathcal{L}_{\text{GIoU}}$), propagating tight union boxes bottom-up to every `<mrow>` parent.
5. **Stage 2B/4/5 (Cone LCA + Deterministic Compilation):** Cast scale-normalized cone $\mathcal{K}(P_{\text{apex}}, \hat{d}_{\text{head}}, \delta_{\max} = \gamma h_{\text{eq}}, \phi \in [20^\circ, 30^\circ])$; if sibling leaves `u` and `t` tie within $\tau_{\text{tie}}$, climb to `<mrow id="eq_4_term_1">`. Check calibrated confidence gate; emit `aria-details` + W3C MathML 4 `intent` + `IntentToSREAdapter` rule so `SRE 5.0` speaks `"u t reduces to 0"` and `Alt+A`/`Alt+Backspace` navigates bidirectionally.

---

## 6. Complete Research & Production Tech Stack (Track A + Track B + Shared Core)

| Layer | Shared Deterministic Core | Track A (From-Scratch ~50M) | Track B (Industry Fine-Tuning) | Licensing & Production Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Core ML & Graph Frameworks** | `Python 3.11+`, `Hydra`, `W&B` / `MLflow`, `pytest` | `PyTorch 2.x` (`bf16`, `torch.compile`), `PyTorch Geometric (PyG)` | `Hugging Face Transformers`, `PEFT` (`LoRA`/`QLoRA`), `bitsandbytes`, `TRL`, `vLLM` + `Outlines`/`xgrammar` (constrained JSON) | Track A is 100% permissive (`MIT`/`Apache-2.0`). Track B separates Apache-2.0 (`Qwen2.5-VL`, `RT-DETR`, `TrOCR`) from `AGPL-3.0` (`YOLOv11`). |
| **Data & Vector PDF Engine** | `WebDataset` (`.tar` + SHA-256), `Apache Parquet`, `PyMuPDF` (`get_drawings()`), `OpenCV` | Custom `STEM-NoteGraph-50K` physical compositor (`MathWriting`, `IAM`, `GNHK`, `UVDoc` meshes) | Same `STEM-NoteGraph-50K` + `RealSTEM-Notes-500` val split (100 pages) formatted for SoM/LoRA fine-tuning | Strict `writer_id` split hashing prevents train/test leakage. |
| **Geometry & Topology** | `OpenCV` (CIELAB, 2D FFT, structure tensor), `scikit-image` (Zhang-Suen, EDT), `NetworkX` ($\mathcal{L}(G)$), `SciPy` (`linear_sum_assignment`, RANSAC/BIC) | Consumes `InkDet-FPN-14M` masks/keypoints/AE tags | Consumes fine-tuned `RT-DETR`/`YOLOv11` masks/keypoints | 0 neural parameters; deterministic CPU execution; full debug SVG overlays. |
| **Calibration & Compilers** | `Pydantic v2` (`NoteGraph v1.0`), `lxml`, Conformal/Temperature Calibrator, **`MathJax v4`**, **`SRE 5.0` + `IntentToSREAdapter`**, **`DIAGcess`**, **`Liblouis`** | Consumes `NoteGAT-4M` + `Stroke-GNN-2M` outputs | Consumes `Qwen2.5-VL-7B` LoRA guided-JSON outputs | Compiler is 100% model-agnostic; enforces zero broken IDs/MathML/ARIA. |
| **Serving, CI & Optional Voice** | `ONNX Runtime`, `FastAPI`, `Next.js` (3-pane workbench), `Playwright` + `axe-core`, `make eval`, optional `VoiceStudio` (`OmniVoice` `:3900`) + `OpenWhispr` | `ONNX FP16` (GPU `<2.2 GB` VRAM) / `INT8` (CPU edge) | `vLLM` FP16 / AWQ / 4-bit server deployment + ONNX vision front-end | Automated quantization drift gate (`<0.5%` drop) + 10 golden pages in CI. |

---

## 7. Honest Prototype Strategy: Pre-Pitch PoC vs. 12-Week Dual-Track Execution Plan

### 7.1 What You Can Build Honestly *Before* the Pitch (3–5 Days, Zero Fake Results)
Never fake neural outputs or mock up accuracy charts! If you want a **100% genuine, verifiable technical PoC** in your hands before pitching Prof. Sorge, build these three deterministic artifacts first:
1. **Verified `SRE 5.0` + `IntentToSREAdapter` Live Script:** Demonstrate live in terminal/browser `<menclose notation="updiagonalstrike">` (`"crossed out m"`) alongside `<mover>` `updiagonalarrow` *before* and *after* registering your custom `SpeechRuleStore` rule (`"u t reduces to 0"`).
2. **Real `NoteGraph v1.0` $\to$ Accessible HTML5 / MathML 4 / `DIAGcess` Compiler Prototype:** Compile one hand-authored Physics `NoteGraph` JSON deterministically and navigate it live via keyboard (`↓`/`→`, `Alt+A`/`Alt+Backspace`, `Alt+M` Study vs. Audit toggle, `DIAGcess` 3-level FBD) with `0` `axe-core` WCAG 2.2 AA violations.
3. **Real Classical `RuledLineEraser` + `CurvatureTracer` Notebook:** Run your pure OpenCV/NetworkX code on 2 real smartphone photos of lined-paper physics notes—showing honestly both where classical tracing succeeds *and* where learned detection/dewarping is needed!

### 7.2 12-Week Dual-Track Apprenticeship Roadmap (Track B Baseline First $\to$ Track A Scratch Swaps $\to$ Hybrid Synthesis)

| Weeks | Phase | Track A (From-Scratch) & Shared Core | Track B (Fine-Tuned Pretrained) | Objective Engineering Exit Gate |
| :---: | :--- | :--- | :--- | :--- |
| **W1** | **Contract, Compiler & `SRE 5.0` Adapter First** | Ship `Pydantic v2` `NoteGraph v1.0`, `lxml` compiler, `IntentToSREAdapter`, sample `DIAGcess` + `Liblouis` `.brf`, `Playwright`+`axe-core` CI. | Define identical Track B output adapter schemas + guided-JSON grammar. | Hand-crafted signature Physics page passes NVDA/VoiceOver + `0` `axe-core` errors. |
| **W2** | **End-to-End Walking Skeleton (Day 14)** | Ship classical Stage 0 (`PyMuPDF`), `RuledLineEraser`, `CurvatureTracer`, and `SketchDeRenderer` Stages A–C. | Wire zero-shot pretrained Track B wrappers (`UVDoc`, `YOLOv11`/`RT-DETR`, `TrOCR`, `Qwen2.5-VL-7B` SoM) into W1 Compiler. | **Real smartphone photo $\to$ accessible HTML5 working end-to-end by Day 14** (baseline `B1`/`B2-ZeroShot` logged). |
| **W3–4** | **Data Physics Engine & Track B Fine-Tuning** | Build `STEM-NoteGraph-50K` (`WebDataset` + SHA-256 + 4 `MathWriting` overrides + anti-shortcut slashes); begin writer-disjoint `RealSTEM-Notes-500` collection & IAA ($\kappa \ge 0.85$); lock `make eval`. | **Fine-tune Track B end-to-end:** Domain-adapt `UVDoc`, fine-tune `RT-DETR`/`YOLOv11`, fine-tune `TrOCR` LoRA & `Qwen2.5-VL-7B` QLoRA (SoM). | Verified `B2-FineTuned` benchmark table on 100-page real validation split; zero `\frac` fracture on 15 phone photos. |
| **W5–6** | **Track A Stage 1–2 Vision (`DewarpNet` + `InkDet-FPN`)** | Overfit-1-batch gates $\to$ train `DewarpNet-8M` + `InkDet-FPN-14M` (`bf16`) $\to$ ONNX FP16 drift check; benchmark directly vs. fine-tuned `UVDoc` & `RT-DETR`/`YOLOv11`. | Freeze Track B Stage 1–2 benchmarks for apples-to-apples latency/VRAM/F1 comparison. | Honest comparison logged on real val split (keypoint Acc, >300 px crossing F1, P95 latency, VRAM). |
| **W7–8** | **Track A Stage 3 Transcription (`InkHMER` + `InkHTR`)** | Train `InkHMER-12M` (`MathWriting`+`\cancel`+BBox) & `InkHTR-10M` (`IAM`+`GNHK`+masked `TrOCR` KD); bind Cone LCA onto supervised AST boxes. | Fine-tune Track B `TAMER`/`Uni-MuMER` LoRA + BBox adapter head; compare ExpRate, AST IoU, and literal typo retention. | Quantify exact ExpRate vs. latency/VRAM/BBox trade-off between Track A and Track B. |
| **W9–10** | **Track A Stage 4 Graphs, Hybrid C & Calibration** | Train `NoteGAT-4M` (9 rels, 3-way slashes, reading order, tables) + `Stroke-GNN-2M`; fit Conformal/Temperature abstention gate; run Ablations `A1`–`A3`. | Benchmark Track A vs. fine-tuned `Qwen2.5-VL-7B` LoRA + build **Confidence-Routed Hybrid C** prototype. | Complete Dual-Track & Hybrid ablation matrix on validation split + 10 golden CI pages green. |
| **W11–12** | **Blind Test, Blind STEM UX Study & Release** | Unseal 400-page writer-disjoint `RealSTEM-Notes-500` **once** for final numbers; run within-subjects blind UX study (NASA-TLX + comprehension + keystrokes). | Report Track A, Track B (Fine-Tuned), and Hybrid C side-by-side honestly; package repo, weights, `SRE` PR & ICDAR/ASSETS draft. | Reproducible open-source release + honest Dual-Track paper/technical report. |

---

## 8. Honest Risk Register & Scientific Pivot Matrix

| Risk | Likelihood | Early Detection Signal (Week) | Engineering Mitigation | Scientific Pivot (If Hypothesis Is Falsified) |
| :--- | :---: | :--- | :--- | :--- |
| **1. Sim-to-real gap hurts Track A `InkHMER-12M` on noisy real photos** | Medium-High | >12% ExpRate drop between synthetic val and 100-page real val (W7–8) | Upgrade physical InkML rasterizer (nib pressure, bleed-through, Stage-1 residuals); mix small real-note training fold (strictly writer-disjoint from test) | Report the exact sim-to-real gap honestly and ship **Track C Hybrid** (Track A topology/graph + Track B fine-tuned `Uni-MuMER` + BBox adapter). |
| **2. Extreme crossing/faint arrows break `CurvatureTracer` skeletons** | Medium | <85% crossing F1 on grazing $<20^\circ$ or faint pencil notes (W5–6) | Tune `clDice` threshold + Associative Embedding weight in Hungarian cost + collinear jump edges | Let `NoteGAT-4M` / Track B `Qwen2.5-VL` SoM rescue via D-LoS + lexical overlap, and surface explicit **low-confidence abstention** when margin $\Delta C < \tau$. |
| **3. `TrOCR` fine-tuning silently autocorrects Audit-Mode typos or `u=0`** | High | Typo retention rate drops below 85% on synthetic Audit split (W4) | Lower LM weight / increase character-level loss on symbolic & typo spans; prefer `InkHTR-10M` on short margin/symbolic crops | Use `InkHTR-10M` for symbolic/margin tags and fine-tuned `TrOCR` only on long English prose paragraphs. |
| **4. `RealSTEM-Notes-500` collection/annotation takes longer than planned** | Medium | <250 annotated pages by end of W6 | Start collection in W2 across campus STEM peers; pre-label with Track B Walking Skeleton + human adjudication; lock a rigorous `RealSTEM-Notes-250` v1.0 ($\kappa \ge 0.85$) if needed before scaling to 500 | Never compromise writer-disjointness or IAA ($\kappa \ge 0.85$) just to inflate page count—250 verified writer-disjoint pages beat 1,000 noisy leaked pages. |
| **5. `YOLOv11` `AGPL-3.0` blocks downstream MIT/Apache-2.0 NGO adoption** | High (if ignored) | Legal/licensing check in W1 | Keep Track A (`InkDet-FPN-14M`) 100% MIT/Apache-2.0 and include Apache-2.0 `RT-DETR` in Track B | Isolate `YOLOv11` strictly as a research benchmark script outside core runtime packages. |

---

## 9. Exhaustive 28-Question Professor, Research-Scientist & Senior-Engineer Interrogation Bank

### Round A: Scientific Framing, Dual-Track Choice & Zero-Hype Honesty (Q1–Q5)

1. **Q1: *"Why run BOTH a from-scratch ~50M track AND a fine-tuned pretrained track instead of picking one?"***
   - *Testing:* Research methodology & engineering pragmatism.
   - *Answer:* "Because without both, you cannot separate **architectural inductive bias** from **pretraining scale**. Track B (fine-tuned `UVDoc`/`RT-DETR`/`Uni-MuMER`/`TrOCR`/`Qwen2.5-VL-7B`) gives us a strong working system early and tests what pretrained foundation models can actually achieve when properly adapted—not strawman zero-shot prompts. Track A tests whether compact ~50M domain-specific inductive biases (Stride-4 `P2`, `clDice`, `PosFormer` `"C"`, `GATv2`) can match or surpass 7B models on topology and latency under `<2.2 GB` VRAM. Putting both behind one `NoteGraph` contract turns an opinion into an empirical finding."

2. **Q2: *"What is actually built and verified today versus what is still a research proposal?"***
   - *Testing:* Honesty and zero-BS credibility.
   - *Answer:* "Today we have empirically verified three concrete things: (1) live `speech-rule-engine@5.0.0-rc.5` behavior on `<menclose notation='updiagonalstrike'>` and `<mover>` `updiagonalarrow`, identifying the exact `toEnriched()` vs. `toSpeech()` gap our `IntentToSREAdapter` bridges; (2) live DOM/markup forensics across your official STEM example pages revealing real notation defects (`Joule (J) = N.m`, `90^{o}`, `\because`, missing `alt`); and (3) a complete mathematical and systems blueprint for both tracks. The neural checkpoints and `RealSTEM-Notes-500` are **not** built yet—those are the exact deliverables we will engineer and measure transparently over the 12-week plan."

3. **Q3: *"Why not just fine-tune `Qwen2.5-VL-7B` end-to-end to emit HTML5 + MathML directly from the image?"***
   - *Testing:* Understanding of neuro-symbolic boundaries.
   - *Answer:* "Two hard failure modes: First, end-to-end image-to-HTML generation still suffers from ViT patch fragmentation on 1–2 px crossing curved arrows and has no guarantee that an arrow targets the right `<mrow>` ID or emits valid WCAG 2.2 AA markup without subtle silent hallucinations. Second, coupling perception and compilation makes debugging impossible. Separating neural perception (`Track A` or `Track B`) from deterministic geometry (`CurvatureTracer`, RANSAC) and deterministic compilation (`NoteGraph` $\to$ `lxml` + `SRE 5.0`) guarantees structural validity and lets us ablate every error source."

4. **Q4: *"Suppose Track B fine-tuning beats Track A on 4 out of 6 modules. Is your project a failure?"***
   - *Testing:* Research maturity vs. confirmation bias.
   - *Answer:* "Not at all—that would be a valuable publishable result! Discovering *precisely* which sub-problems require compact specialist inductive bias (e.g., Stride-4 arrow keypoints, medial-axis topology, `<5 ms` graph reasoning) and which genuinely benefit from large-scale pretraining (e.g., extreme cursive HTR or out-of-domain HMER) directly informs how the accessibility community builds deployable systems—and immediately gives us **Track C Hybrid** via our pluggable `NoteGraph` contract."

5. **Q5: *"How do you avoid over-promising to blind students when handwriting is genuinely messy?"***
   - *Testing:* Ethics and production reliability in assistive tech.
   - *Answer:* "By treating **calibrated abstention** as a first-class accessibility feature. Using Hungarian assignment cost margins, HMER sequence entropy, and conformal/temperature-calibrated relation probabilities on the real validation split, low-confidence links or equations are explicitly flagged (`data-confidence='low'`) with a concise ARIA cue rather than silently presenting a hallucinated formula as ground truth."

---

### Round B: Track A From-Scratch Math, CV & Graph Theory (Q6–Q11)

6. **Q6: *"How does `RuledLineEraser` avoid erasing horizontal `\frac` bars or `=` signs?"***
   - *Answer:* "Two independent mathematical protections: First, our Ordering Theorem runs Stage 1 dewarping *before* FFT so ruled lines collapse onto discrete periodic harmonics $(0, \pm k H/\Delta y)$, where narrow Gaussian comb notches suppress periodic paper lines while leaving continuous aperiodic spectra of finite `\frac`/`=` bars intact. Second, CIELAB chrominance-contrast gating drives rule-likelihood $M_{\text{rule}} \approx 0$ on dark high-contrast pen strokes so `\frac` bars pass through unmodified."

7. **Q7: *"Why Stride-4 `InkDet-FPN-14M` with `clDice`, Adaptive Wing, and Associative Embedding?"***
   - *Answer:* "Standard COCO Stride-8 `P3` feature maps collapse 8–14 px carets (`^`) and arrowhead barbs; mutually exclusive softmax suppresses overlapping slash+equation regions; standard MSE blurs keypoint peaks. Stride-4 `P2`–`P5` + 12-channel sigmoid/`clDice` + Adaptive Wing `(tail, head)` tips + Associative Embedding Pull/Push + Kendall homoscedastic loss balancing addresses all four failure modes in one 14M MIT/Apache-2.0 pass."

8. **Q8: *"How does `CurvatureTracer` survive $90^\circ$ elbow arrows, $<20^\circ$ grazing crossings, and 10 px pen lifts?"***
   - *Answer:* "After Zhang-Suen thinning, EDT spur pruning (shielding arrowhead V-barbs), and brotherhood Double-Y super-junction merging, lifting to the directed line-graph $\mathcal{L}(G)$ scores every junction transition with Euler's Elastica bending + width + ink-color energy. Solving **global Hungarian bipartite assignment** fused with Associative Embedding distance prevents crossing swaps on both $90^\circ$ elbows and grazing intersections (swapping forces an unphysical hairpin turn), while structure-tensor bridging ($\le 8\text{ px}$) + penalized collinear jump edges handle pen lifts."

9. **Q9: *"Why train a supervised visible-token BBox head inside `InkHMER-12M` instead of thresholding cross-attention?"***
   - *Answer:* "Cross-attention peaks drift on disjoint symbols (`=`, `i`, `\div`) and merge touching cursive pairs (`ut`). Because `MathWriting` provides exact online stroke-to-symbol unions, directly supervising leaf BBoxes ($\mathcal{L}_{\text{L1}} + \mathcal{L}_{\text{GIoU}}$) alongside `CoMER` ARM, zero-inference-cost `PosFormer` Forest (extended with `"C"` branch), and `TAMER` parent-child reranking gives tight, deterministic leaf boxes that propagate bottom-up to every `<mrow>`."

10. **Q10: *"Why `GATv2` inside `NoteGAT-4M`, and how do you handle 2-column reading order?"***
    - *Answer:* "Original `GAT` computes static attention independent of query node $i$ (Brody et al., ICLR 2022); `GATv2` applies shared projections before `LeakyReLU` and $\mathbf{a}^\top$ after, enabling true dynamic attention conditioned on edge geometry (8-sector `DocGraphLM` D-LoS, Elastica energy, $h_{\text{eq}}$-normalized distance, ink color, soft algebraic symmetry). A dedicated pairwise edge head $P_{\text{next}}(u \to v)$ over primary flow nodes $\mathcal{V}_{\text{flow}}$ (excluding anchored margin satellites) linearizes 2-column layouts cleanly via Kahn's Topological Sort."

11. **Q11: *"Isn't algebraic cancellation symmetry brittle if `InkHMER` misreads one cancelled variable?"***
    - *Answer:* "It is a soft continuous edge feature—never a brittle hard rule—fused with $30^\circ\text{–}70^\circ$ single-slash stroke kinematics and AST node type, so visual geometry rescues noisy OCR. Ablation `A2` isolates its exact quantitative impact."

---

### Round C: Track B Fine-Tuning, LoRA/QLoRA, SoM & Hybrid Trade-Offs (Q12–Q16)

12. **Q12: *"How do you fine-tune `Qwen2.5-VL-7B` on a single 24 GB GPU without overfitting or breaking JSON outputs?"***
    - *Testing:* Real Senior ML Engineer LoRA/QLoRA & inference craftsmanship.
    - *Answer:* "We use 4-bit NF4 QLoRA (`bf16` compute, `r=16`, `alpha=32`, targeting attention + FFN + vision projector) with capped dynamic pixel budgets (`max_pixels = 1280 * 28 * 28`) and Set-of-Marks numbered region overlays so the VLM classifies structured relations rather than regressing raw pixels. At inference, we serve with `vLLM` FSM-constrained decoding (`Outlines`/`xgrammar`) bound directly to the `NoteGraph` Pydantic schema so malformed JSON cannot occur, and evaluate strictly on writer-disjoint real notes to catch overfitting."

13. **Q13: *"Fine-tuning `TrOCR` on margin notes can cause its RoBERTa decoder to 'autocorrect' spelling mistakes and mangled STEM shorthand like `u=0`. How do you handle that?"***
    - *Testing:* Subtle real-world HTR engineering pitfall.
    - *Answer:* "Exactly—pretrained English LM decoders aggressively autocorrect `"accelerashun"` into `"acceleration"`, erasing Audit-Mode diffs, or rewrite `=> const` into prose. In Track B we track **Symbolic Token Exact Match** and **Literal Typo Retention Rate** explicitly during LoRA fine-tuning and upweight loss on symbolic/typo spans; in Track A (`InkHTR-10M`), we avoid the problem architecturally via a compact 110-char STEM vocab + hybrid CTC-Attention and mask offline `TrOCR` distillation OFF on symbolic and typo regions."

14. **Q14: *"If you fine-tune a pretrained HMER model like `Uni-MuMER` in Track B, how do you still get pixel-exact `<mrow>` bounding boxes for arrow anchoring?"***
    - *Testing:* Bridging Track B to sub-expression accessibility.
    - *Answer:* "We attach a lightweight supervised visible-token BBox adapter head trained on `MathWriting` stroke-union boxes (or align predicted tokens via visual cross-attention + connected-component Hungarian matching on the cropped equation as a fallback), then run the exact same bottom-up AST union and Cone LCA matcher. That lets us compare Track A vs. Track B fairly on AST Anchor Accuracy, not just raw LaTeX ExpRate."

15. **Q15: *"Why bother mentioning `RT-DETR` alongside `YOLOv11` in Track B?"***
    - *Testing:* Real-world open-source & industry licensing awareness.
    - *Answer:* "Because Ultralytics `YOLOv11` is released under `AGPL-3.0`, which creates licensing friction for downstream MathJax/university/NGO/commercial accessibility tools. Including Apache-2.0 `RT-DETR` in Track B alongside `YOLOv11` ensures both our From-Scratch Track A and our Fine-Tuned Track B have a clean, permissively licensed deployment option."

16. **Q16: *"How does a Confidence-Routed Track C Hybrid work in production?"***
    - *Testing:* Practical ML systems architecture.
    - *Answer:* "Every page runs Track A first (`<1 s` GPU, `<2.2 GB` VRAM). Only crops whose `InkHMER`/`InkHTR` token entropy exceeds threshold $\tau_H$ or relation edges whose `NoteGAT` calibrated margin falls below $\tau_G$ are routed selectively to Track B fine-tuned `Uni-MuMER`/`Qwen2.5-VL`. That preserves fast edge latency on clean regions while tapping 7B semantic priors strictly where needed."

---

### Round D: Prof. Volker Sorge's Ecosystem — SRE 5.0, MathJax, MathML 4, DIAGcess & Blind UX (Q17–Q21)

17. **Q17: *"(Sorge Special) Walk me through your live empirical finding on `speech-rule-engine 5.0.0-rc.5`."* **
    - *Answer:* "We ran Node tests directly against `speech-rule-engine@5.0.0-rc.5`. ClearSpeak natively voices `<menclose notation='updiagonalstrike'><mi>m</mi></menclose>` as `'crossed out m'`. On `\cancelto`, `<mover intent='reduces-to($term,$val)'><menclose notation='updiagonalarrow'><mrow arg='term'><mi>u</mi><mo>&#x2062;</mo><mi>t</mi></mrow></menclose><mn arg='val'>0</mn></mover>` preserves `intent`, `arg`, and `data-semantic-role='updiagonalarrow'` in `toEnriched()`, **but `toSpeech()` ignores the `intent` template**, speaking `'enclosed with diagonal arrow u t with 0 above'`. Our compiler therefore emits standard W3C MathML 4 `intent`+`arg` for `MathCAT`/future compliance **and** registers a compact `IntentToSREAdapter` `SpeechRuleStore` rule matching `overscore[@role='updiagonalarrow']` so SRE speaks `'u t reduces to 0'` cleanly today."

18. **Q18: *"(Sorge Special) `MathWriting`'s normalizer collapses `\binom{n}{r}` and strips `\sin`. How do both tracks prevent breaking SRE?"***
    - *Answer:* "Both Track A and Track B share the exact same **4 `MathWriting` normalizer overrides** applied prior to dataset tokenization: restoring `\binom{n}{r}` / `${}^n C_r`, restoring `\sin`/`\cos`/`\log` with `&#x2061;` (*ApplyFunction*) and `&#x2062;` (*InvisibleTimes*), preserving `\vec`/`\hat`/`\mathcal`, and introducing native `\cancel`/`\cancelto` tokens."

19. **Q19: *"(Sorge Special) How do you prevent verbal overload while still preserving editorial edits and margin notes?"***
    - *Answer:* "Strict Progressive Disclosure: **Clean Study Mode (default)** keeps `<del>` silent, splices caret `<ins>` inline at the exact word-gap midpoint, and gives only a brief SRE cue on anchored `<mrow>` terms—letting the reader press `Alt+A` to inspect `<aside role='note'>` and `Alt+Backspace` to snap focus back into MathJax Math Explorer. Pressing **`Alt+M`** enters **Audit Mode** to voice `<del>` and `<ins>` diffs explicitly. We evaluate cognitive load directly via within-subjects **NASA-TLX**, keystroke counts, and a 5-question relational comprehension quiz."

20. **Q20: *"What happens when an arrow points ambiguously between `u` and `t` inside $ut$?"***
    - *Answer:* "Scale-normalized Cone LCA promotes any sibling leaf tie ($|\text{Score}(n_1) - \text{Score}(n_2)| < \tau_{\text{tie}}$) deterministically up to their Lowest Common Ancestor `<mrow>` (`u t`), matching our human annotation rubric."

21. **Q21: *"How does `SketchDeRenderer` handle unseen diagrams outside FBDs, circuits, and 2D plots?"***
    - *Answer:* "Stages A–C (label separation, Zhang-Suen + RDP + corner split, multi-model RANSAC + BIC) are 100% domain-agnostic. Unseen sketches still produce a decluttered parametric SVG, a Level 0/1 spatial-quadrant `DIAGcess` navigation tree, and a BANA-compliant (`≥1.5pt`, `≥3mm`, `Liblouis` Braille) tactile SVG—graceful degradation with zero fake semantic guesses."

---

### Round E: Production ML Systems, Data Hygiene & MLOps (Q22–Q25)

22. **Q22: *"How do you prevent synthetic shortcuts and writer leakage in evaluation?"***
    - *Answer:* "First, `STEM-NoteGraph-50K` injects hard-negative anti-shortcut slashes, 65% same-pen monochrome pages, bleed-through, and Indian Classmate double-margin paper. Second, `RealSTEM-Notes-500` is split strictly by hashed `writer_id` (`100` val / `400` locked blind test) with a 50-page double-annotated overlap requiring **Cohen's $\kappa \ge 0.85$** and $\ge 95\%$ AST agreement. Zero synthetic numbers are ever reported as real-world performance."

23. **Q23: *"How do you handle iPad/tablet vector PDFs, handwritten observation tables, and multi-page notes?"***
    - *Answer:* "`PyMuPDF` `page.get_drawings()` triggers a zero-noise Vector-Ink Fast Path on tablet PDFs. Detected `table` blocks recover grid dividers via ink lines + projection valleys and compile strict WCAG `<table scope='col'>` / `<th scope='row'>` markup. Multi-page `P.T.O.` / equation-tag continuations link sequentially inside `NoteGraph`."

24. **Q24: *"What automated CI checks protect your pipeline from silent regressions during model swaps?"***
    - *Answer:* "Four automated gates on every PR: (1) `Pydantic v2` schema + `lxml` MathML/ARIA invariant tests, (2) live Node `SRE 5.0` speech assertion suite, (3) `Playwright` + `axe-core` enforcing `0` WCAG 2.2 AA violations on 10 golden adversarial pages, and (4) ONNX FP16/INT8 export drift verification (`<0.5%` metric drop) + P50/P95 latency logging."

25. **Q25: *"Why include optional `VoiceStudio` (`OmniVoice`) and `OpenWhispr` if NVDA/VoiceOver already exist?"***
    - *Answer:* "NVDA, JAWS, and VoiceOver remain the primary first-class targets via standards-compliant HTML5 + MathML 4 + SRE. `VoiceStudio` (`OmniVoice`, 646 languages, local `:3900`) + `OpenWhispr` are strictly an optional web-reader extension solving long-session robotic fatigue, Indian Hindi/Marathi/Telugu + English STEM code-switching, and synchronized character-timestamped karaoke highlighting—speaking *only* deterministic verified SRE strings."

---

### Round F: Apprenticeship Feasibility, Ownership & Open-Source Impact (Q26–Q28)

26. **Q26: *"Is a dual-track 12-week plan realistic for one apprentice on a single 24 GB GPU?"***
    - *Answer:* "Yes, because the schedule is strictly de-risked by **Walking Skeleton First**: W1 builds the deterministic compiler + `SRE 5.0` adapter; W2 ships a working end-to-end pipeline via Track B zero-shot wrappers; W3–4 builds the data engine and Track B fine-tuned baselines; W5–10 swaps in decoupled `2M`–`14M` Track A modules (each training in 2–48h in `bf16`, totaling ~4–6 GPU days). Every single week leaves a working, testable artifact—even if one module takes extra tuning, the end-to-end system never breaks."

27. **Q27: *"What concrete open-source contributions will survive after the apprenticeship ends?"***
    - *Answer:* "Four durable artifacts: (1) an upstream `SRE 5.0` `IntentToSREAdapter` PR for `\cancelto` (`updiagonalarrow`) and real-world physics unit/degree defects, (2) the permissive `NoteGraph` deterministic compiler package (`HTML5` + `MathML 4` + `DIAGcess` + `BANA`/`Liblouis`), (3) reproducible Track A (~50M) + Track B (Fine-Tuned) training/eval pipelines under one `make eval` benchmark, and (4) open release of `STEM-NoteGraph-50K` and writer-disjoint `RealSTEM-Notes-500`."

28. **Q28: *"How do you verify you actually understand these architectures from first principles rather than pasting paper names?"***
    - *Answer:* "Every subsystem traces back to its foundational paper lineage (cataloged in our standalone [2013–2026 Master Research Papers Reference](file:///Volumes/Work/Remote%20Work/Reseach%20Project/master_research_papers_reference_2013_2026_projects_1_2_4.md)) and starts with a minimal overfit-1-batch PyTorch implementation before scaling—whether deriving why `GATv2` fixes static attention, why `Adaptive Wing` shifts curvature $\alpha - y$ near $y=1$, why `64×4` asymmetric stride prevents CTC blank collapse, or why `Dewarp` must mathematically precede 2D FFT comb notching."

---

## 10. Pre-Pitch Preparation Checklist (Research Scientist + Senior Engineer Edition)

- [ ] **Truthfulness Audit:** Confirm every slide clearly labels **Verified Facts Today** vs. **Research Hypotheses / Target SLAs**—zero fabricated accuracy claims.
- [ ] **Run Live `SRE 5.0` Verification Script:** Be ready to show `<menclose notation="updiagonalstrike">` vs. `<mover>` `updiagonalarrow` in live Node output if Prof. Sorge asks.
- [ ] **Optional 3–5 Day Honest PoC Ready:** If time permits before the interview, bring (1) the working `NoteGraph` $\to$ HTML5/`SRE 5.0`/`DIAGcess` compiler on one hand-authored Physics page (`0` `axe-core` errors) and (2) the real OpenCV `RuledLineEraser` + NetworkX `CurvatureTracer` notebook on 2 smartphone photos.
- [ ] **Dual-Track Fluency:** Be equally crisp explaining **Track A** (Stride-4 `InkDet-FPN`, `CurvatureTracer`, `InkHMER-12M`, `InkHTR-10M`, `NoteGAT-4M`, `Stroke-GNN-2M`) AND **Track B** (fine-tuned `UVDoc`, Apache-2.0 `RT-DETR` vs. `YOLOv11`, `Uni-MuMER`+BBox adapter, STEM-safe `TrOCR` LoRA, `Qwen2.5-VL-7B` QLoRA + `vLLM` guided JSON).
- [ ] **Study From-Scratch Lineages:** Review [master_research_papers_reference_2013_2026_projects_1_2_4.md](file:///Volumes/Work/Remote%20Work/Reseach%20Project/master_research_papers_reference_2013_2026_projects_1_2_4.md) Tier 1 & Tier 2 papers so you can derive any loss function or architectural choice cleanly on a whiteboard.
