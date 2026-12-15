# `InkGraph-A11y` (Project 4): Master AI/ML Research Scientist & Senior Engineer Build Plan (Complete Technical & MLOps Spec)

**Perspectives Unified:** AI/ML Research Scientist & Professor (hypothesis-driven rigor, ablations, publishability) + Senior AI/ML Systems Engineer (reproducibility, monorepo architecture, training recipes, MLOps, latency budgets, CI gates)  
**Dual-Factor Architecture:** **Factor 1 — 100% From-Scratch Specialist Pipeline (~50M Total Params)** vs. **Factor 2 — Open-Source Modular & 7B+ VLM Baselines**  
**Mode:** Pure Research & Engineering Planning (Zero Code)

## 1. Dual Mindset: How a Research Scientist & Senior Engineer Plan Together

| Dimension | AI/ML Research Scientist & Professor Lens | Senior AI/ML Engineer Lens |
| :--- | :--- | :--- |
| **Core Question** | *"Is our ~50M hypergraph approach scientifically novel, falsifiable, and superior to 7B VLMs?"* | *"Is every data shard, training loop, checkpoint, and inference stage deterministic, fast, and debuggable?"* |
| **Data Discipline** | Writer-disjoint real test splits (`RealSTEM-Notes-500`), Cohen's $\kappa \ge 0.85$, zero leakage. | Versioned immutable WebDataset shards, deterministic seeds, automated visual sanity checks. |
| **Model Strategy** | Custom losses (`clDice`, Adaptive Wing, PosFormer, TAM, `GATv2`), controlled ablations A1–A3. | Overfit-1-batch sanity gates, `bf16` mixed precision, NaN/CTC guards, <1.5 s/page target latency. |
| **Output Standard** | W3C MathML 4 `intent`, SRE, `DIAGcess`, BANA Tactile + blind UX crossover study. | Strict `Pydantic v2` schema contracts + automated Playwright `axe-core` WCAG 2.2 AA CI gate. |

## 2. Tech Stack Decision Matrix (Comparing Every Possible Option)

Instead of picking tools blindly, a senior engineer evaluates **Option A (Recommended)** against realistic alternatives:

| Layer | Recommended Choice (Primary) | Viable Alternatives | Why This Choice Wins for From-Scratch `InkGraph-A11y` |
| :--- | :--- | :--- | :--- |
| **Deep Learning Core** | **PyTorch 2.5+** (`torch.compile`, `bf16` AMP, native `grid_sample` & `CTCLoss`) | JAX / Flax; TensorFlow 2 | Best ecosystem for custom vision + Transformer + GNN + ONNX export; cleanest debugging for custom losses (`clDice`, Adaptive Wing). |
| **GNN Layer (`NoteGAT` & `Stroke-GNN`)** | **Pure PyTorch scatter/edge-softmax** (or **PyTorch Geometric `PyG`**) | DGL | Pure PyTorch removes heavy C++/CUDA wheel friction on Windows/Linux and gives 100% ownership of edge-conditioned `GATv2`; `PyG` is great for rapid prototyping. |
| **CV, Geometry & Graphs** | **OpenCV (`cv2`)** + **SciPy** (Hungarian, 2D FFT) + **scikit-image** (Zhang-Suen, EDT) + **NetworkX** + **Shapely** | Custom C++ / Rust bindings | Battle-tested numerical primitives for Stage 1 & `CurvatureTracer`; hot loops can be accelerated later with Numba/Cython if needed. |
| **Dataset Storage & I/O** | **WebDataset (`.tar` shards)** + **Parquet** (metadata/graphs) | Raw folders of PNGs; LMDB; HDF5 | Raw 50K PNG folders destroy SSD random I/O; WebDataset streams sequentially at max disk throughput and supports cloud/Colab streaming seamlessly. |
| **Augmentation & Compositing** | **Albumentations** + **Pillow / Cairo** | Kornia; torchvision only | Fast CPU/GPU photometric, optical blur, JPEG, and elastic stroke augmentations with synchronized mask & keypoint transforms! |
| **Experiment & Config Management** | **Hydra (OmegaConf)** + **Weights & Biases (`wandb`)** | MLflow; TensorBoard; raw `argparse` | Hydra prevents "config drift" across 6 models and ablations A1–A3; `wandb` logs visual overlays (predicted skeleton vs. GT) every epoch. |
| **Symbolic & Accessibility Stack** | **Custom LaTeX $\rightarrow$ MathML 4 compiler** + **`lxml`** + **SymPy** + **Node.js 20 (`MathJax v4`, `speech-rule-engine`, `DIAGcess.js`)** + **Liblouis** + **Playwright (`axe-core`)** | MathCAT (Rust/Python) as secondary verifier | Direct native alignment with Prof. Volker Sorge's stack; `lxml` validates XPath/ID bindings; `axe-core` automates WCAG 2.2 AA CI verification. |
| **Factor 2 Open-Source Baselines** | `UVDoc` + `YOLOv11m-Seg/Pose` + `Surya` + `TAMER`/`Uni-MuMER` + `Qwen2.5-VL-7B` (`vLLM`) + `TrOCR-large` (offline teacher) + `VTracer` | Closed cloud APIs (GPT-4o / Gemini) | Reproducible, open-weight scientific baselines with zero API-version drift across paper reviews. |
| **Export, Serving & Demo UI** | **ONNX Runtime (`FP16`/`INT8`)** + **FastAPI** + **Pydantic v2** + **Next.js / Tailwind** | TensorRT (for NVIDIA prod); Gradio (for quick MVP) | ONNX runs fast on both laptop CPU and GPU; FastAPI + Next.js cleanly renders side-by-side raw photo, neon skeleton overlay, SRE audio, and `DIAGcess` SVG. |

## 3. Production Monorepo Layout

Structure the repository so Factor 1 (From-Scratch), Factor 2 (Open-Source Baselines), Data, Compilers, and Evaluation stay cleanly isolated:

- `configs/` — Hydra YAML configs (`dewarp.yaml`, `inkdet.yaml`, `inkhmer.yaml`, `inkhtr.yaml`, `notegat.yaml`, `strokegnn.yaml`, `synth_50k.yaml`, `ablation_matrix.yaml`).
- `data_engine/` — Raw dataset adapters (`MathWriting`, `CROHME`, `IAM`, `GNHK`, `UVDoc`), `STEM-NoteGraph-50K` physical compositor, and `RealSTEM-Notes-500` schema/IAA validator.
- `models_scratch/` — Pure PyTorch models, custom loss functions, and pure-geometry algorithms (`dewarp_net`, `ruled_line_eraser`, `inkdet_fpn`, `curvature_tracer`, `ink_hmer`, `ink_htr`, `note_gat`, `sketch_derenderer`, `stroke_gnn`).
- `baselines_opensource/` — Isolated evaluation wrappers for B1 (`Qwen2.5-VL-7B`) and B2 (`UVDoc` + `YOLOv11` + `Surya` + `Uni-MuMER` + `VTracer`).
- `compilers/` — Deterministic `NoteGraph` $\rightarrow$ MathML 4 `intent` / WCAG 2.2 AA HTML5, `DIAGcess` SVG+XML, and BANA Tactile SVG + `Liblouis` `.brf`.
- `eval/` — Unified metric harness (ExpRate, >300 px Arrow F1, AST Anchor Acc, 9-Rel Macro-F1, Slash Confusion, $\sigma_y$ line straightness, `axe-core`) + blind UX study runner.
- `serving/` — ONNX export scripts, FastAPI async inference orchestrator, and interactive side-by-side demo workbench.
- `tests/` — Pytest unit tests for geometry, CTC feasibility, MathML `arg` validation, and 10 "golden" real-world regression pages.

## 4. Exact From-Scratch Training & Hyperparameter Recipes (All 6 Neural Modules)

Every neural module trains **independently** in `bf16` mixed precision on a single 24 GB GPU using deterministic seeds, cosine decay with linear warmup, and EMA weights where helpful:

| Module | Params | Input Shape | Optimizer & Peak LR | Schedule & Epochs | Batch / Precision | Primary Losses | Convergence Gate |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **`DewarpNet-8M`** | ~8M | `488 × 712 × 3` | AdamW (`3e-4`, wd `1e-4`) | Cosine (5% warmup), 60 ep | 16 / `bf16` | $L_1(G) + L_1(W) + L_1(\text{recon})$ | Horizontal straightness $\sigma_y$ beats printed `UVDoc` |
| **`InkDet-FPN-14M`** | ~14M | `1024 × 1440 × 3` | AdamW (`2e-4`, wd `1e-2`) | 2-Stage Curriculum (40% clean / 60% full), 50 ep | 4–8 (grad accum 16) / `bf16` | Kendall 5-loss: `Focal+Dice+clDice`, CenterNet Focal, Box L1+GIoU, AWing, AE Pull/Push | Keypoint Acc >95%, Meta-Ink mAP@50:95 >0.82 |
| **`InkHMER-12M`** | ~12M | Var-width `H=128` (scale aug `[0.7, 1.4]`) | AdamW (`3e-4`) or SGD (`0.08`, mom `0.9` per `CoMER`) | Cosine, 40–60 ep on `MathWriting`+`CROHME`+`\cancel` | 32–64 / `bf16` | $\mathcal{L}_{\text{seq}} + \mathcal{L}_{\text{nest}} + \mathcal{L}_{\text{relpos}} + \mathcal{L}_{\text{TAM}} + \mathcal{L}_{\text{bbox}}$ | ExpRate + >92% bracket match + BBox IoU >0.80 |
| **`InkHTR-10M`** | ~10M | Var-width `H=64` | AdamW (`3e-4`, grad clip `5.0`) | Length-curriculum Ep 1–3, Cosine 45 ep | 64 / `bf16` | $0.4\,\mathcal{L}_{\text{CTC}} + 0.6\,\mathcal{L}_{\text{CE}}$ (+ selective `TrOCR` KD) | Zero blank-collapse; WER/CER on `GNHK` + STEM symbols |
| **`NoteGAT-4M`** | ~4M | Page Graph (~30–150 nodes) | AdamW (`5e-4`, wd `1e-3`) | Cosine, 80 ep | 32 graphs / `fp32` | Focal CE (9 rel + `NO_REL`) + distance-weighted D-LoS + slash node loss | 9-Rel Macro-F1 >90%, Slash confusion cut >50% |
| **`Stroke-GNN-2M`** | ~2M | Sketch Graph (~10–50 prims) | AdamW (`5e-4`, wd `1e-3`) | Cosine, 80 ep | 64 graphs / `fp32` | Grouping BCE + Component CE + Label-Bind CE | >92% FBD/circuit component & netlist accuracy |

## 5. End-to-End Inference Latency & Memory Budget (Per 300 DPI Page)

| Pipeline Stage | Runtime Backend | Target Latency (Single 24 GB GPU) | Target Latency (Laptop CPU + ONNX) | Peak Memory |
| :--- | :--- | :---: | :---: | :---: |
| **Stage 1: `DewarpNet-8M` + `RuledLineEraser`** | ONNX FP16 / OpenCV+SciPy | ~45 ms + ~80 ms | ~180 ms + ~90 ms | ~350 MB |
| **Stage 2: `InkDet-FPN-14M` + `CurvatureTracer`** | ONNX FP16 + NetworkX/SciPy | ~65 ms + ~15 ms | ~450 ms + ~15 ms | ~600 MB |
| **Stage 3: `InkHMER-12M` (batched ~6 eqs) + `InkHTR-10M` (~15 lines)** | PyTorch / ONNX Batched | ~420 ms + ~90 ms | ~2,400 ms + ~250 ms | ~900 MB |
| **Stage 4: `NoteGAT-4M` + `SketchDeRenderer`/`Stroke-GNN-2M`** | PyTorch / ONNX + SciPy | ~5 ms + ~35 ms | ~12 ms + ~45 ms | ~200 MB |
| **Stage 5: `NoteGraphCompiler` (HTML5 + `DIAGcess` + Braille)** | Python `lxml` + `Liblouis` | ~25 ms | ~25 ms | ~100 MB |
| **End-to-End Total** | **Full `InkGraph-A11y` (~50M)** | **~0.78 sec / page (<1.5 s SLA)** | **~3.5 sec / page (<5 s SLA)** | **<2.2 GB VRAM** |

## 6. 12-Week Phased Research-to-Production Roadmap

| Phase | Weeks | Research Scientist Deliverables | Senior Engineer Deliverables | Mandatory Exit Gate |
| :--- | :---: | :--- | :--- | :--- |
| **0. Target First** | W1 | Lock `NoteGraph` ontology, MathML 4 `intent` table & `DIAGcess` XML spec. | Monorepo, Hydra, `wandb`, `Pydantic v2` schema, deterministic `NoteGraphCompiler`. | Hand-crafted Physics page passes NVDA/VoiceOver keyboard test & 0 `axe-core` errors. |
| **1. Data Engine** | W2–3 | Validate 4-axis sim-to-real physics & anti-shortcut 3-way slash balance. | `RuledLineEraser` + `STEM-NoteGraph-50K` WebDataset generator (2K smoke $\rightarrow$ 45K full). | 0 fractured `\frac` bars on 15 real phone photos; 50-page visual & label audit passed. |
| **2. Vision + Topology** | W4–5 | Benchmark `DewarpNet-8M`, `InkDet-FPN-14M`, and `CurvatureTracer` on crossing arrows. | Overfit-1-batch checks, full training, ONNX export, Hungarian + Cone LCA unit tests. | >95% arrow head/tail Acc; >90% >300 px crossing F1 on synthetic val. |
| **3. HMER + HTR** | W6–7 | Validate `\cancel`/`\cancelto` grammar, BBox IoU on disjoint symbols, CTC stability. | Train `InkHMER-12M` (`MathWriting`+`CROHME`) & `InkHTR-10M` (`IAM`+`GNHK`+`TrOCR` KD). | ExpRate & BBox IoU gates met; zero CTC blank-collapse; `u=0` preserved. |
| **4. Graphs + Sketches** | W8–9 | Run Ablations A1–A3 (no tracer, no symbolic slash guard, no BBox head). | Train `NoteGAT-4M` + `Stroke-GNN-2M`; wire full end-to-end pipeline + 10 golden regression tests. | >90% 9-Rel Macro-F1; >50% slash confusion drop; circuit netlists verified. |
| **5. Real Eval + UX** | W10–12 | Lock writer-disjoint `RealSTEM-Notes-500` ($\kappa \ge 0.85$); run B1/B2 VLM baselines + blind UX study. | FastAPI + ONNX serving + Next.js side-by-side demo workbench + paper tables/figures. | Full dual-factor ablation table + NASA-TLX & comprehension study complete. |

## 7. Senior-Engineer MLOps & Quality Gates (Non-Negotiable Habits)

1. **Overfit-on-1-Batch Gate (Before Every Full Run):** Never launch a 24-hour GPU job until your newly written PyTorch model drives loss to near-zero on a single 4-sample batch in 2 minutes—catches 90% of shape, mask, and loss-sign bugs instantly.
2. **Golden 10-Page Regression Suite:** Maintain 10 real smartphone-photographed STEM pages (including the signature Physics competition note) and automatically re-render visual overlays (dewarped page, skeleton trace, AST boxes, HTML5 output) on every major checkpoint.
3. **Training Stability Guards:** Enforce `zero_infinity=True` and $T' \ge 2L+1$ assertion on `CTCLoss`, clamp Kendall homoscedastic log-variances $s_i \in [-4, 4]$, clip global grad norms at `5.0`, and log per-loss-component norms in `wandb`.
4. **Automated Accessibility CI:** Every compiled `NoteGraph` output must pass strict `lxml` `arg`-reference validation, SRE speech generation without fallback errors, and headless Playwright `axe-core` WCAG 2.2 AA checks.