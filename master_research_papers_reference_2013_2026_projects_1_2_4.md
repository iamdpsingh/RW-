# Master Research Papers Reference & Connected Lineages (2013–2026)

**Scope:** Connects your 6 core AI/ML milestone papers (**Word2Vec**, **Attention Is All You Need**, **GPT-1 + BERT**, **Scaling Laws + GPT-3**, **InstructGPT**, **Chain-of-Thought**) to the most important **2013–2026** research papers and their exact citation lineages—mapped directly to **Project 4 (`InkGraph-A11y` — Main Focus)**, **Project 1 (`SciIntent-Client`)**, and **Project 2 (`Pramana-STEM`)**.

## Part 1: Your 6 Core Milestone Papers & Their Connected Lineages (2013–2026)

| # | Milestone Paper (Year) | Core Breakthrough | Connected Descendant Lineage (2014–2026) | Direct Use in Projects 4, 1 & 2 |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Word2Vec** — Mikolov et al. (2013) | Dense distributed vector embeddings (CBOW / Skip-gram) capturing semantic geometry. | `GloVe` (2014) $\rightarrow$ `FastText` (2016) $\rightarrow$ `Subword BPE` (Sennrich et al., 2016) $\rightarrow$ `MathBERT` (2021) & `IndicBERT v2` (2023). | Teaches how tokens become geometry; motivates compact character/STEM-symbol vocabularies in `InkHTR-10M` (P4), STEM BPE in `SciIntent-Tiny-14M` (P1), and Indic Akshara embeddings (P2). |
| **2** | **Attention Is All You Need** — Vaswani et al. (2017) | Self-attention, multi-head attention, sinusoidal positional encoding, Transformer encoder-decoder. | `ViT` (2020) $\rightarrow$ `Swin` (2021) $\rightarrow$ `BTTR` (2021) $\rightarrow$ `CoMER` (2022) $\rightarrow$ `PosFormer` (2024) $\rightarrow$ `TAMER` (AAAI 2025). | **Backbone of Project 4's `InkHMER-12M`** (2D sinusoidal PosEnc + Coverage Transformer Decoder + TAM Encoder) and `InkHTR-10M` hybrid decoder. |
| **3** | **GPT-1 + BERT** — Radford et al. (2018); Devlin et al. (2018) | Pretraining + fine-tuning via Causal LM (GPT-1) and Bidirectional Masked LM (BERT). | `RoBERTa` (2019) $\rightarrow$ `MiniLM` (2020) $\rightarrow$ `DeBERTaV3` (2021) $\rightarrow$ `LayoutLMv3` (2022) $\rightarrow$ `DocGraphLM` (2024). | Powers **Project 1** (`MiniLM`/`DeBERTaV3` distilled to 14M), **Project 2** (`IndicBERT v2`/`MuRIL` masked pseudo-log-likelihood), and inspires **Project 4**'s `DocGraphLM` layout fusion. |
| **4** | **Scaling Laws + GPT-3** — Kaplan et al. (2020); Brown et al. (2020) | Power-law scaling of loss with parameters, data, and compute; in-context few-shot learning. | `Chinchilla Compute-Optimal Scaling` (Hoffmann et al., 2022) $\rightarrow$ `Hinton Knowledge Distillation` (2015) + `Sequence-Level KD` (Kim & Rush, 2016). | Explains **why Factor 1 (From-Scratch ~50M) beats brute-force 7B scaling** on constrained topology tasks: high data quality (`MathWriting` 630K + `STEM-NoteGraph-50K`) + distillation outperforms raw parameter bloat! |
| **5** | **InstructGPT** — Ouyang et al. (2022) | Supervised Fine-Tuning (SFT) + RLHF aligning models to follow complex user instructions. | `DPO` (Rafailov et al., 2023) $\rightarrow$ `LLaVA` (2023) $\rightarrow$ `Set-of-Mark Prompting` (Yang et al., 2023) $\rightarrow$ `Qwen2.5-VL` (2025) $\rightarrow$ `DeepSeek-R1 / RLVR` (2025). | Defines your **Factor 2 Open-Source VLM Baseline (`Qwen2.5-VL-7B` + SoM)** in Project 4 and the VLM visual diff agent in Project 2. |
| **6** | **Chain-of-Thought (CoT)** — Wei et al. (2022) | Step-by-step intermediate reasoning unlocks multi-step math and logic. | `Self-Consistency` (2022) $\rightarrow$ `ReAct` (Yao et al., ICLR 2023) $\rightarrow$ `PAL: Program-Aided LMs` (Gao et al., 2023) $\rightarrow$ `Tree of Thoughts` (2023). | Directly powers **Project 2**'s 5-Agent LangGraph Neuro-Symbolic Council (`ReAct` + SymPy/Pint/chempy tool verification) and motivates explicit multi-step derivation graphs in **Project 4**. |

## Part 2: Project 4 (`InkGraph-A11y` — Main Focus) Essential Papers & Lineages (2013–2026)

### Lineage 4A: Handwritten Mathematical Expression Recognition (HMER)
*Flow:* `DenseNet` (2017) $\rightarrow$ `WAP` (2017) $\rightarrow$ `BTTR` (2021) $\rightarrow$ `CAN` (2022) $\rightarrow$ `CoMER` (2022) $\rightarrow$ `MathWriting` (2024) $\rightarrow$ `PosFormer` (2024) $\rightarrow$ `TAMER` (2025) $\rightarrow$ `Uni-MuMER` (2025)

| Paper | Year | Key Contribution & Connected Link | Role in Project 4 |
| :--- | :---: | :--- | :--- |
| **DenseNet** (Huang et al., CVPR) | 2017 | Dense feature reuse across conv blocks; compact parameters, strong gradient flow. | Visual encoder backbone for `InkHMER-12M` (3 blocks, $D=16, k=24$). |
| **WAP** (Zhang et al., PR) | 2017 | First end-to-end 2D attention CNN-GRU for HMER (44.55% CROHME 16). | Historical root of modern HMER. |
| **BTTR** (Zhao et al., ICDAR) | 2021 | Replaced RNN with Bidirectionally Trained Transformer (L2R + R2L) to reduce drift. | Directly extends Vaswani (2017) to 2D math. |
| **CAN** (Li et al., ECCV) | 2022 | Counting-Aware Network adding auxiliary symbol-count supervision. | Proves auxiliary structural heads boost small from-scratch HMER models. |
| **CoMER** (Zhao & Gao, ECCV — [arXiv:2207.04410](https://arxiv.org/html/2207.04410v2)) | 2022 | Attention Refinement Module (ARM) fusing self- & cross-coverage (62.97% CROHME 19). | Core coverage-attention decoder for `InkHMER-12M`. |
| **MathWriting** (Gervais et al., Google — [arXiv:2404.10690](https://arxiv.org/abs/2404.10690)) | 2024 | 230K human + 400K synthetic expressions with normalized LaTeX & stroke boxes. | Primary training dataset + ground-truth symbol BBoxes for `InkHMER-12M`. |
| **PosFormer** (Guan et al. — [arXiv:2407.07764](https://arxiv.org/html/2407.07764v1)) | 2024 | Position Forest Coding (nested level + relative quadrant) with **zero inference cost** (64.97% CROHME 19). | Training-only structural regularizer inside `InkHMER-12M`. |
| **TAMER** (Zhu et al., AAAI — [arXiv:2408.08578](https://arxiv.org/abs/2408.08578)) | 2025 | Tree-Aware Module predicting $T \times T$ parent-child matrix + beam reranking (>92% bracket match). | Parent-child AST supervision & beam reranking for `InkHMER-12M`. |
| **Uni-MuMER** (2025) | 2025 | Unified multi-task fine-tuning of a VLM for HMER (77.94% CROHME 16). | Factor 2 Open-Source VLM ceiling baseline. |

### Lineage 4B: Dual-Stream Detection, Keypoints, Topological Losses & Arrow Parsing
*Flow:* `FPN` (2017) $\rightarrow$ `Associative Embedding` (2017) $\rightarrow$ `Homoscedastic Uncertainty` (2018) $\rightarrow$ `CenterNet` (2019) $\rightarrow$ `Adaptive Wing` (2019) $\rightarrow$ `clDice` (2021) $\rightarrow$ `Arrow-RCNN` (2021) $\rightarrow$ `Flowmind2Digital` (2024) $\rightarrow$ `Arrowhead-Centric Triplet Recovery` (EMNLP 2026)

| Paper | Year | Key Contribution & Connected Link | Role in Project 4 |
| :--- | :---: | :--- | :--- |
| **Feature Pyramid Networks (FPN)** (Lin et al., CVPR) | 2017 | Multi-scale top-down + lateral pyramid resolving tiny objects with global context. | `P2`–`P5` stride-4 architecture of `InkDet-FPN-14M`. |
| **Associative Embedding** (Newell et al., NeurIPS) | 2017 | Pull/push tag embeddings grouping detected keypoints belonging to the same instance. | Pairs crossing arrow `(tail, head)` keypoints inside `InkDet-FPN-14M`. |
| **Multi-Task Learning Using Uncertainty** (Kendall et al., CVPR) | 2018 | Learnable homoscedastic log-variances balancing heterogeneous task losses. | Balances all 5 losses in `InkDet-FPN-14M` automatically. |
| **Objects as Points (CenterNet)** (Zhou et al., arXiv) | 2019 | Anchor-free center heatmap + penalty-reduced focal loss + offset/size regression. | Handles extreme aspect ratios (20:1 prose lines, 1:15 braces) cleanly. |
| **Adaptive Wing Loss** (Wang et al., ICCV) | 2019 | Adapts loss curvature near foreground peaks vs. flat background. | Gives sub-pixel precision on arrow `K_head` / `K_tail` tips. |
| **clDice (Centerline Dice)** (Shit et al., CVPR) | 2021 | Differentiable soft-skeleton topological loss for thin tubular/linear structures. | Prevents 1-pixel breaks in thin arrow/slash masks before thinning. |
| **Arrow-RCNN** (Schäfer et al., ICDAR) | 2021 | Faster R-CNN detecting diagram symbols + arrow head/tail keypoints. | Classical diagram-arrow baseline surpassed by `CurvatureTracer`. |
| **Flowmind2Digital** (Liu et al.) & **Arrowhead-Centric Extraction** (EMNLP) | 2024 / 2026 | Hand-drawn flowchart/mindmap benchmarks (`hdFlowmind`) and arrowhead-anchored triplet extraction. | Closest diagram-parsing related work for your paper's Section 2. |

### Lineage 4C: Document Dewarping, Handwriting in the Wild & Skeleton Recovery
*Flow:* `Zhang-Suen` (1984) $\rightarrow$ `DocUNet` (2018) $\rightarrow$ `GNHK` (2021) $\rightarrow$ `TrOCR` (2021) $\rightarrow$ `UVDoc` (2023) $\rightarrow$ `Writing Order Recovery` (2024)

| Paper | Year | Key Contribution & Connected Link | Role in Project 4 |
| :--- | :---: | :--- | :--- |
| **DocUNet** (Ma et al., CVPR) | 2018 | Stacked U-Nets for single-image document unwarping. | Origin of deep document dewarping. |
| **GNHK** (Lee et al., ICDAR — [GitHub CC-BY-4.0](https://github.com/GoodNotes/GNHK-dataset)) | 2021 | Unconstrained smartphone camera-captured English handwriting in the wild. | Core real-world training corpus for `InkHTR-10M`. |
| **TrOCR** (Li et al., AAAI 2023 / arXiv 2021) | 2021 | Pretrained Vision Transformer + RoBERTa encoder-decoder for OCR/HTR (334M). | Factor 2 baseline & offline pseudo-labeling teacher for `InkHTR-10M`. |
| **UVDoc** (Verhoeven et al., SIGGRAPH Asia — [arXiv:2302.02887](https://arxiv.org/html/2302.02887v2)) | 2023 | Compact 8M CNN predicting coupled `45×31` 2D unwarp + 3D mesh + 20K UV dataset. | Direct blueprint for from-scratch `DewarpNet-8M` on spiral notebooks. |
| **Writing Order Recovery in Complex Handwriting** ([arXiv:2406.03194](https://arxiv.org/pdf/2406.03194)) | 2024 | Brotherhood junction-cluster merging + weighted angle/curvature branch pairing. | Theoretical backbone of `CurvatureTracer` across Double-Y crossings. |

### Lineage 4D: Document Graph Neural Networks & Multimodal Grounding
*Flow:* `GAT` (2018) $\rightarrow$ `GATv2` (2022) $\rightarrow$ `LayoutLMv3` (2022) $\rightarrow$ `Set-of-Mark` (2023) $\rightarrow$ `DocGraphLM` (2024) $\rightarrow$ `Qwen2.5-VL` (2025)

| Paper | Year | Key Contribution & Connected Link | Role in Project 4 |
| :--- | :---: | :--- | :--- |
| **GAT** (Veličković et al., ICLR) $\rightarrow$ **GATv2** (Brody et al., ICLR — [arXiv:2105.14491](https://arxiv.org/html/2105.14491v3)) | 2018 $\rightarrow$ 2022 | Proved GAT is static attention; fixed operation order for universal dynamic graph attention. | Core message-passing layer of `NoteGAT-4M` and `Stroke-GNN-2M`. |
| **Set-of-Mark (SoM) Prompting** (Yang et al. — [arXiv:2310.11441](https://arxiv.org/abs/2310.11441)) | 2023 | Overlaying numbered visual region IDs onto images to unlock VLM spatial grounding. | Used in your Factor 2 VLM relation baseline (B2). |
| **DocGraphLM** (Wang et al. — [arXiv:2401.02823](https://arxiv.org/html/2401.02823v1)) | 2024 | 8-sector Direction Line-of-Sight (D-LoS) graph + log-distance link prediction. | Constructs implicit spatial edges $\mathcal{E}_{\text{D-LoS}}$ inside `NoteGAT-4M`. |
| **Qwen2.5-VL Technical Report** (Bai et al. — [arXiv:2502.13923](https://arxiv.org/abs/2502.13923)) | 2025 | Dynamic-resolution open-weight VLM excelling at document/diagram parsing. | Primary Factor 2 Open-Source VLM baseline (B1 & B2). |

### Lineage 4E: STEM Accessibility Standards (Prof. Volker Sorge Ecosystem)
- **DIAGcess & Accessible Statistics Diagrams** (Fitzpatrick, Godfrey & Sorge, 2017 — [NIST Slides](https://www.nist.gov/document/volker-sorge-slidespdf)) — Annotated SVG + multi-layered XML navigation + sonification.
- **W3C MathML 4.0 & Author Intent** (W3C Math WG / Soiffer, Miller, Sorge, 2025–2026 — [arXiv:2407.06720](https://arxiv.org/html/2407.06720v2) · [W3C Spec](https://www.w3.org/TR/mathml4/)) — Semantic `intent` and `arg` attributes eliminating math speech ambiguity.

## Part 3: Project 1 (`SciIntent-Client`) Connected Papers (2015–2026)

*Flow:* `Knowledge Distillation` (2015) $\rightarrow$ `BERT` (2018) $\rightarrow$ `MiniLM` (2020) $\rightarrow$ `SupCon` (2020) $\rightarrow$ `MathBERT` (2021) $\rightarrow$ `DeBERTaV3` (2021) $\rightarrow$ `W3C MathML 4 Intent` (2025–2026)

| Paper | Year | Relevance to Project 1 (`SciIntent-Client`) |
| :--- | :---: | :--- |
| **Distilling the Knowledge in a Neural Network** (Hinton et al.) | 2015 | KL-divergence distillation ($T=2.0$) compressing teacher into 13.8 MB INT8 ONNX `SciIntent-Tiny-14M`. |
| **MiniLM** (Wang et al., NeurIPS) & **DeBERTaV3** (He et al., ICLR 2023) | 2020 / 2021 | Compact 6-layer (`L6-H384`) disentangled-attention backbones running in 2.5–5.5 ms in browser WASM/WebGPU. |
| **Supervised Contrastive Learning (SupCon)** (Khosla et al., NeurIPS) | 2020 | Powers $\mathcal{L}_{\text{SupCon-Homograph}}$ separating `LU` (Math) vs. `Lu` (Chem) and `NO` (Geom) vs. `NO` (Chem). |
| **MathBERT** (Peng et al., arXiv) | 2021 | Pretraining BERT jointly on mathematical formulas, AST operator trees, and surrounding prose context. |

## Part 4: Project 2 (`Pramana-STEM`) Connected Papers (2021–2026)

*Flow:* `BERT` (2018) $\rightarrow$ `MuRIL` (2021) $\rightarrow$ `IndicBERT v2` (2023) + `CoT` (2022) $\rightarrow$ `ReAct` (2023) & `PAL` (2023) + `Conformal Risk Control` (ICLR 2024)

| Paper | Year | Relevance to Project 2 (`Pramana-STEM`) |
| :--- | :---: | :--- |
| **MuRIL** (Khanuja et al., Google) & **IndicBERT v2** (AI4Bharat, ACL) | 2021 / 2023 | Multilingual Indian language models powering Akshara-aware masked pseudo-log-likelihood error scoring (Telugu, Marathi, Hindi, Urdu). |
| **ReAct** (Yao et al., ICLR) & **PAL: Program-Aided LMs** (Gao et al., ICML) | 2023 | Architectural foundation of the 5-Agent LangGraph Neuro-Symbolic Council calling deterministic `SymPy`, `Pint`, and `chempy`. |
| **Conformal Risk Control** (Angelopoulos et al., ICLR — [arXiv:2208.02814](https://arxiv.org/abs/2208.02814)) | 2024 | Distribution-free finite-sample guarantee bounding critical false-negative error rate $\le \alpha = 0.5\%$ for GREEN/AMBER/RED textbook triage. |

## Part 5: Master Reading Order (How to Study This 2013–2026 Map Efficiently)

1. **Tier 1 — Core Foundations (Your 6 Papers, Read First):** Word2Vec (2013) $\rightarrow$ Attention Is All You Need (2017) $\rightarrow$ BERT (2018) $\rightarrow$ Scaling Laws (2020) $\rightarrow$ InstructGPT (2022) $\rightarrow$ Chain-of-Thought (2022).
2. **Tier 2 — Project 4 Must-Reads (Read Deeply Next):** `CoMER` (2022) $\rightarrow$ `MathWriting` (2024) $\rightarrow$ `PosFormer` (2024) $\rightarrow$ `TAMER` (2025) $\rightarrow$ `UVDoc` (2023) $\rightarrow$ `CenterNet` (2019) + `Adaptive Wing` (2019) + `clDice` (2021) $\rightarrow$ `GATv2` (2022) + `DocGraphLM` (2024) $\rightarrow$ `W3C MathML 4 Intent` (2025) + `DIAGcess` (Sorge).
3. **Tier 3 — Baselines & Free-Time Side Projects (Projects 1 & 2):** `Set-of-Mark` (2023) $\rightarrow$ `Qwen2.5-VL` (2025) $\rightarrow$ `SupCon` (2020) + `MathBERT` (2021) (Project 1) $\rightarrow$ `Conformal Risk Control` (ICLR 2024) + `IndicBERT v2` (2023) (Project 2).
