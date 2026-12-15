The iamdpsingh/RW- repository contains a suite of STEM accessibility engineering blueprints aligned with Prof. Volker Sorge's ecosystem (**MathJax**, **Speech Rule Engine (SRE)**, **W3C MathML 4 intent**, and **DIAGcess**). Alongside an interactive viewer/ app and SOTA literature notes, it defines four core projects—with **Project 4 (InkGraph-A11y)** as your primary build and **Projects 1 & 2** as focused side projects.  
\--- Wait—no horizontal rules\! Let's make sure I never emit \---\! Let's write cleanly using \#\# and \#\#\# headings.  
Actually, I am still inside my thought block. Let's now emit the final response with zero \--- lines.The iamdpsingh/RW- repository contains STEM accessibility engineering blueprints built around Prof. Volker Sorge's ecosystem (**MathJax**, **Speech Rule Engine (SRE)**, **W3C MathML 4 intent**, and **DIAGcess**). Alongside an interactive viewer/ app and SOTA literature notes, it specifies **Project 4 (InkGraph-A11y)** as a full spatial-semantic handwritten note compiler, plus **Project 1 (SciIntent-Client)** and **Project 2 (Pramana-STEM)** as companion projects.

## **Main Focus: Project 4 — InkGraph-A11y (Conversion of Handwritten Notes)**

InkGraph-A11y converts photographed or scanned handwritten STEM lecture notes into a structured **2D Pedagogical Spatial-Semantic Hypergraph (NoteGraph)** and compiles it into synchronized accessible HTML5 \+ MathML, interactive DIAGcess diagrams, and tactile Braille graphics.

### **Why Standard OCR & Frontier VLMs Fail Here**

Conventional handwriting recognition (TrOCR, Mathpix) and general VLMs flatten a page into linear Markdown \+ LaTeX, which destroys the visual markings that carry the actual pedagogy:

* **Sub-expression pointer arrows:** An arrow from a margin note (*"vanishes since $u=0$"*) pointing directly to $ut$ inside $s=ut+\frac{1}{2}a{t}^{2}$ gets detached and dumped paragraphs away, leaving a blind student with no idea which term vanishes.  
* **Long curved and intersecting arrows:** Vision Transformer patch tokenization fractures thin 1–2 px curved ink lines when an arrow snakes around equations or crosses another arrow, swapping (tail, head) endpoints.  
* **Cancellation slashes vs. editorial mistakes:** Crossing out \$\\cancel{m}\$ in \$\\cancel{m}gh \= \\frac{1}{2}\\cancel{m}v^2\$ is a mathematical derivation step, whereas scribbling out a misspelled word is an error. Standard OCR either deletes both silently or emits garbage.  
* **Caret insertions (^), grouping braces ({/}), and emphasis boxes:** Above-line insertions get read as separate preceding lines; multi-line curly braces (*"By Conservation of Momentum"*) and double-boxed final laws lose their structural scope.  
* **Freehand STEM sketches:** Free-body diagrams, circuits, coordinate plots, and organic mechanisms get dropped or reduced to a vague one-line caption instead of an inspectable diagram.

### **System Architecture**

SVG

### **Core Technical Pillars You Need to Master**

1. **Page Dewarping & Ruled-Line Erasure:** Smartphone photos have page curl, uneven shadows, and notebook grid/ruled lines. You estimate the page curl mesh (DocUNet/UVDoc), normalize illumination via morphological closing in CIELAB space, and strip ruled lines using HSV/LAB separation plus horizontal/vertical Fourier notch filtering—bridging intersections morphologically so thin arrows and fraction bars stay intact.  
2. **Dual-Stream Content vs. Meta-Ink Detection:** Instead of one monolithic OCR pass, YOLOv11m-Seg \+ YOLOv11m-Pose separates **Stream A (Content)**—prose lines, display/inline equations, margin notes, tables, and sketches—from **Stream B (Relational Meta-Ink)**—arrows (with explicit tail and head pose keypoints), carets (^), slashes, boxes/circles, curly braces, and reference symbols (\*, †, (1)).  
3. **Medial-Axis Skeleton Arrow Tracing:** To connect long, curving, or crossing arrows accurately, binarize the arrow mask and thin it via **Zhang-Suen skeletonization** (scikit-image) into a pixel graph (NetworkX). Run a curvature-continuous shortest-path search from ${K}_{tail}$ to ${K}_{head}$: at every junction, score outgoing branches by tangent alignment ($\cos \theta ={\hat{t}}_{in}\cdot {\hat{t}}_{out}$) and ink-width/color consistency. This recovers pixel-exact (source\_element, target\_pixel\_xy) coordinates down to a $20\times 20px$ variable before any VLM runs.  
   **Sub-Expression MathML AST Back-Projection & Slash Disambiguation:** Run symbol-grounded Handwritten Mathematical Expression Recognition (HMER) (TAMER / CoMER \+ VLM refinement) so every leaf (\<mi\>, \<mn\>, \<mo\>) and composite node (\<mfrac\>, \<msup\>, \<mrow\>) in the Presentation MathML AST carries a tight pixel bounding box $B(n)$. Bind each arrow endpoint ${P}_{dst}$ to the smallest enclosing AST node via Lowest-Common-Ancestor spatial matching:

   $${n}^{*}=\arg \min\limits_{n\in AST(E)}Area(B(n))subjecttod({P}_{dst},B(n))\leq \epsilon$$  
4.   
   Classify handwritten slashes into three distinct semantics:  
   * EDITORIAL\_DELETION: Dense scribble/horizontal strike over a typo $\rightarrow$ \<del\> (hidden in Clean Study Mode, audible in Audit Mode via Alt+M).  
   * MATHEMATICAL\_CANCELLATION: Clean single/double diagonal slash over cancelling factors $\rightarrow$ \<menclose notation="updiagonalstrike" intent="cancelled(\$1)"\> so SRE voices *"cancelled m"*.  
   * ASYMPTOTIC\_REDUCTION (\\cancelto): Diagonal arrow piercing a term and terminating at a value ($0,1,\infty$) $\rightarrow$ \<mover\>\<menclose notation="updiagonalarrow"\>n\*\</menclose\>\<mrow\>v\</mrow\>\</mover\> with intent="reduces-to(\$term, \$val)".  
5. **9-Class Pedagogical Ontology & NoteGraph Schema:** Overlay numbered bounding boxes onto the page (**Set-of-Marks / SoM prompting**) and ask a multimodal model (Qwen2.5-VL-7B or Gemini) to label each traced edge among 9 relations: EXPLAINS\_SUBTERM, STEP\_TRANSITION\_REASON, MATHEMATICAL\_CANCELLATION, ASYMPTOTIC\_REDUCTION, EDITORIAL\_DELETION/REPLACEMENT, CARET\_INSERTION, BRACE\_GROUPING, SYMBOLIC\_REFERENCE, and EMPHASIS\_ENCLOSURE. Serialize everything into a canonical NoteGraph JSON.  
6. **Three Synchronized Accessible Outputs:**  
   * **WCAG 2.2 AA HTML5 \+ Enriched MathML (MathJax \+ SRE):** Binds margin notes to exact MathML sub-trees via aria-details="margin\_note\_2". Pressing Alt+A jumps to \<aside role="note"\> and Alt+Backspace returns focus to that exact term inside the equation.  
   * DIAGcess **Interactive Diagram Explorer:** Vectorizes hand-drawn sketches (VTracer \+ primitive fitting) into clean SVG with semantic \<g id="..."\> groups paired with a DIAGcess multi-layered XML tree (Level 0 overview $\rightarrow$ Level 1 groups $\rightarrow$ Level 2 atomic elements) for keyboard navigation (↑/↓/←/→) and pitch sonification (O).  
   * **Tactile Graphics & Braille Package:** Exports decluttered B\&W SVGs meeting BANA tactile guidelines (stroke $\geq 1.5pt$, clearance $\geq 3mm$) with Nemeth/UEB Braille labels via Liblouis for Swell-Paper or ViewPlus embossers.

### **What to Read & Learn Before Coding**

| Domain | Key Papers, Datasets & Libraries | Why You Need It |
| :---- | :---- | :---- |
| **Handwritten Math (HMER)** | **MathWriting** (Google Research, 2024 — 230K human \+ 400K synthetic expressions); **TAMER** (AAAI 2025 — Tree-Aware Transformer); **CROHME** & **HME100K** | Gives you training data with stroke/symbol structure and shows how to decode 2D math into tree-structured ASTs rather than flat strings. |
| **Arrow & Diagram Detection** | **Arrow-RCNN** (Schäfer et al., ICDAR 2021); Ultralytics **YOLOv11-Seg/Pose**; scikit-image skeletonize & NetworkX | Teaches head/tail keypoint detection for handwritten arrows and graph-based path tracing across crossings. |
| **Document Cleanup & HTR** | **DocUNet** / **UVDoc** (dewarping); OpenCV CIELAB/Fourier filtering; **Surya** OCR & **TrOCR** | Handles real smartphone lighting, notebook curl, ruled-line removal, and messy prose/margin text. |
| **Accessible Math & Diagrams** | **DIAGcess** (Fitzpatrick & Sorge); **MathJax v3/v4** \+ **Speech Rule Engine (SRE)**; **W3C MathML 4 intent**; **Liblouis** | The exact accessibility standards your compiler outputs—especially DIAGcess's annotated SVG \+ XML navigation model. |
| **Multimodal Grounding** | **Set-of-Marks (SoM)** visual prompting; VTracer (raster-to-SVG) | Lets VLMs classify semantic relations reliably using your exact geometric IDs instead of hallucinating coordinates. |

### **Step-by-Step Build Roadmap (Research to Working Prototype)**

**1.Master the target output first:**Week 1 · Accessibility foundations.  
Set up a minimal HTML page with MathJax v4, Speech Rule Engine (SRE), and a sample DIAGcess SVG+XML diagram. Hand-craft one NoteGraph JSON and verify keyboard navigation (↓/→ inside Math Explorer, Alt+A to jump to a margin \<aside\>, and \<menclose notation="updiagonalstrike"\> speech output) with NVDA or VoiceOver before writing any ML code.

**2.Build the page cleanup and ruled-line eraser:**Week 2 · OpenCV \+ UVDoc.  
Implement perspective dewarping, CIELAB illumination normalization, and HSV/Fourier ruled-line removal in Python. Test on 10–15 real smartphone photos of lined-paper physics and calculus notes, verifying that thin curved arrows and fraction bars do not break at grid intersections.

**3.Generate the synthetic STEM-NoteGraph dataset:**Weeks 3–4 · Data engineering.  
Build a programmatic compositor that places real handwritten prose (IAM/GNHK), handwritten equations with symbol bounding boxes (MathWriting / CROHME), and sketch strokes onto ruled/grid paper textures, then overlays procedural Bézier arrows, carets, braces, slashes, and boxes with pixel-exact JSON ground truth (start with 2K–5K pages for fast iteration, scaling toward 45K).

**4.Train YOLOv11-Seg/Pose and build the skeleton tracer:**Weeks 5–6 · Meta-ink topology.  
Train YOLOv11m-Seg \+ YOLOv11m-Pose on your synthetic dataset to detect content blocks, meta-ink masks, and arrow (tail, head) keypoints. Implement the Zhang-Suen skeletonization \+ NetworkX curvature-continuous shortest-path tracer and benchmark long-arrow (\>300 px) endpoint accuracy against a pure VLM baseline.

**5.Wire up HMER, AST back-projection, and SoM relations:**Weeks 7–8 · Semantic graph.  
Run Surya/TrOCR on prose crops and TAMER/CoMER (or a math VLM with symbol-box alignment) on equation crops to emit Presentation MathML with per-node bounding boxes. Implement the LCA spatial matcher to bind arrow endpoints to exact \<mrow\>/\<mi\> nodes, then run Set-of-Marks prompting to classify the 9 pedagogical relations and distinguish cancellations from editorial deletions.

**6.Compile to HTML5, DIAGcess, and Tactile SVG \+ evaluate:**Weeks 9–10 · End-to-end demo.  
Write the NoteGraph compiler that outputs: (1) WCAG 2.2 AA HTML5 \+ MathML 4 intent with Study vs. Audit mode, (2) VTracer-cleaned SVG \+ DIAGcess XML for freehand sketches, and (3) BANA-compliant Tactile SVG \+ Liblouis .brf. Evaluate on a curated real-note test set (scaling toward RealSTEM-Notes-500) across mAP, arrow attribution F1 (target \>93% vs. \~58% pure VLM), AST anchor accuracy, and blind-user screen-reader testing.

## **Secondary Projects (For Free Time)**

### **Project 1: SciIntent-Client — AI Classification of Scientific Formulas**

* **The problem:** Screen readers (MathJax \+ SRE, NVDA \+ MathCAT) mispronounce domain-ambiguous notation when context is missing—reading LU (matrix factorization) as Lutetium, NO (geometry segment) as nitrogen monoxide, \[A\] (molar concentration vs. dimension vs. interval), ^n C\_r (combinatorics) as an isotope, or Joule (J) \= N.m as multiplied variables *"J times o times u times l times e"*.  
* **The architecture:** A zero-latency, **100% client-side** MathJax v3/v4 plugin (options.renderActions at priority 145, right before SRE at 150). It uses a two-tier browser cascade: **Tier 0/1** (\<0.2 ms, 350 KB WASM grammar \+ LightGBM) catches explicit mhchem and clear formulas, while **Tier 2** (2.5–5.5 ms, \~13.8 MB INT8 ONNX SciIntent-Tiny-14M in a Web Worker via onnxruntime-web WebGPU/WASM-SIMD) fuses the MathML AST, $\pm 24$ surrounding words, and a document-level Bayesian topic prior.  
* **Outputs & free-time learning value:** Predicts 6 coarse / 18 fine STEM domains plus sub-expression W3C MathML 4 intent tags (:chemical-formula, :yields, :unit, molar-concentration($1),degrees($base)). Great side project for learning **ONNX quantization, WebGPU/WASM browser ML, and MathJax extension internals**.

### **Project 2: Pramana-STEM — Automatic Proofreading of Indian Textbooks**

* **The problem:** Digitizing multilingual Indian state-board STEM textbooks (Telangana SCERT in Telugu/Hindi/Urdu/English and Maharashtra Balbharati in Marathi/Hindi/Gujarati/Kannada/etc.) into accessible HTML introduces errors of wildly unequal severity—dropping an exponent ($1{0}^{-19}\rightarrow 1{0}^{19}$) or flipping a Hindi *matra* (अवतल concave vs. उत्तल convex) breaks science, while a minor prose typo does not.  
* **The architecture:** A **5-agent LangGraph neuro-symbolic council** backed by **Split Conformal Risk Control** ($Risk={P}_{cal}(Error)\times Impact\times A11yMultiplier$):  
  1. Visual-DOM Cross-Modal Inspector (DocLayout-YOLO \+ Surya \+ 300 DPI PDF crop vs. MathJax SVG diff via VLM).  
  2. Indic Akshara & Legacy-Font Guard (detects Shree-Lipi/Kruti Dev/Anu Script mojibake \+ AI4Bharat IndicBERT v2 / MuRIL Akshara scoring).  
  3. Deterministic Science Verifier (latex2sympy2 \+ **SymPy** for algebra, **Pint** for physical dimensions, **chempy/RDKit** for chemical balance).  
  4. Accessibility & SRE Voicing Auditor (speech-rule-engine \+ axe-core).  
  5. Conformal Triage Engine routing \~65–75% of passages to **GREEN** (auto-accept at \$\\le 0.5\\%\$ critical risk), \~15–20% to **AMBER**, and \~8–12% to a keyboard-first **RED** 3-pane Next.js proofreader workbench.  
* **Free-time learning value:** Great for learning **LangGraph multi-agent orchestration, symbolic verification (SymPy/Pint/chempy), Indic NLP, and conformal prediction**.