# AI New-Arrivals Radar 2026-12-02

> Sources: newly created GitHub repos · Hugging Face Daily Papers · Hugging Face trending models · lab blogs | Generated: 2026-12-02 21:36
>
> 🆕 = never seen before by the radar or any past digest. Growth is measured between snapshots; ≈ means estimated as the average since creation. ⏰ = already pushed by the hourly alert. 💻 GitHub · 📄 paper · 🤗 model · 📰 blog · 🏢 company site · 🗞 Hacker News

---

## ⚡ Multi-source signals

The same thing appearing on two or more sources at once (e.g. paper + code + weights) usually means a complete release.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://huggingface.co/papers/2611.38151) [💻](https://github.com/Steller-Chen/VideoRSI-code) | 💻📄 | ⭐ 175 · ▲ 49 | ≈+126/day | 🆕 today | Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Co… |
| [EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory](https://huggingface.co/papers/2611.36464) [💻](https://github.com/NJU-LINK/EmbodiedExploreGym) | 💻📄 | ⭐ 15 · ▲ 86 | – | 🆕 today | `NJU-LINK Lab` Multimodal large language models (MLLMs) increasingly serve as embodied brains that plan tasks and invoke tools over extended interactions. Evaluating this role calls for diverse tasks that connect exploration, informat… |
| [Granite Docling V2: Technical Report](https://huggingface.co/papers/2611.37727) [🤗](https://huggingface.co/ibm-granite/granite-docling-v2-2b) [🤗](https://huggingface.co/ibm-granite/granite-docling-v2-500m) | 📄🤗 | ▲ 9 · ❤ 323 · ❤ 135 | ≈+38/day | 🆕 today | `Docling` We present Granite Docling V2, a family of two compact vision-language models, Granite Docling V2 500M and Granite Docling V2 2B, designed around one principle: a document's representation should preserve its structure … |
| [Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation](https://huggingface.co/papers/2611.31098) [💻](https://github.com/real2worlds2real/real2worlds2real) | 💻📄 | ⭐ 198 · ▲ 28 | ≈+35/day | 🆕 today | `NVIDIA` Scaling robot manipulation learning remains challenging due to the high cost of collecting real-world interaction data. Real-to-Sim-to-Real (Real2Sim2Real) offers a promising route by enabling policy learning in simulat… |
| [Native Position Reindexing for Sparse Attention](https://huggingface.co/papers/2611.37952) [💻](https://github.com/Tencent-Hunyuan/RiRoPE) | 💻📄 | ⭐ 25 · ▲ 28 | – | 🆕 today | `Tencent Hunyuan` Sparse attention typically inherits positional encodings designed for dense attention, despite changing each query's context. Although sparse attention bounds the number of attended keys, these encodings retain large or… |
| [ProxyVerse-15K: Scaling Editable 3D Proxies for Real Video through Harness Distillation](https://huggingface.co/papers/2611.36315) [💻](https://github.com/Garfield-kh/ProxyVerse-15K) | 💻📄 | ⭐ 29 · ▲ 11 | – | 🆕 today | We introduce ProxyVerse-15K, which pairs 14,923 real-video clips (112.0 hours) across driving, outdoor walking and indoor egocentric domains with frame-aligned proxies, compact 4D scenes of typed primitives, posed objec… |

## 🔭 Focus domains

### 🌍 World Models

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [niconielsen32/open-reality-view](https://github.com/niconielsen32/open-reality-view) | 💻 | ⭐ 126 | ≈+126/day | 🆕 today | `Python` Research replica of a surround-camera 'reality view': a causal, streaming 3D world rendered from a free virtual camera. Non-commercial research use. |
| [ProxyVerse-15K: Scaling Editable 3D Proxies for Real Video through Harness Distillation](https://huggingface.co/papers/2611.36315) [💻](https://github.com/Garfield-kh/ProxyVerse-15K) | 💻📄 | ⭐ 29 · ▲ 11 | – | 🆕 today | We introduce ProxyVerse-15K, which pairs 14,923 real-video clips (112.0 hours) across driving, outdoor walking and indoor egocentric domains with frame-aligned proxies, compact 4D scenes of typed primitives, posed objec… |
| [HappyFox001/CleanJepa](https://github.com/HappyFox001/CleanJepa) | 💻 | ⭐ 94 | ≈+72/day | 🆕 today | `Python` Clean, minimal, pure-PyTorch JEPA & latent world models (LeWM, LpWM, I-JEPA, V-JEPA, DINO-WM) for ML researchers — zero framework bloat. |
| [Eidetic Code World Model](https://huggingface.co/papers/2611.28878) [💻](https://github.com/gabrielinger/eidetic-code-world-model) | 📄 | ▲ 61 | – | 🆕 today | `Chinese Academic of Science Institute of Automation` Executable code can preserve a world's structural layout, yet video renderers frequently alter the appearance of previously visited places once they leave the camera view. We present Paintress, a code-conditioned world … |
| [Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation](https://huggingface.co/papers/2611.41909) [💻](https://github.com/klingairesearch/semantic-forcing) | 📄 | ▲ 55 | – | 🆕 today | `KlingAI Research` Streaming interactive video generation enables users to dynamically guide evolving video narratives through successive text instructions. However, existing causal video diffusion models often struggle with implausible c… |
| [Mundo: Towards Customizable World Models](https://huggingface.co/papers/2611.37932) [💻](https://github.com/luo-yihang/mundo) | 📄 | ▲ 46 | – | 🆕 today | `MMLab@NTU` World models simulate how environments evolve under actions and physical conditions. Existing video models capture rich appearance and motion priors, but implicit scene states limit direct control over the objects and p… |
| [PAN 2: Joint Conceptual and Perceptual Modeling Enables World Simulation and Simulative Reasoning](https://huggingface.co/papers/2611.38268) [💻](https://github.com/ifm-ai/pan2) | 📄 | ▲ 39 | – | 🆕 today | `Institute of Foundation Models` Physical intelligence, the understanding of the physical world necessary for acting within it, requires a model grounded in an "Aristotelian" world of observable consequences, rather than only a "Platonic" world of abst… |
| [CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models](https://huggingface.co/papers/2612.02452) | 📄 | ▲ 34 | – | 🆕 today | Interactive video world models often struggle to preserve scene identity and geometry across viewpoint changes and extended exploration. We present CohereWorld, a reinforcement learning post-training framework that intr… |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🎬 Video Generation

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://huggingface.co/papers/2611.38151) [💻](https://github.com/Steller-Chen/VideoRSI-code) | 💻📄 | ⭐ 175 · ▲ 49 | ≈+126/day | 🆕 today | Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Co… |
| [ProxyVerse-15K: Scaling Editable 3D Proxies for Real Video through Harness Distillation](https://huggingface.co/papers/2611.36315) [💻](https://github.com/Garfield-kh/ProxyVerse-15K) | 💻📄 | ⭐ 29 · ▲ 11 | – | 🆕 today | We introduce ProxyVerse-15K, which pairs 14,923 real-video clips (112.0 hours) across driving, outdoor walking and indoor egocentric domains with frame-aligned proxies, compact 4D scenes of typed primitives, posed objec… |
| [Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond](https://huggingface.co/papers/2612.02428) [💻](https://github.com/genrender-hub/awesome-generative-renderers) | 📄 | ▲ 118 | – | 🆕 today | `The Chinese University of Hong Kong` Computer graphics separates building a scene from rendering it into pixels, whereas early text-to-video models folded both tasks into one generator. Recent systems are separating them again: what a video contains and ho… |
| [JamesDimachkie/make-the-film](https://github.com/JamesDimachkie/make-the-film) | 💻 | ⭐ 317 | ≈+117/day | 🆕 today | Agent skill for coding agents making short films and motion pieces with synced picture and sound from an open brief |
| [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | 💻 | ⭐ 343 | ≈+80/day | 🆕 today | `JavaScript` Text to vertical video in 100+ styles: AI codes each scene (HTML/SVG/WebGL), renders a 9:16 MP4 with music and English/Vietnamese voice. MCP, CLI and REST for … |
| [Semantic Forcing: Unfolding Semantic Evolution for Streaming Interactive Video Generation](https://huggingface.co/papers/2611.41909) [💻](https://github.com/klingairesearch/semantic-forcing) | 📄 | ▲ 55 | – | 🆕 today | `KlingAI Research` Streaming interactive video generation enables users to dynamically guide evolving video narratives through successive text instructions. However, existing causal video diffusion models often struggle with implausible c… |
| [WoYun520/codefilm-studio](https://github.com/WoYun520/codefilm-studio) | 💻 | ⭐ 49 | ≈+49/day | 🆕 today | `HTML` 1 Unified AI Agent Skill + 32 Pure-Code WebGL2 & Canvas 1080p60 Commercial Film Style Packs (Zero AI Video Credits) |
| [Mundo: Towards Customizable World Models](https://huggingface.co/papers/2611.37932) [💻](https://github.com/luo-yihang/mundo) | 📄 | ▲ 46 | – | 🆕 today | `MMLab@NTU` World models simulate how environments evolve under actions and physical conditions. Existing video models capture rich appearance and motion priors, but implicit scene states limit direct control over the objects and p… |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🤖 Embodied AI

**📣 Company launches and discussions**

- 📰 **[From Factory Floors to Farm Fields, Robots Take On the Heavy Lifting With NVIDIA Technologies](https://blogs.nvidia.com/blog/america-safer-robots-grow-build-produce/)** · NVIDIA Blog · 2026-12-01 — Robots are expanding what American workers can accomplish, with advancements in physical AI — and a focus on safety engineered into every layer — helping these machines take on demanding work and off…

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [EmbodiedExploreGym: Completing Embodied Tasks through Exploration, Interaction, and Memory](https://huggingface.co/papers/2611.36464) [💻](https://github.com/NJU-LINK/EmbodiedExploreGym) | 💻📄 | ⭐ 15 · ▲ 86 | – | 🆕 today | `NJU-LINK Lab` Multimodal large language models (MLLMs) increasingly serve as embodied brains that plan tasks and invoke tools over extended interactions. Evaluating this role calls for diverse tasks that connect exploration, informat… |
| [Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation](https://huggingface.co/papers/2611.31098) [💻](https://github.com/real2worlds2real/real2worlds2real) | 💻📄 | ⭐ 198 · ▲ 28 | ≈+35/day | 🆕 today | `NVIDIA` Scaling robot manipulation learning remains challenging due to the high cost of collecting real-world interaction data. Real-to-Sim-to-Real (Real2Sim2Real) offers a promising route by enabling policy learning in simulat… |
| [open-embodied/deephand](https://github.com/open-embodied/deephand) | 💻 | ⭐ 473 | ≈+72/day | 🆕 today | `Python` DeepHand: 开源触觉灵巧手平台（UCLA RoMeLa MIDAS Hand 一比一复刻中文社区版）— 直驱低阻抗 · 283 三轴触觉 · 全栈软件开源 |
| [ZETA: Towards Real-time AGI in the Frontier AAA Game with Zeroth Embodied Task Agent](https://huggingface.co/papers/2611.36517) [💻](https://github.com/openmoss/moss-zeta) | 📄 | ▲ 31 | – | 🆕 today | `OpenMOSS` Frontier AAA games provide a challenging testbed for artificial general intelligence (AGI), requiring agents to master diverse skills, interact with dynamic environments in real time, and pursue complex objectives over … |
| [LeanWAM: Lean Imagination for Efficient World Action Model Training](https://huggingface.co/papers/2612.02077) [💻](https://github.com/lexie-yu/leanwam) | 📄 | ▲ 28 | – | 🆕 today | `National University of Singapore` World action models (WAMs) typically leverage pretrained video generation backbones to couple robot action prediction with future visual dynamics modeling, enabling policies to anticipate how the environment may evolve.… |
| [Vision in the Era of Agents: Toward Recursive Self-Improvement](https://huggingface.co/papers/2611.41879) [💻](https://github.com/heshuting555/awesome-visual-agent) | 📄 | ▲ 27 | – | 🆕 today | `SIGMA Lab` Large language model (LLM) agents have emerged as a paradigm for goal-directed problem solving, leveraging reasoning, planning, and tool use to accomplish complex tasks. Beyond text-based applications, these capabilitie… |
| [MemJev: Training Jev for Hierarchical Action Policy with Recurrent Visual Memory](https://huggingface.co/papers/2611.35688) [💻](https://github.com/jhq1234/memjev) | 📄 | ▲ 24 | – | 🆕 today | `KAIST AI` History-dependent embodied tasks require robots to remember past observations when choosing the next subgoal and target object. Once such a decision is made, a pretrained action policy can execute it from the current ob… |
| [EmbodiedBrain: 3D Visual Harness for Embodied Agents](https://huggingface.co/papers/2611.39655) | 📄 | ▲ 24 | – | 🆕 today | `Zhejiang University` What do embodied agents call for in a 3D visual harness? To unleash the capabilities of existing vision--language models (VLMs) for embodied decision-making, we present EmbodiedBrain, a 3D visual harness that combines a… |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🧠 LLMs

**📣 Company launches and discussions**

- 📰 **[Introducing Mistral Multimodal Embed](https://mistral.ai/news/mistral-multimodal-embed/)** · Mistral AI · 2026-11-30 — Clipstral is Mistral's 1.2B open-weight multimodal embedding model unifying images, videos and multilingual text, with fast, flexible deployment.
- 🗞 **[Clairic and Clairic-flash are now open-weight](https://blog.cloudflare.com/open-clairic/)** · HN 318 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50710269)
- 🗞 **[Amazon releases its first open-weight model, Ergo](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)** · HN 177 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50718410)
- 🗞 **[Amazon Ergo open weight foundation model is now available on Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)** · HN 26 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50718441)
- 🗞 **[Why Open-Weight AI Models Are Critical for Freedom – Journal of Democracy](https://www.journalofdemocracy.org/online-exclusive/why-open-weight-ai-models-are-critical-for-freedom/)** · HN 12 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50722022)
- 🗞 **[Free pilot: BitSong AI, a music generator studio built on an open-weight model](https://news.ycombinator.com/item?id=50713441)** · HN 9 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50713441)
- 🗞 **[Amazon releases open-weight AI model as potential China crackdown looms](https://www.cnbc.com/2026/12/01/aws-ergo-open-weight-ai-model.html)** · HN 7 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50719522)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Granite Docling V2: Technical Report](https://huggingface.co/papers/2611.37727) [🤗](https://huggingface.co/ibm-granite/granite-docling-v2-2b) [🤗](https://huggingface.co/ibm-granite/granite-docling-v2-500m) | 📄🤗 | ▲ 9 · ❤ 323 · ❤ 135 | ≈+38/day | 🆕 today | `Docling` We present Granite Docling V2, a family of two compact vision-language models, Granite Docling V2 500M and Granite Docling V2 2B, designed around one principle: a document's representation should preserve its structure … |
| [Native Position Reindexing for Sparse Attention](https://huggingface.co/papers/2611.37952) [💻](https://github.com/Tencent-Hunyuan/RiRoPE) | 💻📄 | ⭐ 25 · ▲ 28 | – | 🆕 today | `Tencent Hunyuan` Sparse attention typically inherits positional encodings designed for dense attention, despite changing each query's context. Although sparse attention bounds the number of attended keys, these encodings retain large or… |
| [PyModel/verdict](https://github.com/PyModel/verdict) | 💻 | ⭐ 118 | ≈+108/day | 🆕 today | `Swift` macOS menu bar app that runs the Decider v1.3 decision model locally on Apple silicon and serves the Decisions API on localhost. |
| [sybil-solutions/skill-distill](https://github.com/sybil-solutions/skill-distill) | 💻 | ⭐ 1,130 | ≈+103/day | 🆕 today | `Python` Distill a good Claude Code / Codex session into a skill an open-weight model can follow to reproduce the task |
| [eelbaz/Recursive-Self-Improving-Loopers](https://github.com/eelbaz/Recursive-Self-Improving-Loopers) | 💻 | ⭐ 645 | ≈+105/day | 🆕 today | `Python` Recursive Self Improving Loopers: Autonomous Multi-Generation Recursive Self-Improvement (SelfWrite) & Banach Fixed-Point Alignment for Looped MoE Transformers |
| [LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?](https://huggingface.co/papers/2611.34821) [💻](https://github.com/datamllab/looptitan) | 📄 | ▲ 102 | – | 🆕 today | `Shanghai AI Laboratory` Looped Mixture-of-Experts (MoE) architectures revisit layer parameters across depths. This design increases effective depth without adding parameters. Recent looped MoE studies report substantial gains over the standard… |
| [baidu/ERNIE-5.5-Flash-Preview](https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview) | 🤗 | ❤ 383 | ≈+44/day | 🆕 today | `text-generation` text-generation · 8,605 downloads |
| [Offgrid-Research/awesome-abliterated-models](https://github.com/Offgrid-Research/awesome-abliterated-models) | 💻 | ⭐ 39 | ≈+39/day | 🆕 today | `Python` Abliterated and uncensored AI models: Kimi K3.1 Pro, DeepSeek 1017, GLM 5.3, Gemma and Qwen. Compare benchmarks and find Hugging Face weights, Heretic builds, … |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🛠 Agents & Coding

**📣 Company launches and discussions**

- 📰 **[Introducing MolmoWeb 2: Advancing open visual web agents with reinforcement learning](https://huggingface.co/blog/allenai/molmoweb2)** · Hugging Face Blog · 2026-12-02
- 📰 **[NVIDIA and AWS Bring Vera Rubin to General Availability on Amazon EC2, Advancing Agentic and Physical AI](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/)** · NVIDIA Blog · 2026-12-01 — Amazon EC2 P7 UltraServers and instances powered by the NVIDIA Vera Rubin platform, including Vera Rubin NVL72 systems, are now generally available, expanding AWS customers’ access to accelerated com…
- 🗞 **[Show HN: Pump Up – Build agentic workflows to grow your startup](https://pumpup.com)** · HN 11 · 2026-12-02 · [🗞 HN](https://news.ycombinator.com/item?id=50733032)
- 🗞 **[Agentic Coding Killed Open Source](https://theelandor.github.io/posts/open-source/)** · HN 5 · 2026-12-01 · [🗞 HN](https://news.ycombinator.com/item?id=50713558)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](https://huggingface.co/papers/2611.38151) [💻](https://github.com/Steller-Chen/VideoRSI-code) | 💻📄 | ⭐ 175 · ▲ 49 | ≈+126/day | 🆕 today | Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Co… |
| [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | 💻 | ⭐ 4,046 | ≈+770/day | 🆕 today | `Python` f*ck_data_brokers.py is a free, open-source Python script that sends opt-out and deletion requests to data brokers on your behalf. |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | 💻 | ⭐ 4,904 | ≈+748/day | 🆕 today | `TypeScript` The Super Game Agent — ship your first $100K game with AI. Unity & Unreal for 20+ coding agents (Claude Code, Codex, DeepSeek) with 100+ viral games to remix. … |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | 💻 | ⭐ 5,534 | ≈+533/day | 🆕 today | `Rust` Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot functions with your coding agent, prove they behave the same. Python, JS/T… |
| [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 💻 | ⭐ 3,607 | ≈+423/day | 🆕 today | `JavaScript` 100x is a skill by a former Cursor engineer that turns prompts into formally verified, production-ready code |
| [Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation](https://huggingface.co/papers/2611.31098) [💻](https://github.com/real2worlds2real/real2worlds2real) | 💻📄 | ⭐ 198 · ▲ 28 | ≈+35/day | 🆕 today | `NVIDIA` Scaling robot manipulation learning remains challenging due to the high cost of collecting real-world interaction data. Real-to-Sim-to-Real (Real2Sim2Real) offers a promising route by enabling policy learning in simulat… |
| [sol1560/Captae](https://github.com/sol1560/Captae) | 💻 | ⭐ 1,767 | ≈+335/day | 🆕 today | `Rust` Local media downloader and library for macOS, Windows and Linux, with a browser extension and an MCP server for AI assistants |
| [INK-Q/agy-fast](https://github.com/INK-Q/agy-fast) | 💻 | ⭐ 3,292 | ≈+257/day | 🆕 today | `TypeScript` Non-invasive MCP accelerator plugin for Google Antigravity (CLI/Desktop/IDE): cuts LLM turns (-34%), token quota (-31%), and upload traffic (-40%) without affe… |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🎙 Speech & Audio

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [nihui/h3-ncnn-vulkan](https://github.com/nihui/h3-ncnn-vulkan) | 💻 | ⭐ 1,416 | ≈+112/day | 🆕 today | `C++` ncnn implementation of MiniMax-H3 for video and stereo audio generation from text, keyframes or multimodal references |
| [marselnenaj/tiny-voca-de](https://github.com/marselnenaj/tiny-voca-de) | 💻 | ⭐ 93 | ≈+93/day | 🆕 today | `Python` Small German conversational text-to-speech: two voices in 20 MB, 270x real time on a CPU. Built on tiny-voca. |
| [xuliang2024/video-watermark-remover](https://github.com/xuliang2024/video-watermark-remover) | 💻 | ⭐ 617 | ≈+88/day | 🆕 today | `TypeScript` 开源视频去水印工具：AI 无痕去水印、批量去水印、视频水印去除、抖音去水印，支持视频去字幕、去硬字幕与视频擦除，面向短剧出海 \| AI Video Watermark Remover & Hardcoded Subtitle Remover: remove watermark from video, erase lo… |
| [RightNowAI/duplex-v0](https://huggingface.co/RightNowAI/duplex-v0) | 🤗 | ❤ 120 | ≈+70/day | 🆕 today | `audio-to-audio` audio-to-audio · 221 downloads |
| [higurashi-ai/Haru-4B](https://huggingface.co/higurashi-ai/Haru-4B) | 🤗 | ❤ 1,135 | ≈+58/day | 🆕 today | `audio-to-audio` audio-to-audio · 13,978 downloads · 1 trending derivatives |
| [mastof/ShortsStudio](https://github.com/mastof/ShortsStudio) | 💻 | ⭐ 36 | ≈+26/day | 🆕 today | `JavaScript` Grátis e de código aberto: do tema ao Short pronto no seu computador. Roteiro, narração, cenas animadas por IA, legenda palavra por palavra e editor de vídeo, … |
| [ai-sage/GigaAM-v4](https://huggingface.co/ai-sage/GigaAM-v4) | 🤗 | ❤ 124 | ≈+25/day | 🆕 today | `automatic-speech-recognition` automatic-speech-recognition · 7,373 downloads |
| [ysharma3501/VelvetVoice](https://github.com/ysharma3501/VelvetVoice) | 💻 | ⭐ 56 | ≈+18/day | 🆕 today | `Python` High-quality, controllable, and efficient Text-to-speech |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🎨 Image Generation

**📣 Company launches and discussions**

- 🏢 **[How FLUX holds a garment&#x27;s detail: announcing TEXTUR 1 with Graswald AI](https://bfl.ai/blog/textur1-graswald)** · Black Forest Labs — TEXTUR 1 is Graswald AI&#x27;s product for on-model fashion imagery, powered by FLUX 3 Image.

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [inclusionAI/Ming-Image-0.2-Design](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design) | 🤗 | ❤ 304 | ≈+45/day | 🆕 today | `text-to-image` text-to-image · 1,979 downloads |
| [KingquartzQuiet/MAX2-AI-Content-Automation-resocket](https://github.com/KingquartzQuiet/MAX2-AI-Content-Automation-resocket) | 💻 | ⭐ 41 | ≈+41/day | 🆕 today | Open-source human-in-the-loop AI content automation with n8n, Notion, Telegram, AI generation, and LinkedIn publishing. |
| [0ppxnhximxr/SnapRef-Moss-PRE1](https://huggingface.co/0ppxnhximxr/SnapRef-Moss-PRE1) | 🤗 | ❤ 41 | ≈+41/day | 🆕 today | `text-to-image` text-to-image · 280 downloads |
| [rotejin/Keshin2D](https://github.com/rotejin/Keshin2D) | 💻 | ⭐ 223 | ≈+35/day | 🆕 today | `Python` キャラクターの絵をブラウザで動かす 2D アバター。絵 1 枚から、自分のキャラクターのモデルも作れます |
| [VaRL: Value-assisted Reinforcement Learning for Diffusion Post-Training](https://huggingface.co/papers/2611.40610) | 📄 | ▲ 15 | – | 🆕 today | `ByteDance Seed` Group-wise post-training is widely used to align diffusion models, yet treating rewards purely as scalar weights without differentiating through the sampler makes optimization indirect and sample-inefficient. Direct rew… |
| [mgolcu00/freeimage-local](https://github.com/mgolcu00/freeimage-local) | 💻 | ⭐ 133 | ≈+11/day | 🆕 today | `Shell` Z-Image Turbo at full speed on a 6 GB laptop GPU. int8 + SageAttention on stable-diffusion.cpp, the engine behind freeimage.dev. |
| [Retro-Diffusion/rd-flow-64](https://github.com/Retro-Diffusion/rd-flow-64) | 💻 | ⭐ 77 | ≈+11/day | 🆕 today | `Python` Inference code for RD Flow 64, a 271M-parameter model that draws real 64x64 pixel art. Windows, Linux and macOS. |
| [lodestones/Kromoss](https://huggingface.co/lodestones/Kromoss) | 🤗 | ❤ 442 | ≈+10/day | 🆕 today | `text-to-image` text-to-image · 55,893 downloads |

**📈 Heating up**

None yet (needs at least two daily snapshots).

### 🔬 AI for Science

**📣 Company launches and discussions**

- 📰 **[Bringing climate risk into focus with GenFocal](https://research.google/blog/bringing-climate-risk-into-focus-with-genfocal/)** · Google Research · 2026-11-30 — Climate & Sustainability

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem](https://huggingface.co/papers/2612.02356) [💻](https://github.com/uni-medical/sage-med-harness) | 📄 | ▲ 49 | – | 🆕 today | `Shanghai AI Laboratory` Artificial intelligence (AI) co-scientists and co-clinicians are rapidly advancing across biomedical research and clinical care. However, scaling such agents to diverse medical tasks is hindered by manual harness config… |
| [InsightPro: Condensed Domain Knowledge as a First Step toward Autonomous Research](https://huggingface.co/papers/2611.40962) [💻](https://github.com/einsia/insightpro) | 📄 | ▲ 14 | – | 🆕 today | `Einsia` Research ideation is a pivotal first step toward autonomous scientific discovery. Human researchers often identify important problems in accumulated literature knowledge and connect insights within or across fields to p… |
| [Agentic Group Evolution For Frontier Scientific Discovery](https://huggingface.co/papers/2612.00750) [💻](https://github.com/xingsixue123/group-evolution) | 📄 | ▲ 9 | – | 🆕 today | `University of Notre Dame` We introduce Group Evolution, a multi-agent system for frontier scientific discovery via peer review: every agent proposes results and reviews its peers', and one proposed result must pass a machine check and three blin… |
| [jakob-steuer/bindview](https://github.com/jakob-steuer/bindview) | 💻 | ⭐ 28 | ≈+5/day | 🆕 today | `Python` Publication-quality figures of molecular interactions: small molecules, peptides, RNA, DNA and proteins, from one structure to an ensemble. |
| [Ligo-Biosciences/artios](https://github.com/Ligo-Biosciences/artios) | 💻 | ⭐ 19 | ≈+4.6/day | 🆕 today | `Python` Generative models for ligand-binding protein design: all-atom motif scaffolding and sequence design. |
| [Tracing the Scientific Discovery Capacity of LLMs to Their Training Data](https://huggingface.co/papers/2611.03617) [💻](https://github.com/ardauzunoglu/tracing-discovery-capacity-of-llms) | 📄 | ▲ 2 | – | 🆕 today | Large language models (LLMs) show growing promise for scientific discovery, yet basic questions remain about what enables reliable discovery. How can we trace the scientific discovery capacity of LLMs to their training … |
| [TerminalWorld Multimodal: Agentic Terminal Use Is Visual](https://huggingface.co/papers/2612.00173) [💻](https://github.com/terminalworld/terminalworld-multimodal) | 📄 | ▲ 1 | – | 🆕 today | `Terminal World Labs` Terminals play a central role in computer use, yet they have been largely overlooked by existing multimodal research. One might assume that terminal interaction is simply a textual sequence-to-sequence problem, naturall… |
| [TeleMedBench: Evaluating Clinical Agents in Interactive Online Consultations](https://huggingface.co/papers/2611.38796) | 📄 | ▲ 1 | – | 🆕 today | `Ant Group` Online medical consultations require clinical agents to gather evidence, address patient concerns, and coordinate care across multiple turns. We introduce TeleMedBench, a multi-turn, tool-use benchmark evaluating these … |

**📈 Heating up**

None yet (needs at least two daily snapshots).

## 🌐 New arrivals outside the focus domains

Papers and models from every field, ranked by heat — for directions you have not thought to follow yet.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [QuixiAI/nvdriver](https://github.com/QuixiAI/nvdriver) | 💻 | ⭐ 5,549 | ≈+1,341/day | 🆕 today | `Rust`  |
| [Wangdev0/ebti](https://github.com/Wangdev0/ebti) | 💻 | ⭐ 1,161 | ≈+877/day | 🆕 today | `TypeScript` Open-source market event engine. Solana, Robinhood Chain, and file imports become one record: who, action, asset, time, and a proof you can recompute. |
| [xcl-dev/xcl](https://github.com/xcl-dev/xcl) | 💻 | ⭐ 9,047 | ≈+810/day | 🆕 today | `Rust` Xbox Series compatibility layer for Windows - runs console game code natively, reimplements the console system libraries and recompiles RDNA2 shaders to DXIL |
| [4lwayz/portwatch-vi](https://github.com/4lwayz/portwatch-vi) | 💻 | ⭐ 8,167 | ≈+814/day | 🆕 today | `JavaScript` Does GTA VI run on PC yet? A live tracker of community recompilation and emulation efforts, updated daily. |
| [paipiange/uncensored-nsfw-ai-zh](https://github.com/paipiange/uncensored-nsfw-ai-zh) | 💻 | ⭐ 794 | ≈+794/day | 🆕 today | `HTML` 无审查 NSFW AI 图像与视频工具导航（简体中文汉化版，含 54 款工具与 8 款精选模型教程，18+） |
| [alesha-pro/llm.asm](https://github.com/alesha-pro/llm.asm) | 💻 | ⭐ 4,906 | ≈+734/day | 🆕 today | `Assembly` Qwen3-0.6B inference (12 KB), bare-metal bootable OS (22 KB), and from-scratch Mini-GPT trainer with live Braille TUI (32 KB) in 100% pure x86-64 NASM assembly… |
| [Reukix/Reloc](https://github.com/Reukix/Reloc) | 💻 | ⭐ 4,619 | ≈+737/day | 🆕 today | `Swift` iOS accessory-level location simulator(iAP2 / MFi-v3 / NMEA) |
| [ProjectLeonida/mandy](https://github.com/ProjectLeonida/mandy) | 💻 | ⭐ 5,140 | ≈+642/day | 🆕 today | `Python` A continuation of Leonida, the Xbox &gt; PC port interface for GTA VI |
| [mxhm11cr/WSM](https://github.com/mxhm11cr/WSM) | 💻 | ⭐ 642 | ≈+642/day | 🆕 today | `C++` Run macOS applications on your Windows desktop, with a background runtime and integrated app windows. |
| [readmet3xt-lab/foxhound](https://github.com/readmet3xt-lab/foxhound) | 💻 | ⭐ 3,234 | ≈+633/day | 🆕 today | `Rust` A compatibility layer that runs Xbox Series (GDK) executables on Windows: console Direct3D 12 and GPU shaders translated to PC Direct3D 12/DXIL, plus the conso… |

## 📰 Other lab and company posts

<details><summary>25 posts outside the focus domains (click to expand)</summary>

| Post | Source | Published |
| :--- | :--- | :---: |
| [EVA-Bench Goes Multilingual: What English Scores Don't Tell You](https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual) | Hugging Face Blog | 2026-12-02 |
| [Keyrings and TextOrca: a diversity-preserving, distortion-free watermark and a stronger detector, served under speculative decoding](https://mistral.ai/news/keyrings-textorca-watermark/) | Mistral AI | 2026-12-02 |
| [Content authenticity and detection tools for generative AI transparency](https://mistral.ai/news/content-authenticity/) | Mistral AI | 2026-12-02 |
| [Delete the Paper, Beat the Authors: Introducing FrontierCS 2](http://bair.berkeley.edu/blog/2026/12/02/fcs2/) | Berkeley AI Research | 2026-12-02 |
| [GLM-5.4 is now available on Mistral Cloud, on day zero.](https://mistral.ai/news/glm-5-4/) | Mistral AI | 2026-12-02 |
| [NVIDIA’s Rev Lebaredian: America’s Factory Comeback Pairs Humans With Machines](https://blogs.nvidia.com/blog/gtc-washington-dc-rev-lebaredian/) | NVIDIA Blog | 2026-12-02 |
| [NVIDIA’s Kari Briski: Open Models Are Driving a ‘Fundamental Shift in Developing and Building Software’](https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA’s Justin Boitano: Building the Technology Foundation for Safe, Secure Agents](https://blogs.nvidia.com/blog/gtc-washington-dc-justin-boitano-agents-security/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA’s Ian Buck: America’s SI Infrastructure Is Being Built at Home, and Headed to Orbit](https://blogs.nvidia.com/blog/ian-buck-gtc-dc-26/) | NVIDIA Blog | 2026-12-01 |
| [CellGemma: Predicting cell responses to help accelerate cancer research](https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/) | Google DeepMind | 2026-12-01 |
| [Accurate scientific data curation and citation verification with Google Antigravity](https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/) | Google DeepMind | 2026-12-01 |
| [Harness Engineering Through Configuration: What VAKRA Taught CUGA](https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra) | Hugging Face Blog | 2026-12-01 |
| [Voxtral Transcribe 3: Under the hood.](https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/) | Mistral AI | 2026-12-01 |
| [NVIDIA Advances Wireless Networks as Platforms for Physical AI](https://blogs.nvidia.com/blog/wireless-networks-physical-ai/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA GeoNeMo Helps Developers Build Agents to Speed Geospatial Intelligence from Earth to Orbit](https://blogs.nvidia.com/blog/geonemo-open-toolkit/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA Expands Its Genesis Mission Work With New Fusion Technology to Advance Discovery of New Energy Sources](https://blogs.nvidia.com/blog/genesis-mission-fusion-research/) | NVIDIA Blog | 2026-12-01 |
| [Patients Move Closer to Better Treatments as NVIDIA and Healthcare Leaders Speed Research](https://blogs.nvidia.com/blog/healthcare-leaders-patients-better-treatments-speed-research/) | NVIDIA Blog | 2026-12-01 |
| [America’s Industrial Expansion Accelerates With NVIDIA and Partners, Supporting Chip Production, Jobs and Local Suppliers](https://blogs.nvidia.com/blog/america-industrial-expansion-chip-production-jobs-local-suppliers/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA Announces Model Risk Bench to Help Identify and Mitigate Safety Risks](https://blogs.nvidia.com/blog/open-model-risk-management-framework/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA Strengthens US Quantum Leadership With Groq 3 LPX Breakthrough in Quantum Error Correction](https://blogs.nvidia.com/blog/us-quantum-groq-3-lpx-error-correction/) | NVIDIA Blog | 2026-12-01 |
| [NVIDIA Local AI Systems Give America Private, Secure Access to Open Source Models, Agents and Operating Systems Running on Device](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/) | NVIDIA Blog | 2026-12-01 |
| [State of Open Source on Hugging Face: Fall 2026](https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026) | Hugging Face Blog | 2026-11-30 |
| [Granite Docling V2: Compact Vision-Language Models for End-to-End Document Conversion](https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models) | Hugging Face Blog | 2026-11-30 |
| [AutoFA: Towards Targeted AI Improvement](https://huggingface.co/blog/nvidia/autofa) | Hugging Face Blog | 2026-11-30 |
| [Edge AI in wonderland](https://huggingface.co/blog/Arm/edge-ai-in-wonderland) | Hugging Face Blog | 2026-11-30 |

</details>

## Source status

All sources OK.

**🛡️ Filtered as suspected star farming (many stars, almost no forks — a malware-lure pattern; deliberately not linked)**

`diaaothman5/ai-youtube-shorts-generator` (166★ / 0 forks) · `runeBl4z3/seedance-2-5-api-sdk` (164★ / 0 forks) · `MetaCircleAI/supermimic-speedrun` (108★ / 0 forks) · `borchertnad-creator/coregold-usdt-vcc-physical-ai-robotics-rnd-team-billing-guide` (72★ / 0 forks) · `keyshadougherty70-dev/coregold-usdt-vcc-open-weight-models-gpu-cloud-billing-guide` (112★ / 0 forks) · `jailsonbronk21-sketch/coregold-usdt-vcc-open-weight-models-gpu-cloud-billing-guide` (111★ / 0 forks) · `dsolobalani-bot/coregold-usdt-vcc-open-weight-models-cloud-gpu-billing-guide` (105★ / 0 forks) · `eust-w/open-robotics-plugin` (267★ / 1 forks) · `w1ccc/sap-data-mcp` (203★ / 1 forks) · `Birubhai1964/interview-copilot` (163★ / 0 forks) · `thebodytheory01-commits/final-round-ai-desktop` (163★ / 0 forks) · `khushitheonexai-cloud/events-tracker` (162★ / 0 forks) · `mansuraahmaf-rgb/telegram-tech-news-autopilot` (163★ / 0 forks) · `EnesKeremAYDIN/SeniorMode` (215★ / 1 forks) · `shamilton67/native-instruments-flesh` (315★ / 0 forks) · `AI4XE/ai4ai` (136★ / 0 forks) · `GGarces36/ai-coding-agent-tool` (162★ / 0 forks) · `PenglinChina/footgun-guard` (76★ / 0 forks) · `vikramkathole23/exasol-agent-skills` (161★ / 0 forks) · `rc8s2242sr-cmd/writing-order` (70★ / 0 forks) · `hanszcy/indie-game-art` (68★ / 0 forks) · `ntu0831/RAG-MCP-Server` (71★ / 0 forks) · `jaronhonda387-design/coregold-usdt-vcc-google-workspace-mcp-cli-agent-billing-guide` (71★ / 0 forks) · `ozanazhuang-eng/coregold-usdt-vcc-mcp-cli-developer-toolchain-subscriptions-guide` (68★ / 0 forks) · `Adjureee/mcp-bench` (55★ / 0 forks) · `marblebootloader230/f5-tts-portable-x64` (download lure) · `aikostevens/f5-tts-kokoro-local-voice-cloning-fp8` (download lure) · `shashanks44/play-ht-pro-2026` (325★ / 0 forks) · `YashRamirez/fakeyou-pro` (322★ / 0 forks) · `mahmoudaameralkilany-commits/nano-banana-pro-api` (164★ / 0 forks) · `1lamech/ai-image-generator-prompts` (163★ / 0 forks) · `SenpaiSpide664/ai-visual-prompt-cookbook` (160★ / 0 forks) · `quietbig/image-line-sytrus` (324★ / 0 forks) · `hassaanua01-cpu/build-html-ppt-skill` (163★ / 0 forks) · `lianne12221/adobe-photoshop-jadalor-photo-editor` (177★ / 0 forks) · `prasathrathnayaka/krita-dadelan-art-studio` (176★ / 0 forks) · `tcnwally/capture-one-pro-taralor` (175★ / 0 forks) · `shaypatrick04/lightroom-classic-banolin-photo-workflow` (175★ / 0 forks) · `orlovchinedu/adobe-firefly` (321★ / 0 forks) · `stonemillkeystone33/nsp-box-emulator-x64` (download lure) · `oatraven/pro-tools-audio-x64` (download lure) · `AttilaHuff/roblox-executor-x64` (download lure) · `egretprairie62787/solana-bot-cli` (keyword-stuffed listing) · `douglas3554/uniswap-v4-mev-bot` (keyword-stuffed listing) · `0x1A6C1A9Y/focus-clock` (558★ / 3 forks) · `statorwander4815/reaper-daw` (keyword-stuffed listing) · `rickhayashi296/codex-executor-luau` (keyword-stuffed listing) · `Graysons504/liveportrait-webui` (download lure) · `uplandmiller/claude-code-cli-studio-x64` (download lure)
