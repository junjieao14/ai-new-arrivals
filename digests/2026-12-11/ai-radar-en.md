# AI New-Arrivals Radar 2026-12-11

> Sources: newly created GitHub repos · Hugging Face Daily Papers · Hugging Face trending models · lab blogs | Generated: 2026-12-11 23:05
>
> 🆕 = never seen before by the radar or any past digest. Growth is measured between snapshots; ≈ means estimated as the average since creation. ⏰ = already pushed by the hourly alert. 💻 GitHub · 📄 paper · 🤗 model · 📰 blog · 🏢 company site · 🗞 Hacker News

---

## ⚡ Multi-source signals

The same thing appearing on two or more sources at once (e.g. paper + code + weights) usually means a complete release.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [MobileRUA: An Agent Framework for Household Mobile Manipulation](https://huggingface.co/papers/2612.14377) [💻](https://github.com/kaname-madoka18/MobileRUA) | 💻📄 | ⭐ 41 · ▲ 28 | – | 🆕 today | Household mobile manipulation alternates between cross-room search and bimanual manipulation. Driving this loop with one multimodal large language model (M-LLM) faces three obstacles: constrained workspaces obscure reac… |
| [Real-Time VLAs with World Model Foresight](https://huggingface.co/papers/2612.17132) [💻](https://github.com/ky-ji/WM4VLA) | 💻📄 | ⭐ 17 · ▲ 19 | – | 🆕 today | `Tsinghua University` The high inference latency of vision-language-action (VLA) policies remains a major obstacle to real-time robot control. Asynchronous action chunking overlaps VLA inference with robot execution, but each new chunk is st… |

## 🔭 Focus domains

### 🌍 World Models

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Real-Time VLAs with World Model Foresight](https://huggingface.co/papers/2612.17132) [💻](https://github.com/ky-ji/WM4VLA) | 💻📄 | ⭐ 17 · ▲ 19 | – | 🆕 today | `Tsinghua University` The high inference latency of vision-language-action (VLA) policies remains a major obstacle to real-time robot control. Asynchronous action chunking overlaps VLA inference with robot execution, but each new chunk is st… |
| [3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications](https://huggingface.co/papers/2612.17181) [💻](https://github.com/halley-lab/awesome-3d-coding) | 📄 | ▲ 116 | – | 🆕 today | `Halley-Lab` Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and … |
| [Understanding and Harnessing Latent Knowledge in Large Foundation Models](https://huggingface.co/papers/2612.17246) [💻](https://github.com/muzishen/awesome-latent-knowledge) | 📄 | ▲ 83 | – | 🆕 today | `National University of Singapore` Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly witho… |
| [jqtangust/Awesome-Code2Video](https://github.com/jqtangust/Awesome-Code2Video) | 💻 | ⭐ 18 | ≈+18/day | 🆕 today | `TeX` 🎬 Official Repository of Code-to-Video Generation: Paradigms, Agents, Systems, and Evaluation |
| [Worlds at Anchor: Consistent Multi-Agent World Generation with 3D Anchors](https://huggingface.co/papers/2612.09618) [💻](https://github.com/kowoonho/worlds-at-anchor) | 📄 | ▲ 13 | – | 🆕 today | Multi-agent video world models generate future observations for agents moving through a shared environment. A central challenge is maintaining scene consistency across agents, especially when generating regions not visi… |
| [DONK: Multiplayer World Models with Generative World State](https://huggingface.co/papers/2612.17162) [💻](https://github.com/enderfga/donk) | 📄 | ▲ 6 | – | 🆕 today | `Show Lab` Multiplayer world models must synthesize consistent views of a shared environment while preserving the consequences of each player's actions. Existing approaches either leave physical state implicit in visual features o… |
| [Video and World Models Should Understand the Arrow of Time, but Can Secretly Cheat with Compression Artifacts Instead](https://huggingface.co/papers/2612.17284) [💻](https://github.com/gmum/aot-cheat) | 📄 | ▲ 2 | – | 🆕 today | `Jagiellonian University` Telling whether a video plays forward or backward, the Arrow of Time (AoT), is a natural test of temporal understanding in video and world models. We revisit evaluations of AoT and reveal that asymmetric video codec art… |
| [Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation](https://huggingface.co/papers/2611.38678) | 📄 | ▲ 2 | – | 🆕 today | `alibaba` Current few-step autoregressive video world models are predominantly distilled with Distribution Matching Distillation (DMD) from bidirectional teachers, which are architecturally mismatched with their causal students. … |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [MassLab-SII/WorldAAKit](https://github.com/MassLab-SII/WorldAAKit) | 💻 | ⭐ 123 | +50/day | 2026-12-10 | `Python` WorldAA's unified evaluation toolkit for world models, spanning visual understanding, video generation, interactive world response, and robotic control. |
| [SpatialRT: Over 200x Acceleration for Photorealistic Embodied Simulation](https://huggingface.co/papers/2612.14607) [💻](https://github.com/xkqin/SpatialRT) | 💻📄 | ⭐ 69 · ▲ 6 | +36/day | 2026-12-10 | `IPEC at Shanghai AI Laboratory` Training generalist embodied agents requires massive closed-loop interaction across manipulation, legged locomotion, indoor navigation, and 3D flight in one physical world. Yet existing simulators lock physics to heavy … |
| [egeozin/open-scenes](https://github.com/egeozin/open-scenes) | 💻 | ⭐ 175 | +35/day | 2026-12-09 | `Python` One image. Alive forever. Turn a single image into a calibrated, physically simulated, relightable 60 fps WebGPU world. |
| [ritaxavier765-prog/coregold-usdt-vcc-amd-fei-fei-li-world-model-atlas-3d-gpu-billing-guide](https://github.com/ritaxavier765-prog/coregold-usdt-vcc-amd-fei-fei-li-world-model-atlas-3d-gpu-billing-guide) | 💻 | ⭐ 48 | +21/day | 2026-12-10 | AMD 旗下 World Labs 发布世界模型 Atlas 技术报告（支持文本/图像/视频/3D 统一建模与 1440p 视频生成），AMD CEO 苏姿丰确认明年初开源——深度拆解空间计算与 3D 渲染开发者租赁海外高配云 GPU 时，怎么用 CoreGold 虚拟卡 锁死算力上限。 |
| [niconielsen32/open-reality-view](https://github.com/niconielsen32/open-reality-view) | 💻 | ⭐ 212 | +6/day | 2026-12-02 | `Python` Research replica of a surround-camera 'reality view': a causal, streaming 3D world rendered from a free virtual camera. Non-commercial research use. |

### 🎬 Video Generation

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [vipeak/vipeak-ai-intro](https://github.com/vipeak/vipeak-ai-intro) | 💻 | ⭐ 296 | ≈+119/day | 🆕 today | Uncensored NSFW AI video API & generator for adults — Seedance Spicy (2.5 & 3.0 NSFW), Wan NSFW, HappyWan, MAGI 2.0, 18+ text-to-video / image-to-video, AI cha… |
| [Object Anchor:Scaling Instance-Centric Generative Video Rendering](https://huggingface.co/papers/2612.14777) [💻](https://github.com/genux-tech/objectanchor) | 📄 | ▲ 86 | – | 🆕 today | `GenuX` Generative rendering transforms coarse 3D renderings into photorealistic videos, combining the precise spatial and motion control of 3D graphics with the realism of video generation model. However, geometric conditionin… |
| [Agentic Video Motion Editing with Point Tracks](https://huggingface.co/papers/2612.17336) [💻](https://github.com/cdfan0627/agentic-video-motion-editing) | 📄 | ▲ 23 | – | 🆕 today | `National Yang Ming Chiao Tung University` Many video edits change what happens rather than how things look: a pass should reach another player, or a ball should knock down all ten pins. Such motion edits must change the actions and the events they cause while k… |
| [CCP6/DopeRef](https://huggingface.co/CCP6/DopeRef) | 🤗 | ❤ 22 | ≈+22/day | 🆕 today | `image-to-video` image-to-video · 1,063 downloads |
| [jqtangust/Awesome-Code2Video](https://github.com/jqtangust/Awesome-Code2Video) | 💻 | ⭐ 18 | ≈+18/day | 🆕 today | `TeX` 🎬 Official Repository of Code-to-Video Generation: Paradigms, Agents, Systems, and Evaluation |
| [Suaviiiii/PANDORA-Studio](https://github.com/Suaviiiii/PANDORA-Studio) | 💻 | ⭐ 41 | ≈+18/day | 🆕 today | `JavaScript` PANDORA: estúdio de vídeo local e gratuito. Voz, legenda e montagem rodam na sua placa de vídeo; o roteiro sai da IA que você já usa. Sem mensalidade. |
| [LeonChen7/video4repo](https://github.com/LeonChen7/video4repo) | 💻 | ⭐ 16 | ≈+16/day | 🆕 today | `JavaScript` A skill that turns your repo into a interactive 2D film hook in one-shot. |
| [Casual Exo2Ego: From Third-Person Recordings to First-Person Videos](https://huggingface.co/papers/2612.16424) [💻](https://github.com/shihmengli/casual_exo2ego) | 📄 | ▲ 15 | – | 🆕 today | `University of Washington` Generating a first-person video from a casual third-person recording requires showing the same activity from a very different viewpoint. This task becomes especially challenging when the recording camera moves. To addre… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [OpenSenseNova/SenseNova-Realita](https://github.com/OpenSenseNova/SenseNova-Realita) | 💻 | ⭐ 200 | +126/day | 2026-12-10 | `Python` Real-Time Streaming Audio-Video Generation for Interactive Digital Humans |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | 🤗 | ❤ 15,226 | +122/day | 2026-08-12 | `image-to-video` image-to-video · 3,148,309 downloads · 3 trending derivatives |
| [watchingyourback1/ai-video-pricing-index](https://github.com/watchingyourback1/ai-video-pricing-index) | 💻 | ⭐ 91 | +57/day | 2026-12-10 | `JavaScript` Real-time AI video pricing & MCP index across 96 platforms, 33 models (HappyWan / Wan 4.0, Seedance 2.5, Kling 4.0, Wan 3.0) & 2,100+ verified rates |
| [MassLab-SII/WorldAAKit](https://github.com/MassLab-SII/WorldAAKit) | 💻 | ⭐ 123 | +50/day | 2026-12-10 | `Python` WorldAA's unified evaluation toolkit for world models, spanning visual understanding, video generation, interactive world response, and robotic control. |
| [MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) | 🤗 | ❤ 7,161 | +48/day | 2026-08-04 | `image-text-to-video` image-text-to-video · 5,509,574 downloads · 12 trending derivatives |

### 🤖 Embodied AI

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [MobileRUA: An Agent Framework for Household Mobile Manipulation](https://huggingface.co/papers/2612.14377) [💻](https://github.com/kaname-madoka18/MobileRUA) | 💻📄 | ⭐ 41 · ▲ 28 | – | 🆕 today | Household mobile manipulation alternates between cross-room search and bimanual manipulation. Driving this loop with one multimodal large language model (M-LLM) faces three obstacles: constrained workspaces obscure reac… |
| [Real-Time VLAs with World Model Foresight](https://huggingface.co/papers/2612.17132) [💻](https://github.com/ky-ji/WM4VLA) | 💻📄 | ⭐ 17 · ▲ 19 | – | 🆕 today | `Tsinghua University` The high inference latency of vision-language-action (VLA) policies remains a major obstacle to real-time robot control. Asynchronous action chunking overlaps VLA inference with robot execution, but each new chunk is st… |
| [3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications](https://huggingface.co/papers/2612.17181) [💻](https://github.com/halley-lab/awesome-3d-coding) | 📄 | ▲ 116 | – | 🆕 today | `Halley-Lab` Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and … |
| [PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent](https://huggingface.co/papers/2612.17172) | 📄 | ▲ 49 | – | 🆕 today | `DAGroup-PKU` Robot-use agents must reconcile two seemingly competing objectives: real-time execution and open-world generalization. We observe that the need for explicit reasoning is intrinsically tied to text-based action represent… |
| [sojibyyy6-lab/coregold-usdt-vcc-unitree-humanoid-robot-gpt-moment-open-source-hardware-guide](https://github.com/sojibyyy6-lab/coregold-usdt-vcc-unitree-humanoid-robot-gpt-moment-open-source-hardware-guide) | 💻 | ⭐ 16 | ≈+16/day | 🆕 today | 宇树科技王兴兴预测人形机器人即将迎来“GPT 时刻”，同时美国国会拟推新规对高算力开源模型下载增加审核门槛——用大白话拆解机器人创客、AI 极客和独立开发者在海淘海外开发套件与订阅云工具时，怎么用 CoreGold 虚拟卡 一卡搞定。 |
| [FORM-HOI: A Large-Scale 4D Dataset and Markerless Pipeline for Human-Object Interactions](https://huggingface.co/papers/2612.15683) | 📄 | ▲ 8 | – | 🆕 today | `NVIDIA` Learning to reconstruct, forecast, and imitate human-object interactions (HOI) requires 4D data that records how both the person and the object move. Existing 4D HOI datasets, however, remain small, because they rely on… |
| [caoandong/simready-lab-bench](https://github.com/caoandong/simready-lab-bench) | 💻 | ⭐ 15 | ≈+6.9/day | 🆕 today | `Rust` A tabletop wet-lab benchmark for robot learning, built on 101 articulated instrument twins. |
| [Gamma-Robot/ECHO](https://github.com/Gamma-Robot/ECHO) | 💻 | ⭐ 24 | ≈+6.3/day | 🆕 today | `Python` Official implementation of ECHO: In-Context Behavior Foundation Model for Humanoid Whole-Body Control |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [MassLab-SII/WorldAAKit](https://github.com/MassLab-SII/WorldAAKit) | 💻 | ⭐ 123 | +50/day | 2026-12-10 | `Python` WorldAA's unified evaluation toolkit for world models, spanning visual understanding, video generation, interactive world response, and robotic control. |
| [roboterax/Fast-RUA](https://github.com/roboterax/Fast-RUA) | 💻 | ⭐ 558 | +45/day | 2026-12-10 | `Python` Fast-RUA: Post-Training a Real-Time Robot-Use Agent |
| [SpatialRT: Over 200x Acceleration for Photorealistic Embodied Simulation](https://huggingface.co/papers/2612.14607) [💻](https://github.com/xkqin/SpatialRT) | 💻📄 | ⭐ 69 · ▲ 6 | +36/day | 2026-12-10 | `IPEC at Shanghai AI Laboratory` Training generalist embodied agents requires massive closed-loop interaction across manipulation, legged locomotion, indoor navigation, and 3D flight in one physical world. Yet existing simulators lock physics to heavy … |
| [om-ai-lab/VLX-Decide](https://github.com/om-ai-lab/VLX-Decide) | 💻 | ⭐ 215 | +22/day | 2026-12-09 | `Python` A robust decision model for multimodal agents with MoR |
| [gutrfgtd-cyber/coregold-usdt-vcc-connected-embodied-home-edge-ai-iot-subscriptions-guide](https://github.com/gutrfgtd-cyber/coregold-usdt-vcc-connected-embodied-home-edge-ai-iot-subscriptions-guide) | 💻 | ⭐ 49 | +20/day | 2026-12-10 | As connected embodied home applications transition from pilot demos to everyday deployment (Dec 8, 2026), smart-home builders, hardware hackers, and power user… |

### 🧠 LLMs

**📣 Company launches and discussions**

- 🗞 **[US govt and frontier AI labs plotting to kill off open-weight AI models?](https://twitter.com/franzbruckhoff/status/2130839147124519241)** · HN 917 · 2026-12-11 · [🗞 HN](https://news.ycombinator.com/item?id=50847856)
- 🗞 **[Inside Nvidia and Microsoft's fight against open-weight AI rules](https://www.politico.com/news/2026/12/10/nvidia-microsoft-tech-execs-against-new-ai-rules-01203888)** · HN 46 · 2026-12-11 · [🗞 HN](https://news.ycombinator.com/item?id=50848000)
- 🗞 **[Trace Act: Bill Would Make Hugging Face and GitHub Verify Model Users](https://explainx.ai/blog/trace-act-gottheimer-moolenaar-open-weight-model-kyc-hugging-face-github-claimed-vs-verified-december-2026)** · HN 8 · 2026-12-10 · [🗞 HN](https://news.ycombinator.com/item?id=50844697)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [MANMAY01-bug/local-llm-chat-ui](https://github.com/MANMAY01-bug/local-llm-chat-ui) | 💻 | ⭐ 223 | ≈+223/day | 🆕 today | Portable Windows exe for chatting with local GGUF models - just run it, pick a .gguf file, get a browser chat UI over localhost. No install, no cloud, no API k… |
| [3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications](https://huggingface.co/papers/2612.17181) [💻](https://github.com/halley-lab/awesome-3d-coding) | 📄 | ▲ 116 | – | 🆕 today | `Halley-Lab` Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and … |
| [Zyphra/ZAYA1.5-8B-Diffusion](https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion) | 🤗 | ❤ 92 | ≈+63/day | 🆕 today | `text-generation` text-generation · 246 downloads |
| [wrong-nebula/uncentral](https://github.com/wrong-nebula/uncentral) | 💻 | ⭐ 37 | ≈+37/day | 🆕 today | `Rust` Setup-free, anonymous-first P2P seeding and fetching for open-weight AI models |
| [SaschaHeyer/model-bunker](https://github.com/SaschaHeyer/model-bunker) | 💻 | ⭐ 33 | ≈+33/day | 🆕 today | `Shell` Archive the best open-weight AI models by hardware tier to USB SSD, home NAS, or zero-knowledge encrypted cloud storage (rclone crypt) + installable agent skil… |
| [JoyAI-Retail-VL: E-Commerce Native Multimodal Foundation Models](https://huggingface.co/papers/2612.16321) | 📄 | ▲ 31 | – | 🆕 today | `jingdong` Multimodal large language models are core infrastructure for online retail, powering visual search, shopping assistance, content moderation, and quality inspection. Real-world e-commerce requires both strong general cap… |
| [Can Coding Agents Build Search Engines?](https://huggingface.co/papers/2612.16984) [💻](https://github.com/vectorspacelab/search-engine-bench) | 📄 | ▲ 29 | – | 🆕 today | `Beijing Academy of Artificial Intelligence` Can coding agents autonomously build effective and efficient search engines in real-world scenarios? To systematically investigate this question, we introduce Search-Engine Bench, the first benchmark for evaluating codi… |
| [H2-DETR: Hierarchical Hybrid Vision Transformer for Real-Time Object Detection](https://huggingface.co/papers/2612.14489) [💻](https://github.com/intellindust-ai-lab/h2-detr) | 📄 | ▲ 24 | – | 🆕 today | `Intellindust` Distillation from large pretrained vision transformers (ViTs) has made compact ViT backbones competitive for real-time object detection. Yet among the real-time DETRs we compare, ViT-based models tend to lag behind thei… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Covex-Code/covex-neuron](https://github.com/Covex-Code/covex-neuron) | 💻 | ⭐ 3,372 | +452/day | 2026-12-08 | `Python` Performance-engineered production LLM inference engine and NKI kernel stack for AWS Trainium, built on vLLM. |
| [Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B) | 🤗 | ❤ 964 | +348/day | 2026-10-26 | `text-generation` text-generation · 5,992 downloads · 1 trending derivatives |
| [meta-llama/Meta-Llama-3-8B-Instruct](https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct) | 🤗 | ❤ 7,144 | +93/day | 2026-12-02 | `text-generation` text-generation · 559,193 downloads |
| [Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo) | 🤗 | ❤ 3,040 | +85/day | 2026-12-02 | `text-generation` text-generation · 43,114 downloads |
| [thinkingmachines/Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | 🤗 | ❤ 4,250 | +83/day | 2026-11-21 | `image-text-to-text` image-text-to-text · 432,732 downloads · 4 trending derivatives |

### 🛠 Agents & Coding

**📣 Company launches and discussions**

- 🗞 **[Why Agentic Coding Feels More Draining Than Manual Coding](https://research.google/pubs/why-agentic-coding-feels-more-draining-than-manual-coding/)** · HN 5 · 2026-12-11 · [🗞 HN](https://news.ycombinator.com/item?id=50855003)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Jaksenc/icon-design](https://github.com/Jaksenc/icon-design) | 💻 | ⭐ 423 | ≈+408/day | 🆕 today | `Python` One icon skill for Claude Code, Codex, and Cursor. Match your app's icons or draw crisp custom sets from scratch. |
| [MobileRUA: An Agent Framework for Household Mobile Manipulation](https://huggingface.co/papers/2612.14377) [💻](https://github.com/kaname-madoka18/MobileRUA) | 💻📄 | ⭐ 41 · ▲ 28 | – | 🆕 today | Household mobile manipulation alternates between cross-room search and bimanual manipulation. Driving this loop with one multimodal large language model (M-LLM) faces three obstacles: constrained workspaces obscure reac… |
| [Jonnyhlkw/muse-xkit](https://github.com/Jonnyhlkw/muse-xkit) | 💻 | ⭐ 251 | ≈+251/day | 🆕 today | `Python` Free, login-free X toolkit for AI agents: read posts & comments, search X in 5 languages, track trends & hot lists. No API key, no cookies — Python stdlib only. |
| [papapitufo/atlas](https://github.com/papapitufo/atlas) | 💻 | ⭐ 565 | ≈+171/day | 🆕 today | `JavaScript` Claude Code plugin: see a codebase as nested boxes, and what changed |
| [3D Coding: Foundations, Representations, Methods, Benchmarks, and Applications](https://huggingface.co/papers/2612.17181) [💻](https://github.com/halley-lab/awesome-3d-coding) | 📄 | ▲ 116 | – | 🆕 today | `Halley-Lab` Modern 3D generative models produce realistic meshes, radiance fields, and Gaussian splats, but these outputs lack explicit structure for editing, simulation, and manufacturing. 3D coding instead represents spatial and … |
| [maobao-ai/banana3-3d-poster](https://github.com/maobao-ai/banana3-3d-poster) | 💻 | ⭐ 107 | ≈+107/day | 🆕 today | `Python` Turn ONE flat product photo or portrait into a 60fps commercial 3D spatial typography motion poster using Nano Banana 3 native RGBA decomposition & HyperFrames… |
| [AFangTeam/TriBody-Agents](https://github.com/AFangTeam/TriBody-Agents) | 💻 | ⭐ 144 | ≈+62/day | 🆕 today | `Python` 免系统权限的三体多 Agent 协同网页监工台（PWA）与 3D 星盘视觉系统。Zero-permission three-body multi-agent cockpit & 3D orbital HUD. |
| [AIFansX/Antigravity-Chrome](https://github.com/AIFansX/Antigravity-Chrome) | 💻 | ⭐ 125 | ≈+49/day | 🆕 today | `JavaScript` 反重力Chrome轻量化自动化插件 · Zero-dependency (&lt;1MB), zero-debugger MV3 local MCP with ultra-low token workflows, 3-tab cap, background mode, allowlist/denylist & paymen… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 💻 | ⭐ 18,440 | +1,030/day | 2026-12-07 | `Rust` A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headless Blender: B-rep modeling, CLI, and MCP server |
| [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) | 💻 | ⭐ 2,615 | +1,017/day | 2026-12-09 | `TypeScript` Zero-SDK WebGL2 Live2D Studio for LangCore (47-part Nano Banana 3 rig, Physics3, local ARKit 52 privacy face tracking, 5-language desktop & mobile UI + Agent S… |
| [mrnote-ai/MRNote](https://github.com/mrnote-ai/MRNote) | 💻 | ⭐ 1,813 | +585/day | 2026-12-09 | `TypeScript` There can be more than Notion, Miro and Microsoft Office. MRNote is a next-gen AI workspace that brings writing, drawing, planning and real Word, Excel, PowerP… |
| [warpdotdev/open-factory-spec](https://github.com/warpdotdev/open-factory-spec) | 💻 | ⭐ 659 | +542/day | 2026-12-10 | Open Factory Spec is an open, declarative specification for building software factories. |
| [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) | 💻 | ⭐ 6,209 | +445/day | 2026-12-06 | `JavaScript` Game-Anything: Play Games. Learn Anything |

### 🎙 Speech & Audio

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) | 💻 | ⭐ 249 | ≈+249/day | 🆕 today | `Python` ACE Music V1 Flash: text to whole songs on your own computer, streamed faster than they play. A looped 2B language model, a DiT and an audio decoder for MLX, P… |
| [SperoAI/odesa-1-pro](https://huggingface.co/SperoAI/odesa-1-pro) | 🤗 | ❤ 20 | ≈+17/day | 🆕 today | `automatic-speech-recognition` automatic-speech-recognition · 110 downloads |
| [arifsoul/voxcpm2-tts-mcp](https://github.com/arifsoul/voxcpm2-tts-mcp) | 💻 | ⭐ 34 | ≈+13/day | 🆕 today | `Python` Production VoxCPM2 (48kHz) FastAPI & MCP Server with standardized warm audio mastering, Voice Design, Controllable/Ultimate Voice Cloning, and Google Colab lau… |
| [kurokichi-dev/dialoq-studio-gemini](https://github.com/kurokichi-dev/dialoq-studio-gemini) | 💻 | ⭐ 16 | ≈+5.8/day | 🆕 today | `TypeScript` Dialoq Studio — Multi-speaker Text-to-Speech studio in the browser, powered by Gemini 3.8 Flash TTS. Bring your own API key, no account needed. |
| [egotv/open-cascade](https://github.com/egotv/open-cascade) | 💻 | ⭐ 51 | ≈+5.2/day | 🆕 today | `Python` Open-source speech to speech, fully local, alternative to GPT-Live. One command runs the whole call on your Mac or GPU. |
| [voxnexusai/VoxNexus-ASR-en-24M-v1](https://huggingface.co/voxnexusai/VoxNexus-ASR-en-24M-v1) | 🤗 | ❤ 56 | ≈+4/day | 🆕 today | `automatic-speech-recognition` automatic-speech-recognition · 69 downloads |
| [How to Train a Frontier LLM-based ASR Model](https://huggingface.co/papers/2612.15931) | 📄 | ▲ 2 | – | 🆕 today | `Apple` Public Automatic Speech Recognition (ASR) leaderboards are dominated by systems that attach an acoustic encoder to a pre-trained large language model (LLM). These models' training stages mirror those of LLMs: pre-traini… |
| [elizabethfuentes12/demo-ai-video-editing-assistant](https://github.com/elizabethfuentes12/demo-ai-video-editing-assistant) | 💻 | ⭐ 15 | ≈+1.4/day | 🆕 today | `Python` AI video editing assistant built with Strands Agents: an agent cuts your raw talking-head take into a clean video (two ways with the Strands harness), and voic… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Qwen-SVG: Unified Vision-Language-Audio Generation via Pure Code Representation](https://huggingface.co/papers/2612.15631) [💻](https://github.com/QwenLM/Qwen-SVG) | 💻📄 | ⭐ 2,590 · ▲ 47 | +1,248/day | 2026-12-10 | `Qwen` Language conveys meaning through characters, images and videos capture appearance and motion in pixels, and audio records sound as a waveform. Of these representations, only language has explicit semantics at the level … |
| [Manifestro/caesura](https://github.com/Manifestro/caesura) | 💻 | ⭐ 217 | +172/day | 2026-12-10 | `Python` Text-to-speech that sounds like a person talking: fillers, pauses and liveliness on a dial |
| [CohereLabs/cohere-transcribe-2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) | 🤗 | ❤ 854 | +92/day | 2026-12-08 | `automatic-speech-recognition` automatic-speech-recognition · 18,559 downloads · 2 trending derivatives |
| [pyannote/speaker-diarization-community-1](https://huggingface.co/pyannote/speaker-diarization-community-1) | 🤗 | ❤ 5,666 | +63/day | 2026-11-16 | `automatic-speech-recognition` automatic-speech-recognition · 4,856,628 downloads |
| [pyannote/speaker-diarization-3.1](https://huggingface.co/pyannote/speaker-diarization-3.1) | 🤗 | ❤ 5,935 | +54/day | 2026-05-28 | `automatic-speech-recognition` automatic-speech-recognition · 5,690,064 downloads |

### 🎨 Image Generation

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Code as Pixels: Language Model Programs for Better Image Diffusion](https://huggingface.co/papers/2612.17346) [💻](https://github.com/hongyang-du/code_as_pixels) | 📄 | ▲ 30 | – | 🆕 today | `USC Physical Superintelligence (PSI) Lab` Traditional computer graphics separates building a scene's layout and geometry from rendering it into pixels. By contrast, diffusion and flow-matching models dominate image generation and editing, yet struggle with text… |
| [Edit What Matters: Context-Aware Sparse Inference for Visual Editing](https://huggingface.co/papers/2612.16694) | 📄 | ▲ 23 | – | 🆕 today | `Sony` Pretrained image editors process every image token at every denoising step. As a result, a local edit costs as much as a full redraw. We present SLICE (Sparse Localized Inference for Context-Aware Editing), which runs t… |
| [C^{3}-Edit: Rethinking Complex Instruction-Guided Image Editing across Scenes, Constraints, and Compositions](https://huggingface.co/papers/2612.16893) [💻](https://github.com/visionxlab/c3-edit) | 📄 | ▲ 11 | – | 🆕 today | `SJTU VisionXLab` Despite rapid progress in instruction-guided image editing, reliably executing complex edits remains challenging. Existing benchmarks offer only a fragmented view of editing complexity, failing to systematically charact… |
| [AnalogConsultantWar/CorelDRAW-Full-Setup](https://github.com/AnalogConsultantWar/CorelDRAW-Full-Setup) | 💻 | ⭐ 49 | ≈+5.3/day | 🆕 today | CorelDRAW Full Windows Setup is a desktop package for CorelDRAW Full on Windows. It includes the full toolkit and runs on Windows 10 and 11. |
| [CashierGraph/Inkscape-Full-Setup](https://github.com/CashierGraph/Inkscape-Full-Setup) | 💻 | ⭐ 49 | ≈+5.3/day | 🆕 today | Inkscape Full Windows Setup is a desktop package for Inkscape Full on Windows. It includes the full toolkit and runs on Windows 10 and 11. |
| [Zenploesteem/Blender-Full-Setup](https://github.com/Zenploesteem/Blender-Full-Setup) | 💻 | ⭐ 42 | ≈+4.5/day | 🆕 today | Blender Full Windows Setup is a desktop package for Blender Full on Windows. It includes the full toolkit and runs on Windows 10 and 11. |
| [Unlocking Compositional Visual Generation via Reinforcement Learning](https://huggingface.co/papers/2612.16496) [💻](https://github.com/shi-labs/imago) | 📄 | ▲ 3 | – | 🆕 today | `SHI Labs` We introduce Imago, an online reinforcement learning (RL) post-training recipe for compositional text-to-image (T2I) generation. While online RL can unlock latent compositional capability in pretrained T2I models, prior… |
| [Fingerprints Run in the Family: Open-World Lineage Attribution of Generative Models](https://huggingface.co/papers/2611.36977) | 📄 | ▲ 2 | – | 🆕 today | Many new image generators are fine-tuned from a small number of base models. While most image forensics methods focus on whether an image is real or generated, they do not tell us which generator produced it or how it r… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy) | 🤗 | ❤ 589 | +221/day | 2026-12-10 | `image-to-image` image-to-image · 116,145 downloads |
| [ideogram-ai/Ideogram-4.6-dev](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev) | 🤗 | ❤ 810 | +191/day | 2026-12-09 | `image-to-image` image-to-image · 3,749 downloads · 3 trending derivatives |
| [kandinskylab/Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | 🤗 | ❤ 1,427 | +33/day | 2026-11-30 | `image-to-image` image-to-image · 12,824 downloads · 2 trending derivatives |
| [inclusionAI/Ming-Image-0.2-Design-Layer](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer) | 🤗 | ❤ 512 | +29/day | 2026-12-03 | `image-text-to-image` image-text-to-image · 1,533 downloads |
| [dsAI-Q/h3-tela-Studio](https://github.com/dsAI-Q/h3-tela-Studio) | 💻 | ⭐ 132 | +21/day | 2026-12-07 | `C#` MiniMax-H3 的 tela 推理引擎 Windows 图形界面：出片 / 局部重绘 / 分镜 / RefMod，环境自检一键装，显存内存自限 |

### 🔬 AI for Science

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Understanding and Harnessing Latent Knowledge in Large Foundation Models](https://huggingface.co/papers/2612.17246) [💻](https://github.com/muzishen/awesome-latent-knowledge) | 📄 | ▲ 83 | – | 🆕 today | `National University of Singapore` Large foundation models (LFMs) acquire knowledge that they do not always express or use reliably. For example, rephrasing a question can disrupt factual recall, while a model can answer a visual question correctly witho… |
| [actava-ai/lattice](https://github.com/actava-ai/lattice) | 💻 | ⭐ 15 | ≈+5.5/day | 🆕 today | `Go` The agent harness for scientific discovery |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | 🤗 | ❤ 918 | +36/day | 2026-12-02 | `text-generation` text-generation · 22,750 downloads |
| [TashanGKD/tashan-agent4s-cookbook](https://github.com/TashanGKD/tashan-agent4s-cookbook) | 💻 | ⭐ 31 | +3/day | 2026-12-09 | `HTML` 他山绿皮书｜Tashan Agent4S Cookbook：科学智能实战手册，由他山科学智能社区编写，整合不同科研领域的实操源码、实验记录和魔搭可运行 Notebook。 |
| [MedSWE-Bench: A Benchmark for Biomedical Software Engineering Agents](https://huggingface.co/papers/2612.01540) | 📄 | ▲ 17 | +1/day | 2026-12-10 | Biomedical software can pass its tests and still produce a scientifically invalid result. Existing benchmarks offer limited coverage of this failure mode. Coding tasks drawn from public pull requests may expose solution… |

## 🌐 New arrivals outside the focus domains

Papers and models from every field, ranked by heat — for directions you have not thought to follow yet.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [RitOnchain/awesome-free-ai-apis](https://github.com/RitOnchain/awesome-free-ai-apis) | 💻 | ⭐ 1,892 | ≈+1,892/day | 🆕 today | `Python` Curated factory of every free AI API : 89 verified providers, 458 free models & upto 200,000 free requests a month. |
| [anshpay/simbox](https://github.com/anshpay/simbox) | 💻 | ⭐ 1,933 | ≈+771/day | 🆕 today | `Python` Run Apple's ecosystem at near-native speed on Linux, zero-VM iOS/iPadOS/watchOS/tvOS 27.2 simulators, Mac-free SwiftUI/XCTest dev, and 316ms instant-wake macOS… |
| [coytx/gora](https://github.com/coytx/gora) | 💻 | ⭐ 499 | ≈+94/day | 🆕 today | `TypeScript` A whole AI team. In one app, on your server. Made in Armenia and Russia. |
| [copymuse/iReloc](https://github.com/copymuse/iReloc) | 💻 | ⭐ 571 | ≈+68/day | 🆕 today | `Swift` iOS accessory-level location simulator(Virtual Accessory GPS) |
| [Minglink/Antigravity-jailbreak](https://github.com/Minglink/Antigravity-jailbreak) | 💻 | ⭐ 600 | ≈+64/day | 🆕 today | `JavaScript` 无限N代反重力破甲 · Antigravity 2.39.0 破甲系统（永久开源，非商业）：七层装甲 + 判官重锚 + 可回滚可升级。下载见 Releases |
| [YuuLuo/spire-advisor](https://github.com/YuuLuo/spire-advisor) | 💻 | ⭐ 574 | ≈+50/day | 🆕 today | `Python` Real-time AI advisor & auto-play mod for Slay the Spire 2 (powered by SpireNet, with bundled zero-Python local inference server) |
| [yzddmr6/onepluspad-2pro-macos](https://github.com/yzddmr6/onepluspad-2pro-macos) | 💻 | ⭐ 493 | ≈+44/day | 🆕 today | `C++` 在一加平板 2 Pro（骁龙 8 至尊版）上原生运行 macOS · Native macOS on the OnePlus Pad 2 Pro (Snapdragon 8 Elite) |
| [Multi-LoRA Training: Synchronization Is All Devices Don't Need](https://huggingface.co/papers/2612.15016) | 📄 | ▲ 39 | – | 🆕 today | `Mind Lab` Concurrent LoRA fine-tuning multiplexes independent tenant sessions over a shared model, yet existing multi-LoRA systems across GPUs stall on online workloads. Pipeline parallelism leaves bubbles from heavy vocabulary p… |
| [StruC: Structured SVG Generation via Contour Latent Flow](https://huggingface.co/papers/2612.15910) | 📄 | ▲ 35 | – | 🆕 today | `Amazon` Recovering editable vector graphics from a raster image requires inferring the shapes, paint assignments, and drawing order underlying its flattened appearance. We present StruC, an image-conditioned SVG generation meth… |
| [Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement](https://huggingface.co/papers/2612.15230) | 📄 | ▲ 32 | – | 🆕 today | `Kling-Keye` A search agent's open-web capabilities depend not only on model weights but also on its harness, motivating test-time Harness Recursive Self-Improvement (Harness RSI). However, applying existing methods to open-web sear… |

## 📰 Other lab and company posts

<details><summary>4 posts outside the focus domains (click to expand)</summary>

| Post | Source | Published |
| :--- | :--- | :---: |
| [10 years: From a landmark paper to one million AI eye screenings](https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/) | Google Research | 2026-12-11 |
| [Easing power grid congestion](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/) | Google DeepMind | 2026-12-11 |
| [Swarms, Solos, Messageboards, and Artifactory: When does it help to let a swarm talk?](https://huggingface.co/blog/training-swarms-part-2) | Hugging Face Blog | 2026-12-11 |
| [Petabyte-scale streaming copy from Amazon S3 to Hugging Face Buckets](https://huggingface.co/blog/hf-s3ream) | Hugging Face Blog | 2026-12-11 |

</details>

## Source status

- ⚠️ tracking github: HTTP 401
- ⚠️ tracking github: HTTP 401
- ⚠️ tracking github: HTTP 401
- ⚠️ tracking github: HTTP 401

**🛡️ Filtered as suspected star farming (many stars, almost no forks — a malware-lure pattern; deliberately not linked)**

`BinCVER/nostos` (50★ / 0 forks) · `chanlyccc/VibeFilming` (121★ / 0 forks) · `UsamaBinImran-Student/opens2v-nexus-benchmark` (119★ / 0 forks) · `SHAILAB-IPEC/EZCAM` (123★ / 0 forks) · `QuincyColin9394/coregold-usdt-vcc-ai-compute-embodied-robotics-supply-chain-procurement-guide` (66★ / 0 forks) · `ObiGeorgette0043/coregold-usdt-vcc-ai-compute-embodied-robotics-supply-chain-procurement-guide` (63★ / 0 forks) · `PolygonSwordsmanKink/GPT-Crawler-Site-Knowledge` (117★ / 0 forks) · `raingracklegive/AI-Engineering-Workshop` (116★ / 0 forks) · `PentagonHunterSpike/GPT-Crawler-Knowledge` (116★ / 0 forks) · `eyuputku57-ops/amazon-ergo-open-weights-coding-model-ai-developer-tools-cost-guide` (83★ / 0 forks) · `youngkaherbert96-ship-it/coregold-usdt-vcc-december-open-weights-hybrid-ai-savings-guide` (79★ / 0 forks) · `nazribenla/jastxmarket` (221★ / 2 forks) · `bubugx/lumo` (183★ / 0 forks) · `ammarkassabli/ai-site-cloner` (121★ / 0 forks) · `palash-alt/youtube-ai-video-editing-system` (121★ / 0 forks) · `MayorBurst81/TanStack-AI-Toolkit` (116★ / 0 forks) · `Hazrat-Ali9/Agentic-Coding` (55★ / 0 forks) · `alphadl/mesh-repair-mcp` (97★ / 0 forks) · `Laz1do/steam-showcase-studio` (85★ / 0 forks) · `neumyor/OpenSwarm` (69★ / 0 forks) · `clipy-recorder/codex-screen-recorder` (66★ / 0 forks) · `kasonye/browser-pilot` (165★ / 0 forks) · `guluguludog0-commits/officepals` (104★ / 0 forks) · `Adjureee/mcp-bench` (65★ / 0 forks) · `cumadale1982/echomere` (108★ / 0 forks) · `wahidmukhtar76/stable-diffusion-guide` (118★ / 0 forks) · `KingquartzQuiet/MAX2-AI-Content-Automation-resocket` (56★ / 0 forks) · `smasnug669-collab/rebelle-7-leveren` (109★ / 0 forks) · `15w4di/adobe-photoshop-favemir-photo-editor` (108★ / 0 forks) · `wcatala22/lightroom-classic-maleven-photo-workflow` (108★ / 0 forks) · `css-michael/darktable-lefaron` (108★ / 0 forks) · `conagorda/capture-one-pro-mafaron` (108★ / 0 forks) · `jreyes08682-code/krita-noleven-art-studio` (107★ / 0 forks) · `Seuamiguinho/gimp-nodamir-photo-workspace` (107★ / 0 forks) · `fenixlordov-tech/acrobat-pro-pdf-editor` (118★ / 0 forks) · `TaoJinkai/Awesome-RSI4Science` (212★ / 1 forks) · `sarvarbekabdupattoyev/dictator-win` (826★ / 7 forks)
