# AI New-Arrivals Radar 2026-12-04

> Sources: newly created GitHub repos · Hugging Face Daily Papers · Hugging Face trending models · lab blogs | Generated: 2026-12-04 23:06
>
> 🆕 = never seen before by the radar or any past digest. Growth is measured between snapshots; ≈ means estimated as the average since creation. ⏰ = already pushed by the hourly alert. 💻 GitHub · 📄 paper · 🤗 model · 📰 blog · 🏢 company site · 🗞 Hacker News

---

## ⚡ Multi-source signals

The same thing appearing on two or more sources at once (e.g. paper + code + weights) usually means a complete release.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky](https://huggingface.co/papers/2612.05086) [💻](https://github.com/naver-ai/seoul-world-model-2) | 💻📄 | ⭐ 32 · ▲ 84 | – | 🆕 today | `NAVER AI Lab` Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a … |

## 🔭 Focus domains

### 🌍 World Models

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky](https://huggingface.co/papers/2612.05086) [💻](https://github.com/naver-ai/seoul-world-model-2) | 💻📄 | ⭐ 32 · ▲ 84 | – | 🆕 today | `NAVER AI Lab` Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a … |
| [AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression](https://huggingface.co/papers/2612.05524) | 📄 | ▲ 38 | – | 🆕 today | `NVIDIA` Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlo… |
| [WBench-Long: Benchmarking Interactive World Models from Minute to Hour](https://huggingface.co/papers/2612.05396) [💻](https://github.com/meituan-longcat/wbench-long) | 📄 | ▲ 30 | – | 🆕 today | `LongCat` Interactive world models must follow navigation commands and preserve spatial memory over long interactions. Existing benchmarks rarely evaluate interactions beyond several minutes. We introduce WBench-Long, a benchmark… |
| [ABot-World-0.5: Reliable Physical Intelligence via Scaling](https://huggingface.co/papers/2612.05986) | 📄 | ▲ 21 | – | 🆕 today | `Alibaba AMAP CV Lab` The next frontier for interactive world models is not visual realism, but worlds whose physical consequences can be relied upon - governed by an unbroken Chain of Causation (CoC) in which every action alters scene state… |
| [RoboticsResearchHubVN/blinkReactor](https://github.com/RoboticsResearchHubVN/blinkReactor) | 💻 | ⭐ 20 | ≈+6.5/day | 🆕 today | `Python` Physics-aware humanoid motion retargeting: an open reproduction of ReActor trained with a differentiable world model (InstantTrack/SuperMimic) on mjlab + MuJoC… |
| [Training Expressive Video Diffusion World Models from Scratch in Under 50 GPU Hours](https://huggingface.co/papers/2612.06312) [💻](https://github.com/plan-lab/wddq) | 📄 | ▲ 4 | – | 🆕 today | `PLAN Lab @University of Illinois Urbana-Champaign` Autoregressive video diffusion has emerged as a promising approach for training expressive world models which can simulate complex interactions in dynamic environments. However, existing video diffusion models are typic… |
| [Predict the Product, Not the Observation: Product-Level World Models for Coding Agents](https://huggingface.co/papers/2612.04946) [💻](https://github.com/simonlqy/prevision) | 📄 | ▲ 4 | – | 🆕 today | `Shanghai Jiao Tong University` World models predict how an environment changes in response to actions, helping LLM agents plan and learn. Existing agent world models mostly predict the next observation. For coding agents, however, observations often … |
| [DDMD-V: Distilling Uniform Discrete Diffusion Models into a One-Step Video Generator](https://huggingface.co/papers/2612.06298) [💻](https://github.com/viiika/ddmd-v) | 📄 | ▲ 2 | – | 🆕 today | `MeissonFlow Research` Discrete diffusion has emerged as a competitive paradigm for visual generation, yet high-quality generation still relies on repeated refinement steps, limiting its use in low-latency interactive video generation. Compre… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [HappyFox001/CleanJepa](https://github.com/HappyFox001/CleanJepa) | 💻 | ⭐ 281 | +82/day | 2026-12-02 | `Python` Clean, minimal, pure-PyTorch JEPA & latent world models (LeWM, LpWM, I-JEPA, V-JEPA, DINO-WM) for ML researchers — zero framework bloat. |
| [EvoMA: Evolving Entity Memory Agent for Consistent Long Video Generation](https://huggingface.co/papers/2612.00098) [💻](https://github.com/yfbacc/evoma) | 📄 | ▲ 16 | +5/day | 2026-12-03 | Consistent long video generation requires preserving entity identity while tracking evolving states. Existing planning-based methods typically predefine entity-state trajectories and visual references, which can diverge… |
| [Fast and Adaptive Visual Memory for Video and World Models](https://huggingface.co/papers/2612.04174) | 📄 | ▲ 6 | +5/day | 2026-12-03 | `NVIDIA` We present CodecMem, a fast (100+ fps) and adaptive codec for long-context video and world models. We introduce the first motion-compensated tubelet codec designed for generative video models: to encode an observation, … |
| [tinjakr/mometal](https://github.com/tinjakr/mometal) | 💻 | ⭐ 34 | +4/day | 2026-12-02 | `Objective-C++` Local LLM inference engine for Apple Silicon in C++20 and Metal, no runtime dependencies. Neural Engine and GPU share one copy of the weights; speculative deco… |
| [WAMderer: Spatially Grounded World-Action Model for Coherent Traversals](https://huggingface.co/papers/2612.04359) [💻](https://github.com/cvlab-kaist/wamderer) | 📄 | ▲ 44 | +4/day | 2026-12-03 | `KAIST AI` Imagining traversals from sparse egocentric observations and a goal image requires predicting where to move and what to see. Yet joint generation can produce camera trajectories that disagree with viewpoint changes in t… |

### 🎬 Video Generation

**📣 Company launches and discussions**

- 🏢 **[10 AI Image Prompts You Can Copy and Customize](https://kling.ai/blog/ai-image-prompts)** · Kling ⏰ — Copy 10 AI image prompts for portraits, product photos, and posters. Learn how to describe lighting, framing, and text, then refine the details that matter.
- 🏢 **[Cowboy Shot: Definition, Film Examples, and Tips](https://kling.ai/blog/cowboy-shot)** · Kling ⏰ — Learn what a cowboy shot is, explore film examples, shot combinations, and filming tips, and discover how to create one with Kling AI.
- 🏢 **[Jewelry Photography: Setup, Lighting & Camera Tips](https://kling.ai/blog/jewelry-photography)** · Kling ⏰ — Learn jewelry photography tips for lighting, camera settings, and close-ups. Use Kling AI to create polished jewelry marketing images for your brand.
- 🏢 **[What Is a Medium Shot? How to Create One with AI](https://kling.ai/blog/medium-shot)** · Kling ⏰ — Learn what a medium shot shows, when to use waist-up framing, and how to create expressive scenes with Kling AI using prompts and visual references.
- 🏢 **[Three-Act Structure: Definition, Examples & How to Use It](https://kling.ai/blog/three-act-structure)** · Kling ⏰ — Learn the three-act structure, explore film examples and story beats, and discover how to turn a three-act outline into a video with Kling AI.

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky](https://huggingface.co/papers/2612.05086) [💻](https://github.com/naver-ai/seoul-world-model-2) | 💻📄 | ⭐ 32 · ▲ 84 | – | 🆕 today | `NAVER AI Lab` Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a … |
| [Spymcconnector/hyperframes-studio-plus](https://github.com/Spymcconnector/hyperframes-studio-plus) | 💻 | ⭐ 211 | ≈+211/day | 🆕 today | Community fork of HyperFrames — the open-source AI video editor where you write HTML and render MP4, with a bundled portable Studio app, extra render presets a… |
| [AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression](https://huggingface.co/papers/2612.05524) | 📄 | ▲ 38 | – | 🆕 today | `NVIDIA` Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlo… |
| [michaelrubloff/splat-walkthrough](https://github.com/michaelrubloff/splat-walkthrough) | 💻 | ⭐ 30 | ≈+30/day | 🆕 today | `TypeScript` Turn a Gaussian splat into video that looks filmed on a phone. A free skill for Claude Code and other AI coding agents, rendering with Remotion, HyperFrames or… |
| [Divide and Accelerate: Exploiting Source-Target Asymmetry for Efficient Video Editing](https://huggingface.co/papers/2612.06310) | 📄 | ▲ 22 | – | 🆕 today | `Cornell University` Modern video editing models are typically built upon pretrained video generation models, inheriting their substantial computational demands while introducing additional overhead to process the source video. This creates… |
| [RadGB: Joint Radar-RGB Driving Video Generation, Rain or Shine](https://huggingface.co/papers/2612.05501) [💻](https://github.com/radgb/radgb) | 📄 | ▲ 12 | – | 🆕 today | Generative simulators for driving produce mostly camera video, leaving out radar, which measures range and radial velocity directly, even in darkness and glare, where cameras degrade. Existing radar generators derive ra… |
| [Native Autoregressive Few-step Video Diffusion Model](https://huggingface.co/papers/2612.04334) [💻](https://github.com/cintellifusion/native-ar-video) | 📄 | ▲ 11 | – | 🆕 today | We study whether we can train a native autoregressive video generation model without bidirectional pretraining. Video is a causal visual representation for temporal evolution, yet the common practice of training autoreg… |
| [Sol^{3}: Accelerating Video Diffusion for Free via Hierarchical Sparse Attention Routing](https://huggingface.co/papers/2611.32562) [💻](https://github.com/fofgofx/sol3) | 📄 | ▲ 5 | – | 🆕 today | `Institute of Computing Technology` Sol-Attn (Sparsifying online attention) combines sparse exact computation with low-cost representative approximation to accelerate training-free inference in diffusion video models. However, intra-block attention can fo… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | 🤗 | ❤ 14,189 | +257/day | 2026-08-12 | `image-to-video` image-to-video · 3,030,400 downloads · 4 trending derivatives |
| [mistralai/Mistral-Multimodal-Embed-1B](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B) | 🤗 | ❤ 501 | +154/day | 2026-12-02 | `feature-extraction` feature-extraction · 5,017 downloads |
| [JamesDimachkie/make-the-film](https://github.com/JamesDimachkie/make-the-film) | 💻 | ⭐ 496 | +108/day | 2026-12-02 | Agent skill for coding agents making short films and motion pieces with synced picture and sound from an open brief |
| [MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) | 🤗 | ❤ 6,852 | +72/day | 2026-08-04 | `image-text-to-video` image-text-to-video · 5,450,856 downloads · 12 trending derivatives |
| [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | 💻 | ⭐ 525 | +53/day | 2026-12-02 | `JavaScript` Text to vertical video in 100+ styles: AI codes each scene (HTML/SVG/WebGL), renders a 9:16 MP4 with music and English/Vietnamese voice. MCP, CLI and REST for … |

### 🤖 Embodied AI

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [PuzzleMixEscape: Let Multimodal Large Language Models Explore, Think, and Act](https://huggingface.co/papers/2612.00725) [💻](https://github.com/r1234chen/puzzlemixescape) | 📄 | ▲ 231 | – | 🆕 today | As multimodal large language models (MLLMs) move from static perception into embodied agents, they must do more than interpret a curated frame: they must actively explore an environment, synthesize scattered clues, and … |
| [From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training](https://huggingface.co/papers/2612.05163) | 📄 | ▲ 38 | – | 🆕 today | `xpeng-robotics` Embodied agents must acquire and interpret visual evidence to act reliably in changing environments. While perception and spatial tools can supply such evidence, effective use requires learning when to invoke them, how … |
| [USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation](https://huggingface.co/papers/2612.03411) [💻](https://github.com/nvlabs/usdcraft) | 📄 | ▲ 37 | – | 🆕 today | `NVIDIA` Simulation-ready everyday objects are essential for robot learning in simulation, where policies must handle objects that combine physically different parts. Existing generators cannot give every part of an object its o… |
| [eust-w/open-robotics-plugin](https://github.com/eust-w/open-robotics-plugin) | 💻 | ⭐ 286 | ≈+35/day | 🆕 today | `Python` Robotics agent skills (MuJoCo, perception, planning, sim2real, bring-up) for Claude Code, Antigravity, Codex, Gemini CLI, Cursor and more. Adapted from google-… |
| [DR Tulu 2: Scaling Simulated Environments for Deep Research Agents](https://huggingface.co/papers/2612.02821) [💻](https://github.com/allenai/dr-tulu2) | 📄 | ▲ 21 | – | 🆕 today | `Ai2` Long-horizon reinforcement learning (RL) for Deep Research agents is challenging to scale. Repeated live web search API calls make long rollouts slow and costly, and synthesizing realistic tasks beyond entity-centric we… |
| [SpecWAM: Unlocking Real-Time World Action Models in One GPU-Hour with Draft-and-Correct Decoding](https://huggingface.co/papers/2612.05210) | 📄 | ▲ 12 | – | 🆕 today | `Zhejiang University` In world action models (WAMs) with cached video features, an action expert still generates each action chunk with ten sequential denoising steps, which dominate the inference time. Speculative decoding reduces this cost… |
| [What and Where: Side-Decoupled Language-Image Pre-Training](https://huggingface.co/papers/2612.02243) [💻](https://github.com/hku-sail/sdlip) | 📄 | ▲ 9 | – | 🆕 today | `The University of Hong Kong` Multimodal large language models (MLLMs) predominantly rely on CLIP-style vision encoders trained with image-text contrastive learning, leading to a limitation when MLLMs are deployed in the physical world. Recent works… |
| [Small Vision-Language Models Are Fast Self-Checking Pointing Decision Models](https://huggingface.co/papers/2611.38866) [💻](https://github.com/naver-ai/readpoint) | 📄 | ▲ 8 | – | 🆕 today | `HyperCLOVA X` Robots, drones and web agents act by pointing, yet vision-language models (VLMs) point by generating coordinate tokens one at a time: each point costs a chain of dependent forward passes, and its token probabilities are… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [EmbodiVerse: Benchmarking General Physical Intelligence for Open-World Embodiments](https://huggingface.co/papers/2612.04362) [💻](https://github.com/MirroS-Lab/EmbodiVerse) | 💻📄 | ⭐ 100 · ▲ 215 | +39/day | 2026-12-02 | `MirroS` Existing benchmarks for physical AI remain concentrated on a narrow range of robotic platforms and activities, limiting their ability to assess unfamiliar embodiment use in unexpected conditions. We introduce EmbodiVers… |
| [Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning](https://huggingface.co/papers/2612.02557) [💻](https://github.com/molinx-ai/Neso) | 💻📄 | ⭐ 116 · ▲ 48 | +29/day | 2026-12-03 | `MolinX` We introduce Neso, a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation. Both models issue end-effector commands directly from task instructions, visual observa- tion… |
| [open-embodied/deephand](https://github.com/open-embodied/deephand) | 💻 | ⭐ 501 | +16/day | 2026-12-02 | `Python` DeepHand: 开源触觉灵巧手平台（UCLA RoMeLa MIDAS Hand 一比一复刻中文社区版）— 直驱低阻抗 · 283 三轴触觉 · 全栈软件开源 |
| [real2worlds2real/real2worlds2real](https://github.com/real2worlds2real/real2worlds2real) | 💻 | ⭐ 239 | +15/day | 2026-12-02 | `Python` Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation |
| [Ang-Sheep/Embodied-VGGT](https://github.com/Ang-Sheep/Embodied-VGGT) | 💻 | ⭐ 43 | +14/day | 2026-12-02 | `Python` Embodied-VGGT: Preserving Reliable Local Geometry for Long-Sequence Reconstruction |

### 🧠 LLMs

**📣 Company launches and discussions**

- 📰 **[Commitment tuning: Training reasoning models without annotated rationales](https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/)** · Google Research · 2026-12-04 — General Science

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Time to Ground: Can GUI Grounding Match Human Efficiency?](https://huggingface.co/papers/2611.41659) [💻](https://github.com/dang-ai/screenspot-efficiency-code) | 📄 | ▲ 243 | – | 🆕 today | `OpenDataLab` GUI tasks require repeated visual grounding, whose efficiency is key to completion time. Efficiency relative to humans matters for agents' practical value and adoption. High-performing agents often pursue accuracy throu… |
| [AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression](https://huggingface.co/papers/2612.05524) | 📄 | ▲ 38 | – | 🆕 today | `NVIDIA` Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlo… |
| [From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training](https://huggingface.co/papers/2612.05163) | 📄 | ▲ 38 | – | 🆕 today | `xpeng-robotics` Embodied agents must acquire and interpret visual evidence to act reliably in changing environments. While perception and spatial tools can supply such evidence, effective use requires learning when to invoke them, how … |
| [WBench-Long: Benchmarking Interactive World Models from Minute to Hour](https://huggingface.co/papers/2612.05396) [💻](https://github.com/meituan-longcat/wbench-long) | 📄 | ▲ 30 | – | 🆕 today | `LongCat` Interactive world models must follow navigation commands and preserve spatial memory over long interactions. Existing benchmarks rarely evaluate interactions beyond several minutes. We introduce WBench-Long, a benchmark… |
| [alesha-pro/I-Deleted-Linux-ZeroApp-2B](https://huggingface.co/alesha-pro/I-Deleted-Linux-ZeroApp-2B) | 🤗 | ❤ 102 | ≈+30/day | 🆕 today | `text-generation` text-generation · 1,738 downloads |
| [RadGB: Joint Radar-RGB Driving Video Generation, Rain or Shine](https://huggingface.co/papers/2612.05501) [💻](https://github.com/radgb/radgb) | 📄 | ▲ 12 | – | 🆕 today | Generative simulators for driving produce mostly camera video, leaving out radar, which measures range and radial velocity directly, even in darkness and glare, where cameras degrade. Existing radar generators derive ra… |
| [fermionresearch/qwenlinux](https://github.com/fermionresearch/qwenlinux) | 💻 | ⭐ 15 | ≈+11/day | 🆕 today | `Python` Booting unmodified mainline Linux 6.1.14 (and an inner 4-bit Llama-2 transformer) directly inside Qwen3.5-0.8B weights. Open weights & code, Apache 2.0. |
| [PixelProof: Visual Question Generation through Forward-Inverse Agreement](https://huggingface.co/papers/2612.04657) [💻](https://github.com/projectpixelproof/pixelproof) | 📄 | ▲ 11 | – | 🆕 today | From pre-training on human-written tokens to reinforcement learning on verifiable rewards (RLVR), obtaining cheaply verifiable data is the fuel for current large language models. RLVR often works in mathematics and simi… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [luka0x12/Lyra](https://github.com/luka0x12/Lyra) | 💻 | ⭐ 1,375 | +881/day | 2026-12-03 | `Python` A 326M-parameter decoder-only Transformer trained from scratch on 6.4B tokens using a single RTX 3060 Ti. Includes the full pretraining, SFT, and inference pip… |
| [AWS Reveals Open-Weight Model Ergo](https://huggingface.co/Amazon-FMR/Ergo) | 🤗 | ❤ 2,236 | +228/day | 2026-12-02 | `HN 10` HN: 10 points · 1 comments |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | 🤗 | ❤ 512 | +100/day | 2026-12-02 | `text-generation` text-generation · 6,108 downloads |
| [nanogenomic/NERFAudit](https://github.com/nanogenomic/NERFAudit) | 💻 | ⭐ 103 | +75/day | 2026-12-03 | `Python` Open-source forensic evaluator of AI coding-agent nerfing, refusals, session-sticky silent downgrades, ML unwiring, test weakening, and subterfuge—built off a … |
| [RecursiveSI/flint-v1.1](https://huggingface.co/RecursiveSI/flint-v1.1) | 🤗 | ❤ 205 | +71/day | 2026-12-03 | `text-generation` text-generation · 693 downloads |

### 🛠 Agents & Coding

**📣 Company launches and discussions**

- 🗞 **[Specialist subagents for faster agentic search](https://peregrine.io/resources/specialist-subagents-for-faster-agentic-search)** · HN 11 · 2026-12-04 · [🗞 HN](https://news.ycombinator.com/item?id=50765391)
- 🗞 **[Ex #1 Kaggler releases Autofit: The agentic data scientist](https://priorlabs.ai/blog-posts/autofit-release)** · HN 6 · 2026-12-04 · [🗞 HN](https://news.ycombinator.com/item?id=50761564)
- 🗞 **[Show HN: Padar.ai – A multiplayer workspace for agentic product development](https://www.padar.ai/)** · HN 6 · 2026-12-04 · [🗞 HN](https://news.ycombinator.com/item?id=50759296)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Seoul World Model 2: Agentic Simulation of a Real City from Ground to Sky](https://huggingface.co/papers/2612.05086) [💻](https://github.com/naver-ai/seoul-world-model-2) | 💻📄 | ⭐ 32 · ▲ 84 | – | 🆕 today | `NAVER AI Lab` Simulating a hypothetical scenario in a real city requires more than rendering it: one must determine what the scenario implies at that location, and where and from what height to observe it. A flood spreading across a … |
| [xikhar/pixelcore](https://github.com/xikhar/pixelcore) | 💻 | ⭐ 241 | ≈+241/day | 🆕 today | `JavaScript` An Agent Skill for making pixel art games and animations |
| [CityChampionBoutique/orca-community](https://github.com/CityChampionBoutique/orca-community) | 💻 | ⭐ 210 | ≈+210/day | 🆕 today | Community fork of Orca — run a fleet of coding agents (Claude Code, Codex, Grok, Agy) on your own subscriptions, across desktop, mobile and remote runtimes. |
| [Beingmogutter/t3code-extended](https://github.com/Beingmogutter/t3code-extended) | 💻 | ⭐ 208 | ≈+208/day | 🆕 today | Extended community fork of t3code — control Claude Code, Codex and other coding agents from any computer or phone, with extra profiles, themes and automation. |
| [scarletdonorhovel/kiri-agent-extended](https://github.com/scarletdonorhovel/kiri-agent-extended) | 💻 | ⭐ 210 | ≈+210/day | 🆕 today | Extended community fork of kiri — the fast-growing open-source agent built in Rust, with extra provider support, memory plugins and a portable Windows build. |
| [alchaincyf/huashu-douyin-kit](https://github.com/alchaincyf/huashu-douyin-kit) | 💻 | ⭐ 106 | ≈+106/day | 🆕 today | `Python` 抖音百宝箱：基于抖音开放CLI的Agent Skill。照妖镜、拆爆款、对标账号、热点、复盘、发布、AI分身。 |
| [willdphan/willphan-skills](https://github.com/willdphan/willphan-skills) | 💻 | ⭐ 102 | ≈+102/day | 🆕 today | `JavaScript` Agent skills for making and showing interface work. |
| [EL4CTEO/rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp) | 💻 | ⭐ 86 | ≈+86/day | 🆕 today | `Rust` Blender MCP, in Rust. 20x faster tool calls. |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [wrong-nebula/forma](https://github.com/wrong-nebula/forma) | 💻 | ⭐ 7,642 | +2,755/day | 2026-12-02 | `Rust` A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | 💻 | ⭐ 6,440 | +677/day | 2026-12-02 | `Rust` Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot functions with your coding agent, prove they behave the same. Python, JS/T… |
| [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 💻 | ⭐ 4,257 | +269/day | 2026-12-02 | `JavaScript` 100x is a skill by a former Cursor engineer that turns prompts into formally verified, production-ready code |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | 💻 | ⭐ 5,449 | +244/day | 2026-12-02 | `TypeScript` The Super Game Agent — ship your first $100K game with AI. Unity & Unreal for 20+ coding agents (Claude Code, Codex, DeepSeek) with 100+ viral games to remix. … |
| [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | 💻 | ⭐ 4,555 | +193/day | 2026-12-02 | `Python` f*ck_data_brokers.py is a free, open-source Python script that sends opt-out and deletion requests to data brokers on your behalf. |

### 🎙 Speech & Audio

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Boltdiaqueduct/VoiceStudio-Local](https://github.com/Boltdiaqueduct/VoiceStudio-Local) | 💻 | ⭐ 208 | ≈+208/day | 🆕 today | Community fork of VoiceStudio — the fully-local, open-source ElevenLabs alternative: voice cloning, dubbing, transcription and audiobooks in 646 languages, pac… |
| [7etsuo/banger](https://github.com/7etsuo/banger) | 💻 | ⭐ 16 | ≈+8.3/day | 🆕 today | `Python` Agent skill for writing hit songs with Suno: hook-first lyrics, proven style prompts, expert settings and piano riff seeds, built on a study of hit songwriting. |
| [TontaubeAI/TontaubeV1.1-int4](https://huggingface.co/TontaubeAI/TontaubeV1.1-int4) | 🤗 | ❤ 43 | ≈+1.8/day | 🆕 today | `text-to-speech` text-to-speech · 123 downloads |
| [lion-ai/wilga](https://huggingface.co/lion-ai/wilga) | 🤗 | ❤ 16 | ≈+1.7/day | 🆕 today | `text-to-speech` text-to-speech · 68 downloads |
| [Learning to Speak Before Learning to Read: Conversational Speech Pretraining for Text-to-Speech](https://huggingface.co/papers/2612.05410) [💻](https://github.com/manifestro/caesura) | 📄 | ▲ 1 | – | 🆕 today | `Manifestro` Most text-to-speech systems are trained on read speech and sound like it: even, clean and a little too perfect. People talking to each other pause, hesitate, speed up and change pitch, and these habits are learned most … |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [higurashi-ai/Haru-4B](https://huggingface.co/higurashi-ai/Haru-4B) | 🤗 | ❤ 1,246 | +65/day | 2026-12-02 | `audio-to-audio` audio-to-audio · 14,534 downloads |
| [pyannote/speaker-diarization-community-1](https://huggingface.co/pyannote/speaker-diarization-community-1) | 🤗 | ❤ 5,156 | +60/day | 2026-11-16 | `automatic-speech-recognition` automatic-speech-recognition · 4,890,431 downloads |
| [ai-sage/GigaAM-v4](https://huggingface.co/ai-sage/GigaAM-v4) | 🤗 | ❤ 192 | +34/day | 2026-12-02 | `automatic-speech-recognition` automatic-speech-recognition · 9,270 downloads |
| [pyannote/speaker-diarization-3.1](https://huggingface.co/pyannote/speaker-diarization-3.1) | 🤗 | ❤ 5,666 | +31/day | 2026-05-28 | `automatic-speech-recognition` automatic-speech-recognition · 5,824,219 downloads |
| [RightNowAI/duplex-v0](https://huggingface.co/RightNowAI/duplex-v0) | 🤗 | ❤ 190 | +29/day | 2026-12-02 | `audio-to-audio` audio-to-audio · 998 downloads |

### 🎨 Image Generation

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression](https://huggingface.co/papers/2612.05524) | 📄 | ▲ 38 | – | 🆕 today | `NVIDIA` Joint trajectory and distribution distillation aims to preserve teacher dynamics and diversity while correcting distributional drift in few-step diffusion models. However, prior joint distillation methods such as AnyFlo… |
| [Self-Reinforcing Creativity in Diffusion Generative Models](https://huggingface.co/papers/2612.06302) | 📄 | ▲ 3 | – | 🆕 today | `Tel Aviv University` Creativity is commonly understood as the production of content that is both novel and meaningful. While existing diffusion models can synthesize images that appear to generalize beyond the training data, their creative … |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [kandinskylab/Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | 🤗 | ❤ 717 | +65/day | 2026-11-30 | `image-to-image` image-to-image · 7,870 downloads · 3 trending derivatives |
| [inclusionAI/Ming-Image-0.2-Design-Layer](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer) | 🤗 | ❤ 169 | +54/day | 2026-12-03 | `image-text-to-image` image-text-to-image · 217 downloads |
| [inclusionAI/Ming-Image-0.2-Design](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design) | 🤗 | ❤ 412 | +44/day | 2026-12-02 | `text-to-image` text-to-image · 2,443 downloads |
| [WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation](https://huggingface.co/papers/2612.01618) [🤗](https://huggingface.co/GrayShine/WeGen2) [💻](https://github.com/wechatcv/wegen2) | 📄🤗 | ▲ 86 · ❤ 26 | +37/day | 2026-12-03 | `Tencent` We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexib… |
| [nvidia/Nemotron-Labs-Image-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B) | 🤗 | ❤ 535 | +31/day | 2026-11-30 | `text-to-image` text-to-image · 3,877 downloads |

### 🔬 AI for Science

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Dream-Folding-Bench: Can Coding Agents Fold Proteins on Their Own?](https://huggingface.co/papers/2612.05675) [💻](https://github.com/google-research/dream-folding-bench) | 📄 | ▲ 22 | – | 🆕 today | `Google` Over the past week, frontier AI labs and independent researchers have reported a series of results suggesting that general-purpose AI agents can draw on knowledge of proteins to perform tasks ranging from sequence under… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | 🤗 | ❤ 512 | +100/day | 2026-12-02 | `text-generation` text-generation · 6,108 downloads |
| [hentablihamza/practical-biopython-course](https://github.com/hentablihamza/practical-biopython-course) | 💻 | ⭐ 56 | +18/day | 2026-12-03 | `Jupyter Notebook` Hands-on Biopython course: 12 beginner-to-intermediate Jupyter/Colab notebooks from sequences to BLAST, alignments, phylogenetics, and protein-ligand structure… |
| [jakob-steuer/bindview](https://github.com/jakob-steuer/bindview) | 💻 | ⭐ 35 | +1/day | 2026-12-02 | `Python` Publication-quality figures of molecular interactions: small molecules, peptides, RNA, DNA and proteins, from one structure to an ensemble. |

## 🌐 New arrivals outside the focus domains

Papers and models from every field, ranked by heat — for directions you have not thought to follow yet.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [nvdriver/nvdriver](https://github.com/nvdriver/nvdriver) | 💻 | ⭐ 6,651 | ≈+1,084/day | 🆕 today | `Rust`  |
| [RX-003/g1-multiline-research](https://github.com/RX-003/g1-multiline-research) | 💻 | ⭐ 731 | ≈+731/day | 🆕 today | `Python` Google One 多商品订阅链路复现笔记：操作手册 + 踩坑清单 |
| [seeARMS/keystone](https://github.com/seeARMS/keystone) | 💻 | ⭐ 583 | ≈+267/day | 🆕 today | `Python` A free, open-source virtual AI Key and AI Port for UniFi Protect: plain-English search, event descriptions and third-party camera detections with local models. |
| [3kh0/portal-2](https://github.com/3kh0/portal-2) | 💻 | ⭐ 510 | ≈+154/day | 🆕 today | `C++` The full source code for Portal 2, including some leftovers from Half-Life 2: Episode Three and other games from Source engine. |
| [Recurloop Transformer: Superposition Across Depth and Tokens](https://huggingface.co/papers/2612.03907) [💻](https://github.com/zgcagi/recurloop) | 📄 | ▲ 114 | – | 🆕 today | `ZGCAGI` Scaling large language models has relied on growing parameters, data, and compute together, leaving open how far efficiency can be pushed at fixed parameter count, in both finite-data and fresh-data regimes. A natural r… |
| [Henglie/Evihcra](https://github.com/Henglie/Evihcra) | 💻 | ⭐ 534 | ≈+97/day | 🆕 today | `C++` 不压缩包 Evihcra：生成更大的标准压缩包，不填充无效数据。C++ / Win32 + GDI+ / CLI。 |
| [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments) | 💻 | ⭐ 495 | ≈+65/day | 🆕 today | `JavaScript` A hands-on gallery of interactive UI and motion |
| [Aenvo/MuseLink](https://github.com/Aenvo/MuseLink) | 💻 | ⭐ 486 | ≈+50/day | 🆕 today | `Rust` Securely connect multiple Muses to Windows, Linux & macOS devices via Tailnet-only Serve or encrypted HTTPS tunnels — per-Muse folder-tree tokens, Windows writ… |
| [Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents](https://huggingface.co/papers/2612.06137) | 📄 | ▲ 28 | – | 🆕 today | `SparkShieldLab` Tool-using agents run multi-step workflows under varying risk tolerances, yet existing monitors couple context handling with verdict generation: growing or truncated transcripts drop early constraints and raise false al… |
| [Rethinking Active Perception with Passive VLMs](https://huggingface.co/papers/2612.03306) [💻](https://github.com/leesangoh/rethinking-active-perception-code) | 📄 | ▲ 26 | – | 🆕 today | `Pohang University of Science and Technology` Vision-language models (VLMs) excel at interpreting what they see, but the evidence a question needs is often out of view, e.g., inside a closed container or behind an occluding object. Active perception acquires such m… |

## 📰 Other lab and company posts

<details><summary>4 posts outside the focus domains (click to expand)</summary>

| Post | Source | Published |
| :--- | :--- | :---: |
| [Ash: a leading Physical AI model built for the edge](https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model) | Hugging Face Blog | 2026-12-04 |
| [Welcome Qwen 4: Cutting-edge intelligence on-device](https://huggingface.co/blog/qwen4) | Hugging Face Blog | 2026-12-04 |
| [NVIDIA’s Gilad Shainer: The Network Connects Racks of Servers Into ‘One Computer’](https://blogs.nvidia.com/blog/gtc-washington-dc-gilad-shainer/) | NVIDIA Blog | 2026-12-03 |
| [Light Switch to Dimmer: NVIDIA’s Vladimir Troy and Warren Barkley on Data Centers That Work With the Grid](https://blogs.nvidia.com/blog/grid-data-centers/) | NVIDIA Blog | 2026-12-03 |

</details>

## Source status

- ⚠️ github "topic:world-model created:&gt;2026-11-20 stars:&gt;=15": HTTP 429
- ⚠️ github ""technical report" llm in:name,description created:&gt;2026-11-20 stars:&gt;=15": HTTP 429
- ⚠️ tracking github: HTTP 401

**🛡️ Filtered as suspected star farming (many stars, almost no forks — a malware-lure pattern; deliberately not linked)**

`diaaothman5/ai-youtube-shorts-generator` (167★ / 0 forks) · `runeBl4z3/seedance-2-5-api-sdk` (164★ / 0 forks) · `UsamaBinImran-Student/opens2v-nexus-benchmark` (86★ / 0 forks) · `MetaCircleAI/supermimic-speedrun` (167★ / 0 forks) · `borchertnad-creator/coregold-usdt-vcc-physical-ai-robotics-rnd-team-billing-guide` (92★ / 0 forks) · `keyshadougherty70-dev/coregold-usdt-vcc-open-weight-models-gpu-cloud-billing-guide` (120★ / 0 forks) · `jailsonbronk21-sketch/coregold-usdt-vcc-open-weight-models-gpu-cloud-billing-guide` (119★ / 0 forks) · `dsolobalani-bot/coregold-usdt-vcc-open-weight-models-cloud-gpu-billing-guide` (114★ / 0 forks) · `okimesem1983/blender-ai-mcp-addon` (227★ / 0 forks) · `renjiegod/godbot` (173★ / 0 forks) · `Birubhai1964/interview-copilot` (163★ / 0 forks) · `thebodytheory01-commits/final-round-ai-desktop` (163★ / 0 forks) · `khushitheonexai-cloud/events-tracker` (162★ / 0 forks) · `mansuraahmaf-rgb/telegram-tech-news-autopilot` (163★ / 0 forks) · `EnesKeremAYDIN/SeniorMode` (221★ / 2 forks) · `shamilton67/native-instruments-flesh` (320★ / 0 forks) · `GGarces36/ai-coding-agent-tool` (162★ / 0 forks) · `kasonye/browser-pilot` (161★ / 0 forks) · `vikramkathole23/exasol-agent-skills` (161★ / 0 forks) · `rc8s2242sr-cmd/writing-order` (96★ / 0 forks) · `jaronhonda387-design/coregold-usdt-vcc-google-workspace-mcp-cli-agent-billing-guide` (93★ / 0 forks) · `ozanazhuang-eng/coregold-usdt-vcc-mcp-cli-developer-toolchain-subscriptions-guide` (90★ / 0 forks) · `Adjureee/mcp-bench` (59★ / 0 forks) · `wahidmukhtar76/stable-diffusion-guide` (86★ / 0 forks) · `shashanks44/play-ht-pro-2026` (332★ / 0 forks) · `YashRamirez/fakeyou-pro` (330★ / 0 forks) · `mahmoudaameralkilany-commits/nano-banana-pro-api` (164★ / 0 forks) · `1lamech/ai-image-generator-prompts` (163★ / 0 forks) · `SenpaiSpide664/ai-visual-prompt-cookbook` (160★ / 0 forks) · `KingquartzQuiet/MAX2-AI-Content-Automation-resocket` (56★ / 0 forks) · `quietbig/image-line-sytrus` (330★ / 0 forks) · `hassaanua01-cpu/build-html-ppt-skill` (163★ / 0 forks) · `lianne12221/adobe-photoshop-jadalor-photo-editor` (175★ / 0 forks) · `prasathrathnayaka/krita-dadelan-art-studio` (174★ / 0 forks) · `tcnwally/capture-one-pro-taralor` (173★ / 0 forks) · `shaypatrick04/lightroom-classic-banolin-photo-workflow` (173★ / 0 forks) · `fenixlordov-tech/acrobat-pro-pdf-editor` (88★ / 0 forks) · `aroraammu88/adobe-photoshop-graphic-design` (85★ / 0 forks) · `sarvarbekabdupattoyev/dictator-win` (751★ / 3 forks) · `0x1A6C1A9Y/focus-clock` (557★ / 3 forks)
