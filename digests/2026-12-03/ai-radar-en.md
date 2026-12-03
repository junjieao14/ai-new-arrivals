# AI New-Arrivals Radar 2026-12-03

> Sources: newly created GitHub repos · Hugging Face Daily Papers · Hugging Face trending models · lab blogs | Generated: 2026-12-03 23:06
>
> 🆕 = never seen before by the radar or any past digest. Growth is measured between snapshots; ≈ means estimated as the average since creation. ⏰ = already pushed by the hourly alert. 💻 GitHub · 📄 paper · 🤗 model · 📰 blog · 🏢 company site · 🗞 Hacker News

---

## ⚡ Multi-source signals

The same thing appearing on two or more sources at once (e.g. paper + code + weights) usually means a complete release.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation](https://huggingface.co/papers/2612.01618) [🤗](https://huggingface.co/GrayShine/WeGen2) [💻](https://github.com/wechatcv/wegen2) | 📄🤗 | ▲ 49 · ❤ 21 | – | 🆕 today | `Tencent` We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexib… |
| [Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning](https://huggingface.co/papers/2612.02557) [💻](https://github.com/molinx-ai/Neso) | 💻📄 | ⭐ 87 · ▲ 45 | – | 🆕 today | `MolinX` We introduce Neso, a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation. Both models issue end-effector commands directly from task instructions, visual observa- tion… |
| [PaddleOCR-VL-1.8: Higher Accuracy, Faster Inference and Broader Language Coverage for Document Parsing](https://huggingface.co/papers/2612.04209) [🤗](https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8) [💻](https://github.com/paddlepaddle/paddleocr) | 📄🤗 | ▲ 11 · ❤ 355 | – | 🆕 today | `PaddlePaddle` PaddleOCR-VL-1.8 keeps the two-stage design and the 0.9B recognition model of the PaddleOCR-VL series and targets the errors that remain: layout mistakes on photographed and deformed pages, and long-tail content the rec… |

## 🔭 Focus domains

### 🌍 World Models

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities](https://huggingface.co/papers/2612.01413) [💻](https://github.com/opendcai/gamefactory-3a) | 📄 | ▲ 55 | – | 🆕 today | `Peking University` Recent advances in large language models (LLMs) and multimodal generative models have made automated game creation increasingly promising. However, whether current systems can build a complete, complex game remains uncl… |
| [WAMderer: Spatially Grounded World-Action Model for Coherent Traversals](https://huggingface.co/papers/2612.04359) [💻](https://github.com/cvlab-kaist/wamderer) | 📄 | ▲ 40 | – | 🆕 today | `KAIST AI` Imagining traversals from sparse egocentric observations and a goal image requires predicting where to move and what to see. Yet joint generation can produce camera trajectories that disagree with viewpoint changes in t… |
| [EvoMA: Evolving Entity Memory Agent for Consistent Long Video Generation](https://huggingface.co/papers/2612.00098) [💻](https://github.com/yfbacc/evoma) | 📄 | ▲ 11 | – | 🆕 today | Consistent long video generation requires preserving entity identity while tracking evolving states. Existing planning-based methods typically predefine entity-state trajectories and visual references, which can diverge… |
| [Synchro: Learning a Unified Video World Model with View-Time Autoregression](https://huggingface.co/papers/2612.04228) | 📄 | ▲ 10 | – | 🆕 today | `Adobe Research` Single-player, multi-player, and source-video-based world exploration share a common challenge in modeling and managing observation context across views and time. We introduce Synchro, a video world model that unifies t… |
| [World Turing Machine: Learning Read-Write Memory for 3D Worlds](https://huggingface.co/papers/2612.00140) | 📄 | ▲ 7 | – | 🆕 today | Spatial world modeling requires collecting evidence across viewpoints and maintaining it in a persistent state for predictions at unobserved views. However, organizing and accessing such accumulated information over tim… |
| [GRAVITY: Physically Grounded Audio-Visual Object Removal](https://huggingface.co/papers/2612.00215) [💻](https://github.com/zijuncui02/gravity) | 📄 | ▲ 7 | – | 🆕 today | Removing an object from interactions changes the state of the world, and a different state leads to a different future: other objects could take new paths, contact new objects of different materials, and make new sounds… |
| [UnboundRun: Real-Time Endless Parkour Worlds with 3D Visibility-Guided Memory](https://huggingface.co/papers/2612.02942) [💻](https://github.com/yeyinglab/unboundrun) | 📄 | ▲ 6 | – | 🆕 today | `Tencent` Playable generative worlds must preserve the appearance of previously rendered surfaces across long-horizon revisits during real-time exploration -- a capability we call interactive appearance persistence. Evaluating th… |
| [Celveen/SE-JEPA](https://github.com/Celveen/SE-JEPA) | 💻 | ⭐ 26 | ≈+4.4/day | 🆕 today | `Python` Self-Evolving Latent World Models |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [HappyFox001/CleanJepa](https://github.com/HappyFox001/CleanJepa) | 💻 | ⭐ 199 | +105/day | 2026-12-02 | `Python` Clean, minimal, pure-PyTorch JEPA & latent world models (LeWM, LpWM, I-JEPA, V-JEPA, DINO-WM) for ML researchers — zero framework bloat. |
| [niconielsen32/open-reality-view](https://github.com/niconielsen32/open-reality-view) | 💻 | ⭐ 152 | +26/day | 2026-12-02 | `Python` Research replica of a surround-camera 'reality view': a causal, streaming 3D world rendered from a free virtual camera. Non-commercial research use. |
| [A Simple Yet Effective Agent for Open-World Aerial Object Search](https://huggingface.co/papers/2611.34115) [💻](https://github.com/beilu-zhuma/simpleuav) | 📄 | ▲ 22 | +20/day | 2026-12-02 | Open-world aerial object search methods often rely on persistent spatial maps, learned world models, or task-specific policy training. To examine how far a minimal, training-free design can go, we introduce SimpleUAV, a… |
| [yuhangdai427/NoPeWorld](https://github.com/yuhangdai427/NoPeWorld) | 💻 | ⭐ 125 | +9/day | 2026-12-02 | `Python` Non-penetrating World Models |
| [CohereWorld: Reinforcing Spatial and Long-Horizon Consistency in Interactive World Models](https://huggingface.co/papers/2612.02452) | 📄 | ▲ 39 | +5/day | 2026-12-02 | Interactive video world models often struggle to preserve scene identity and geometry across viewpoint changes and extended exploration. We present CohereWorld, a reinforcement learning post-training framework that intr… |

### 🎬 Video Generation

**📣 Company launches and discussions**

- 🏢 **[6 Hailuo Alternatives for AI Video Creation](https://kling.ai/blog/hailuo-alternative)** · Kling — Compare six Hailuo AI alternatives for video generation and editing. Explore Kling 4.0 for videos up to 30 seconds long, with native 4K.
- 🏢 **[Kling AI Integrates Dolby Vision for AI Video Creation](https://kling.ai/blog/kling-ai-integrates-dolby-vision-for-ai-video-creation)** · Kling — Kling AI brings Dolby Vision to AI video creation for the first time, enabling creators to enhance their videos with richer colors, deeper contrast, and more vi
- 🏢 **[7 Runway Alternatives for AI Video Generation](https://kling.ai/blog/runway-alternatives)** · Kling — Explore 7 Runway alternatives for AI video generation. Compare creative control, editing, video quality, and use cases to find the right tool.

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [GordenSun/marble-drop-mv](https://github.com/GordenSun/marble-drop-mv) | 💻 | ⭐ 148 | ≈+148/day | 🆕 today | `JavaScript` 小球坠落视频通用版：一条命令把一首歌做成小球沿墙弹跳下落的卡点 MV（人声逐字卡点、真实歌词上墙、按歌词配道具和贴纸、首尾无缝循环）。不需要语音识别和图片模型。 |
| [DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models](https://huggingface.co/papers/2612.03900) [💻](https://github.com/tencent-texch/diffusionpond) | 📄 | ▲ 61 | – | 🆕 today | `Tencent Games Central Tech` Reinforcement learning (RL) directly on few-step generators reduces rollout cost and avoids the reward degradation incurred when multi-step RL is followed by distillation. However, existing few-step RL methods still rel… |
| [DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory](https://huggingface.co/papers/2612.04169) [💻](https://github.com/minseop-kwak/driveblox) | 📄 | ▲ 40 | – | 🆕 today | `University of Michigan` Video generative models promise driving simulators that can render arbitrary traffic scenarios, but this requires both precise control over the scene and consistency across long rollouts. Existing driving generators con… |
| [PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization](https://huggingface.co/papers/2612.02018) [💻](https://github.com/previsworld/previsworld) | 📄 | ▲ 34 | – | 🆕 today | `TongyiLab` Modern video generators produce photorealistic imagery, but often struggle to maintain physical plausibility or follow precise directorial instructions for scene layout, trajectories, interactions, and camera staging. A… |
| [EvoMA: Evolving Entity Memory Agent for Consistent Long Video Generation](https://huggingface.co/papers/2612.00098) [💻](https://github.com/yfbacc/evoma) | 📄 | ▲ 11 | – | 🆕 today | Consistent long video generation requires preserving entity identity while tracking evolving states. Existing planning-based methods typically predefine entity-state trajectories and visual references, which can diverge… |
| [Rover: Interaction-Preserving Video Reshooting](https://huggingface.co/papers/2612.04354) [💻](https://github.com/nv-tlabs/rover) | 📄 | ▲ 11 | – | 🆕 today | `NVIDIA` Extending video reshooting from general scenes to object interactions requires preserving contact, motion, and object state across viewpoints. However, existing synchronized multi-view datasets offer limited coverage of… |
| [GRAVITY: Physically Grounded Audio-Visual Object Removal](https://huggingface.co/papers/2612.00215) [💻](https://github.com/zijuncui02/gravity) | 📄 | ▲ 7 | – | 🆕 today | Removing an object from interactions changes the state of the world, and a different state leads to a different future: other objects could take new paths, contact new objects of different materials, and make new sounds… |
| [Particle Forcing: Guiding Spatio-Temporal Layouts, Learning Physics-Aware Generation](https://huggingface.co/papers/2611.37479) [💻](https://github.com/brady-png/parforce) | 📄 | ▲ 6 | – | 🆕 today | `Shanghai Jiao Tong University SAI` Generating physically coherent videos from a first frame, a scene description, and an action instruction requires coordinating subject motion with scene geometry and visibility over time. Existing methods commonly use i… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | 🤗 | ❤ 13,932 | +164/day | 2026-08-12 | `image-to-video` image-to-video · 3,030,400 downloads · 4 trending derivatives |
| [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | 💻 | ⭐ 472 | +129/day | 2026-12-02 | `JavaScript` Text to vertical video in 100+ styles: AI codes each scene (HTML/SVG/WebGL), renders a 9:16 MP4 with music and English/Vietnamese voice. MCP, CLI and REST for … |
| [JamesDimachkie/make-the-film](https://github.com/JamesDimachkie/make-the-film) | 💻 | ⭐ 388 | +71/day | 2026-12-02 | Agent skill for coding agents making short films and motion pieces with synced picture and sound from an open brief |
| [MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) | 🤗 | ❤ 6,780 | +68/day | 2026-08-04 | `image-text-to-video` image-text-to-video · 5,450,856 downloads · 13 trending derivatives |
| [mistralai/Mistral-Multimodal-Embed-1B](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B) | 🤗 | ❤ 347 | +63/day | 2026-12-02 | `feature-extraction` feature-extraction · 5,017 downloads |

### 🤖 Embodied AI

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning](https://huggingface.co/papers/2612.02557) [💻](https://github.com/molinx-ai/Neso) | 💻📄 | ⭐ 87 · ▲ 45 | – | 🆕 today | `MolinX` We introduce Neso, a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation. Both models issue end-effector commands directly from task instructions, visual observa- tion… |
| [Beat-in-our-hearts/EMR](https://github.com/Beat-in-our-hearts/EMR) | 💻 | ⭐ 34 | ≈+34/day | 🆕 today | `Python` EMR: Efficient and High-Fidelity Motion Retargeting for Humanoids and Dexterous Hands |
| [embodied-dobot/DOBOT-ARISE](https://github.com/embodied-dobot/DOBOT-ARISE) | 💻 | ⭐ 19 | ≈+19/day | 🆕 today | `HTML` DOBOT ARISE |
| [XiaomiRobotics/Xiaomi-Robotics-U1](https://github.com/XiaomiRobotics/Xiaomi-Robotics-U1) | 💻 | ⭐ 19 | ≈+11/day | 🆕 today | `Python` Controllable Multi-View Generation and Editing for Embodied Intelligence |
| [Rover: Interaction-Preserving Video Reshooting](https://huggingface.co/papers/2612.04354) [💻](https://github.com/nv-tlabs/rover) | 📄 | ▲ 11 | – | 🆕 today | `NVIDIA` Extending video reshooting from general scenes to object interactions requires preserving contact, motion, and object state across viewpoints. However, existing synchronized multi-view datasets offer limited coverage of… |
| [InSync-robotics/InSync](https://github.com/InSync-robotics/InSync) | 💻 | ⭐ 25 | ≈+7.5/day | 🆕 today | `Python` Code release for "InSync: Aligning System 1 and System 2 in Agentic Robotics via Reinforcement Learning" |
| [AgentAssemble: Self-Improving Agents for Articulated 3D Asset Assembly](https://huggingface.co/papers/2611.40798) [💻](https://github.com/alayalab/agentassemble) | 📄 | ▲ 7 | – | 🆕 today | `Alaya Lab` Articulated 3D assets, doors, drawers, faucets, appliances, are essential ingredients for physical simulation, embodied AI training, and interactive content, yet authoring them remains expensive, because every part must… |
| [nvidia/Alpamayo2-Edge-Robotics](https://huggingface.co/nvidia/Alpamayo2-Edge-Robotics) | 🤗 | ❤ 13 | ≈+5.7/day | 🆕 today | `robotics` robotics · 109 downloads |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [EZCAM: Data, Benchmark, and Policy for Embodied Photography](https://huggingface.co/papers/2611.40699) [💻](https://github.com/SHAILAB-IPEC/EZCAM) | 💻📄 | ⭐ 43 · ▲ 33 | +26/day | 2026-12-02 | `IPEC at Shanghai AI Laboratory` Photography represents one of the largest consumer markets worldwide. However, capturing compelling photographs has long relied on human judgment to actively adjust 3D viewpoints and framing, giving rise to professional… |
| [real2worlds2real/real2worlds2real](https://github.com/real2worlds2real/real2worlds2real) | 💻 | ⭐ 224 | +26/day | 2026-12-02 | `Python` Real2Worlds2Real: Scaling Self-Improving Agentic Real2Sim2Real for Robot Manipulation |
| [compositional-robot/awesome-compositional-robot-learning](https://github.com/compositional-robot/awesome-compositional-robot-learning) | 💻 | ⭐ 32 | +15/day | 2026-12-02 | `Python` A curated list of compositional and modular robot learning: papers, workshops and background reading |
| [open-embodied/deephand](https://github.com/open-embodied/deephand) | 💻 | ⭐ 485 | +12/day | 2026-12-02 | `Python` DeepHand: 开源触觉灵巧手平台（UCLA RoMeLa MIDAS Hand 一比一复刻中文社区版）— 直驱低阻抗 · 283 三轴触觉 · 全栈软件开源 |
| [GensPI/Motubrain2.0-Base](https://huggingface.co/GensPI/Motubrain2.0-Base) | 🤗 | ❤ 33 | +11/day | 2026-12-02 | `robotics` robotics · 199 downloads |

### 🧠 LLMs

**📣 Company launches and discussions**

- 🗞 **[How Far Behind Are Open-Weight Models?](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)** · HN 449 · 2026-12-03 · [🗞 HN](https://news.ycombinator.com/item?id=50748168)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation](https://huggingface.co/papers/2612.01618) [🤗](https://huggingface.co/GrayShine/WeGen2) [💻](https://github.com/wechatcv/wegen2) | 📄🤗 | ▲ 49 · ❤ 21 | – | 🆕 today | `Tencent` We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexib… |
| [luka0x12/Lyra](https://github.com/luka0x12/Lyra) | 💻 | ⭐ 494 | ≈+494/day | 🆕 today | `Python` A 326M-parameter decoder-only Transformer trained from scratch on 6.4B tokens using a single RTX 3060 Ti. Includes the full pretraining, SFT, and inference pip… |
| [Neso: Unlocking Robot-Use Capability in LLMs Efficiently via Reinforcement Learning](https://huggingface.co/papers/2612.02557) [💻](https://github.com/molinx-ai/Neso) | 💻📄 | ⭐ 87 · ▲ 45 | – | 🆕 today | `MolinX` We introduce Neso, a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation. Both models issue end-effector commands directly from task instructions, visual observa- tion… |
| [RecursiveSI/flint-v1.1](https://huggingface.co/RecursiveSI/flint-v1.1) | 🤗 | ❤ 134 | ≈+134/day | 🆕 today | `text-generation` text-generation · 693 downloads · 1 trending derivatives |
| [Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model](https://huggingface.co/papers/2612.03216) [💻](https://github.com/ernie-research/beers) | 📄 | ▲ 91 | – | 🆕 today | `ernie-research` Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains… |
| [nanogenomic/NERFAudit](https://github.com/nanogenomic/NERFAudit) | 💻 | ⭐ 28 | ≈+28/day | 🆕 today | `Python` Open-source forensic evaluator of AI coding-agent nerfing, refusals, session-sticky silent downgrades, ML unwiring, test weakening, and subterfuge—built off a … |
| [youngkaherbert96-ship-it/coregold-usdt-vcc-december-open-weights-hybrid-ai-savings-guide](https://github.com/youngkaherbert96-ship-it/coregold-usdt-vcc-december-open-weights-hybrid-ai-savings-guide) | 💻 | ⭐ 25 | ≈+25/day | 🆕 today | 12 月开局多家机构接连放出开源权重模型，开发者“本地开源模型 + 云端顶尖闭源 API”混合工作流成为主流——聊聊按需补充云端工具时，怎么用 CoreGold 虚拟卡 随用随充不浪费 |
| [allenai/DR-Tulu2-4B](https://huggingface.co/allenai/DR-Tulu2-4B) | 🤗 | ❤ 40 | ≈+16/day | 🆕 today | `text-generation` text-generation · 1,455 downloads |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [InfiX-ai/InfiX-V1-base](https://huggingface.co/InfiX-ai/InfiX-V1-base) | 🤗 | ❤ 405 | +193/day | 2026-12-01 | `text-generation` text-generation · 3,662 downloads |
| [thinkingmachines/Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini) | 🤗 | ❤ 4,023 | +140/day | 2026-11-21 | `image-text-to-text` image-text-to-text · 300,528 downloads · 13 trending derivatives |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | 🤗 | ❤ 412 | +103/day | 2026-12-02 | `text-generation` text-generation · 6,108 downloads |
| [meta-llama/Meta-Llama-3-8B-Instruct](https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct) | 🤗 | ❤ 6,655 | +70/day | 2026-12-02 | `text-generation` text-generation · 554,364 downloads |
| [MinimaLabs/KLM-1.6-Chat](https://huggingface.co/MinimaLabs/KLM-1.6-Chat) | 🤗 | ❤ 111 | +65/day | 2026-12-02 | `text-generation` text-generation · 1,060 downloads |

### 🛠 Agents & Coding

**📣 Company launches and discussions**

- 📰 **[NVIDIA’s Rory Kelleher: In Healthcare, AI Agents Head to the Bedside and the Bench](https://blogs.nvidia.com/blog/gtc-washington-dc-2026-rory-kelleher-healthcare/)** · NVIDIA Blog · 2026-12-03 — At a time when the world is expected to face a shortage of 11 million healthcare workers by 2030, super intelligence can help deliver more care and more breakthroughs for every patient, NVIDIA’s Rory…

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [brainintelli/BioSignal-Guided-LLM-Reinforcement-Learning](https://github.com/brainintelli/BioSignal-Guided-LLM-Reinforcement-Learning) | 💻 | ⭐ 510 | ≈+57/day | 🆕 today | `Python` Biosignal-guided reinforcement learning for LLM agents: offline organoid neural recordings as policy inputs in a Godot survival game, with paired evaluation. |
| [PROROBLOX43/roblox-devkit-ai](https://github.com/PROROBLOX43/roblox-devkit-ai) | 💻 | ⭐ 52 | ≈+52/day | 🆕 today | `Python` Claude Code toolkit for building Roblox games: 19 skills, 15 agents, a Luau safety hook and a local MCP server with Studio MCP and Blender workflows. |
| [Mingo07-dev/Clean_your_phone](https://github.com/Mingo07-dev/Clean_your_phone) | 💻 | ⭐ 146 | ≈+47/day | 🆕 today | `Shell` 🧹📱 Your AI phone technician: a Claude Code skill that safely debloats any Android phone (no root, fully reversible) and reviews iPhone privacy. Asks first, e… |
| [AmajinXLab/gemini-pc-agent](https://github.com/AmajinXLab/gemini-pc-agent) | 💻 | ⭐ 47 | ≈+47/day | 🆕 today | `Python` MCP server + Local Admin Dashboard to let Gemini Web safely control a Windows - Linux PC |
| [svetlovtech/capsa](https://github.com/svetlovtech/capsa) | 💻 | ⭐ 44 | ≈+44/day | 🆕 today | `Go` Encrypted memory and knowledge base for AI agents: OKF markdown bundles in PostgreSQL with pgvector, served over MCP. |
| [DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory](https://huggingface.co/papers/2612.04169) [💻](https://github.com/minseop-kwak/driveblox) | 📄 | ▲ 40 | – | 🆕 today | `University of Michigan` Video generative models promise driving simulators that can render arbitrary traffic scenarios, but this requires both precise control over the scene and consistency across long rollouts. Existing driving generators con… |
| [PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization](https://huggingface.co/papers/2612.02018) [💻](https://github.com/previsworld/previsworld) | 📄 | ▲ 34 | – | 🆕 today | `TongyiLab` Modern video generators produce photorealistic imagery, but often struggle to maintain physical plausibility or follow precise directorial instructions for scene layout, trajectories, interactions, and camera staging. A… |
| [ethanplusai/designtaste](https://github.com/ethanplusai/designtaste) | 💻 | ⭐ 32 | ≈+32/day | 🆕 today | `JavaScript` Curated website design inspiration gallery, open zero-auth MCP server for AI agents, and shareable moodboard lists. |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [wrong-nebula/forma](https://github.com/wrong-nebula/forma) | 💻 | ⭐ 4,887 | +4,670/day | 2026-12-02 | `Rust` A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server |
| [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) | 💻 | ⭐ 3,988 | +381/day | 2026-12-02 | `JavaScript` 100x is a skill by a former Cursor engineer that turns prompts into formally verified, production-ready code |
| [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | 💻 | ⭐ 4,362 | +316/day | 2026-12-02 | `Python` f*ck_data_brokers.py is a free, open-source Python script that sends opt-out and deletion requests to data brokers on your behalf. |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | 💻 | ⭐ 5,205 | +301/day | 2026-12-02 | `TypeScript` The Super Game Agent — ship your first $100K game with AI. Unity & Unreal for 20+ coding agents (Claude Code, Codex, DeepSeek) with 100+ viral games to remix. … |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | 💻 | ⭐ 5,763 | +229/day | 2026-12-02 | `Rust` Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot functions with your coding agent, prove they behave the same. Python, JS/T… |

### 🎙 Speech & Audio

**📣 Company launches and discussions**

- 📰 **[Voice Code Bench joins the Open ASR Leaderboard](https://huggingface.co/blog/voice-code-bench)** · Hugging Face Blog · 2026-12-02
- 🗞 **[Frontier LLMs are native text-to-speech models](https://twitter.com/Intelligence_ai/status/2127866629535252668)** · HN 8 · 2026-12-02 · [🗞 HN](https://news.ycombinator.com/item?id=50735985)

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [gradium/phonon-31m-en](https://huggingface.co/gradium/phonon-31m-en) | 🤗 | ❤ 190 | ≈+4.3/day | 🆕 today | `text-to-speech` text-to-speech · 406,825 downloads |
| [modulate-ai/velma-mcp](https://github.com/modulate-ai/velma-mcp) | 💻 | ⭐ 41 | ≈+3.7/day | 🆕 today | `Python` MCP server for Modulate's Velma voice AI: deepfake and AI music detection, PII redaction, transcription and more |
| [OpenFormosa/blackbear-asr](https://huggingface.co/OpenFormosa/blackbear-asr) | 🤗 | ❤ 9 | ≈+1.8/day | 🆕 today | `automatic-speech-recognition` automatic-speech-recognition · 97 downloads |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [pyannote/speaker-diarization-community-1](https://huggingface.co/pyannote/speaker-diarization-community-1) | 🤗 | ❤ 5,096 | +98/day | 2026-11-16 | `automatic-speech-recognition` automatic-speech-recognition · 4,790,745 downloads |
| [higurashi-ai/Haru-4B](https://huggingface.co/higurashi-ai/Haru-4B) | 🤗 | ❤ 1,181 | +46/day | 2026-12-02 | `audio-to-audio` audio-to-audio · 14,534 downloads |
| [fishaudio/drama-3](https://huggingface.co/fishaudio/drama-3) | 🤗 | ❤ 1,329 | +45/day | 2026-10-18 | `text-to-speech` text-to-speech · 83,252 downloads · 1 trending derivatives |
| [ShardHazeGap/voxshift](https://github.com/ShardHazeGap/voxshift) | 💻 | ⭐ 125 | +43/day | 2026-12-02 | `Rust` AI voice changer for Windows with real-time voice conversion at ~30 ms latency, local voice cloning from 10 minutes of audio, 250+ free voices, soundboard hotk… |
| [ai-sage/GigaAM-Multilingual-v2](https://huggingface.co/ai-sage/GigaAM-Multilingual-v2) | 🤗 | ❤ 85 | +43/day | 2026-12-02 | `automatic-speech-recognition` automatic-speech-recognition · 28,055 downloads |

### 🎨 Image Generation

**📣 Company launches and discussions**

- 🏢 **[Introducing FLUX 3.1 Image](https://bfl.ai/blog/flux-3-1)** · Black Forest Labs — FLUX 3.1 Image is the fastest frontier image model in the world.

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [WeGen2: Native Pixel-Space Modeling for Unified Multimodal Creation](https://huggingface.co/papers/2612.01618) [🤗](https://huggingface.co/GrayShine/WeGen2) [💻](https://github.com/wechatcv/wegen2) | 📄🤗 | ▲ 49 · ❤ 21 | – | 🆕 today | `Tencent` We present WeGen2, a native unified foundation model for multimodal creation with text, images, and their involving context. To address complex creation scenarios in practice, we systematically design WeGen2 with flexib… |
| [Beers: Unlocking Pixel-Space Generation in Pretrained Vision-Language Model](https://huggingface.co/papers/2612.03216) [💻](https://github.com/ernie-research/beers) | 📄 | ▲ 91 | – | 🆕 today | `ernie-research` Pretrained Vision-Language Models (VLMs) have demonstrated remarkable capabilities in visual understanding, yet extending these established foundations to image generation within Unified Multimodal Models (UMMs) remains… |
| [DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models](https://huggingface.co/papers/2612.03900) [💻](https://github.com/tencent-texch/diffusionpond) | 📄 | ▲ 61 | – | 🆕 today | `Tencent Games Central Tech` Reinforcement learning (RL) directly on few-step generators reduces rollout cost and avoids the reward degradation incurred when multi-step RL is followed by distillation. However, existing few-step RL methods still rel… |
| [inclusionAI/Ming-Image-0.2-Design-Layer](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer) | 🤗 | ❤ 115 | ≈+15/day | 🆕 today | `image-text-to-image` image-text-to-image · 217 downloads |
| [Kiteretsu77/CodecOPSD](https://github.com/Kiteretsu77/CodecOPSD) | 💻 | ⭐ 54 | ≈+5.4/day | 🆕 today | `Python` Drop redundant condition tokens, keep the quality, generate faster on H3-Ref2VA + H3-Image & more |
| [duanhuiran/Decide-then-Render](https://github.com/duanhuiran/Decide-then-Render) | 💻 | ⭐ 15 | ≈+3.1/day | 🆕 today | `Python` Repository for "Same Seed, Different Picture? Deciding Early at Low Resolution for Seed-Faithful Few-Step Flow Sampling" |
| [FlameF0X/Nano-RestoreNet-2](https://huggingface.co/FlameF0X/Nano-RestoreNet-2) | 🤗 | ❤ 7 | ≈+1.5/day | 🆕 today | `image-to-image` image-to-image · 170 downloads |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [kandinskylab/Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0) | 🤗 | ❤ 652 | +99/day | 2026-11-30 | `image-to-image` image-to-image · 7,870 downloads · 3 trending derivatives |
| [inclusionAI/Ming-Image-0.2-Design](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design) | 🤗 | ❤ 368 | +64/day | 2026-12-02 | `text-to-image` text-to-image · 2,443 downloads |
| [nvidia/Nemotron-Labs-Image-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B) | 🤗 | ❤ 504 | +51/day | 2026-11-30 | `text-to-image` text-to-image · 3,877 downloads |
| [0ppxnhximxr/SnapRef-Moss-PRE1](https://huggingface.co/0ppxnhximxr/SnapRef-Moss-PRE1) | 🤗 | ❤ 87 | +46/day | 2026-12-02 | `text-to-image` text-to-image · 1,173 downloads |
| [black-forest-labs/flux-3-image-klein](https://huggingface.co/black-forest-labs/flux-3-image-klein) | 🤗 | ❤ 1,177 | +39/day | 2026-10-18 | `image-to-image` image-to-image · 119,244 downloads · 1 trending derivatives |

### 🔬 AI for Science

**🆕 First seen**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [hentablihamza/practical-biopython-course](https://github.com/hentablihamza/practical-biopython-course) | 💻 | ⭐ 38 | ≈+4.7/day | 🆕 today | `Jupyter Notebook` Hands-on Biopython course: 12 beginner-to-intermediate Jupyter/Colab notebooks from sequences to BLAST, alignments, phylogenetics, and protein-ligand structure… |

**📈 Heating up**

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [google/cellgemma-e4b](https://huggingface.co/google/cellgemma-e4b) | 🤗 | ❤ 412 | +103/day | 2026-12-02 | `text-generation` text-generation · 6,108 downloads |
| [Agentic Group Evolution For Frontier Scientific Discovery](https://huggingface.co/papers/2612.00750) [💻](https://github.com/xingsixue123/group-evolution) | 📄 | ▲ 17 | +8/day | 2026-12-02 | `University of Notre Dame` We introduce Group Evolution, a multi-agent system for frontier scientific discovery via peer review: every agent proposes results and reviews its peers', and one proposed result must pass a machine check and three blin… |
| [jakob-steuer/bindview](https://github.com/jakob-steuer/bindview) | 💻 | ⭐ 34 | +6/day | 2026-12-02 | `Python` Publication-quality figures of molecular interactions: small molecules, peptides, RNA, DNA and proteins, from one structure to an ensemble. |
| [Sage-Med-Harness: Scaling Medical Agents with a Co-Evolving Component Ecosystem](https://huggingface.co/papers/2612.02356) [💻](https://github.com/uni-medical/sage-med-harness) | 📄 | ▲ 53 | +4/day | 2026-12-02 | `Shanghai AI Laboratory` Artificial intelligence (AI) co-scientists and co-clinicians are rapidly advancing across biomedical research and clinical care. However, scaling such agents to diverse medical tasks is hindered by manual harness config… |
| [TerminalWorld Multimodal: Agentic Terminal Use Is Visual](https://huggingface.co/papers/2612.00173) [💻](https://github.com/terminalworld/terminalworld-multimodal) | 📄 | ▲ 5 | +4/day | 2026-12-02 | `Terminal World Labs` Terminals play a central role in computer use, yet they have been largely overlooked by existing multimodal research. One might assume that terminal interaction is simply a textual sequence-to-sequence problem, naturall… |

## 🌐 New arrivals outside the focus domains

Papers and models from every field, ranked by heat — for directions you have not thought to follow yet.

| Name | Sources | Heat | Growth | First seen | Summary |
| :--- | :---: | ---: | ---: | :---: | :--- |
| [Futureppo/fuck_baidunetdisk](https://github.com/Futureppo/fuck_baidunetdisk) | 💻 | ⭐ 777 | ≈+310/day | 🆕 today | `Go` 去你妈的限速，百度网盘不限速下载！ |
| [NebuSec/ArtexPot](https://github.com/NebuSec/ArtexPot) | 💻 | ⭐ 521 | ≈+258/day | 🆕 today | `Python` Honeypots that hack the hacking agent back |
| [LumineResearch/Lumine2](https://github.com/LumineResearch/Lumine2) | 💻 | ⭐ 522 | ≈+213/day | 🆕 today | `Python`  |
| [Danil0v3s/ui-catalogue](https://github.com/Danil0v3s/ui-catalogue) | 💻 | ⭐ 592 | ≈+186/day | 🆕 today | `HTML`  |
| [isaac-btw/AmericasLauncher](https://github.com/isaac-btw/AmericasLauncher) | 💻 | ⭐ 1,251 | ≈+166/day | 🆕 today | `C#` A modern Windows launcher that automatically sets up, updates, builds, and launches Xbox Series X\|S (GDK) compatibility layers on Windows — with live port prog… |
| [Lilpez/LPZ-Framegen](https://github.com/Lilpez/LPZ-Framegen) | 💻 | ⭐ 505 | ≈+153/day | 🆕 today | `C` Frame generation for PPSA38500 on a jailbroken PS5: 30 -&gt; 60 FPS with MihawkGen + Guard and Lossless Scaling! |
| [Swordpdf/ps5-mvfg](https://github.com/Swordpdf/ps5-mvfg) | 💻 | ⭐ 488 | ≈+145/day | 🆕 today | `C` Frame generation injected into PS5 games on a jailbroken PS5 Pro (private research) |
| [rokartur/vscrs](https://github.com/rokartur/vscrs) | 💻 | ⭐ 952 | ≈+126/day | 🆕 today | `Rust` VS Code, rebuilt in Rust |
| [tshadofr/Leila](https://github.com/tshadofr/Leila) | 💻 | ⭐ 526 | ≈+124/day | 🆕 today | `TypeScript` GTA 6 on PC with one click. All the public port work merged with my own, in one launcher. |
| [DEEIX-AI/cpui](https://github.com/DEEIX-AI/cpui) | 💻 | ⭐ 552 | ≈+120/day | 🆕 today | `Rust` Native desktop apps in Rust, rendered on the CPU. |

## 📰 Other lab and company posts

<details><summary>6 posts outside the focus domains (click to expand)</summary>

| Post | Source | Published |
| :--- | :--- | :---: |
| [NVIDIA’s Sam Stanwyck: Super Intelligence, Simulation and Error-Correction Breakthroughs Accelerate the Quantum Timeline](https://blogs.nvidia.com/blog/gtc-washington-dc-2026-sam-stanwyck-quantum/) | NVIDIA Blog | 2026-12-03 |
| [Introducing MedGemma 2: Our most capable open model for health AI developers](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/) | Google Research | 2026-12-03 |
| [Molmo 3: Bringing 3D understanding and grounding to an open vision-language model](https://huggingface.co/blog/allenai/molmo3) | Hugging Face Blog | 2026-12-03 |
| [Introducing Mistral Crash Dynamics.](https://mistral.ai/news/mistral-crash-dynamics/) | Mistral AI | 2026-12-03 |
| [VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs](https://huggingface.co/blog/qvac/visionpsy2-blog) | Hugging Face Blog | 2026-12-03 |
| [‘What Matters Is Doing It’: US Department of Energy’s Darío Gil and NVIDIA’s Ian Buck on Genesis Mission’s First Year](https://blogs.nvidia.com/blog/doe-genesis-mission-gtc-dc-26/) | NVIDIA Blog | 2026-12-02 |

</details>

## Source status

- ⚠️ tracking github: HTTP 401

**🛡️ Filtered as suspected star farming (many stars, almost no forks — a malware-lure pattern; deliberately not linked)**

`diaaothman5/ai-youtube-shorts-generator` (167★ / 0 forks) · `runeBl4z3/seedance-2-5-api-sdk` (164★ / 0 forks) · `MetaCircleAI/supermimic-speedrun` (136★ / 0 forks) · `borchertnad-creator/coregold-usdt-vcc-physical-ai-robotics-rnd-team-billing-guide` (84★ / 0 forks) · `jailsonbronk21-sketch/coregold-usdt-vcc-open-weight-models-gpu-cloud-billing-guide` (113★ / 0 forks) · `keyshadougherty70-dev/coregold-usdt-vcc-open-weight-models-gpu-cloud-billing-guide` (113★ / 0 forks) · `dsolobalani-bot/coregold-usdt-vcc-open-weight-models-cloud-gpu-billing-guide` (107★ / 0 forks) · `eust-w/open-robotics-plugin` (276★ / 2 forks) · `w1ccc/sap-data-mcp` (203★ / 1 forks) · `renjiegod/godbot` (171★ / 0 forks) · `Birubhai1964/interview-copilot` (163★ / 0 forks) · `thebodytheory01-commits/final-round-ai-desktop` (163★ / 0 forks) · `khushitheonexai-cloud/events-tracker` (162★ / 0 forks) · `mansuraahmaf-rgb/telegram-tech-news-autopilot` (163★ / 0 forks) · `EnesKeremAYDIN/SeniorMode` (219★ / 2 forks) · `shamilton67/native-instruments-flesh` (320★ / 0 forks) · `GGarces36/ai-coding-agent-tool` (162★ / 0 forks) · `kasonye/browser-pilot` (158★ / 0 forks) · `PenglinChina/footgun-guard` (77★ / 0 forks) · `vikramkathole23/exasol-agent-skills` (161★ / 0 forks) · `rc8s2242sr-cmd/writing-order` (83★ / 0 forks) · `hanszcy/indie-game-art` (68★ / 0 forks) · `jaronhonda387-design/coregold-usdt-vcc-google-workspace-mcp-cli-agent-billing-guide` (84★ / 0 forks) · `ozanazhuang-eng/coregold-usdt-vcc-mcp-cli-developer-toolchain-subscriptions-guide` (83★ / 0 forks) · `Adjureee/mcp-bench` (56★ / 0 forks) · `shashanks44/play-ht-pro-2026` (332★ / 0 forks) · `YashRamirez/fakeyou-pro` (330★ / 0 forks) · `mahmoudaameralkilany-commits/nano-banana-pro-api` (164★ / 0 forks) · `1lamech/ai-image-generator-prompts` (163★ / 0 forks) · `SenpaiSpide664/ai-visual-prompt-cookbook` (160★ / 0 forks) · `KingquartzQuiet/MAX2-AI-Content-Automation-resocket` (56★ / 0 forks) · `quietbig/image-line-sytrus` (330★ / 0 forks) · `hassaanua01-cpu/build-html-ppt-skill` (163★ / 0 forks) · `lianne12221/adobe-photoshop-jadalor-photo-editor` (176★ / 0 forks) · `prasathrathnayaka/krita-dadelan-art-studio` (175★ / 0 forks) · `tcnwally/capture-one-pro-taralor` (174★ / 0 forks) · `shaypatrick04/lightroom-classic-banolin-photo-workflow` (174★ / 0 forks) · `orlovchinedu/adobe-firefly` (329★ / 0 forks) · `0x1A6C1A9Y/focus-clock` (558★ / 3 forks)
