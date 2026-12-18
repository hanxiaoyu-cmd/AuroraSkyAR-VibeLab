<div align="center">

<img src="docs/assets/svg/aurora-hero.svg" alt="极光之境 AuroraSky AR Hero Banner" width="100%" />

<br />

[![Unity](https://img.shields.io/badge/Unity-6000.3.14f1-0B132B?style=for-the-badge&logo=unity&logoColor=1CFF8A)](https://unity.com/)
[![PICO XR](https://img.shields.io/badge/PICO_XR-Spatial_MR-0B132B?style=for-the-badge&logoColor=1AE0FF)](https://developer.picoxr.com/)
[![PICO Space Program](https://img.shields.io/badge/PICO_Space_Program-VibeLab-0B132B?style=for-the-badge&logoColor=7B61FF)](vibelab.yaml)
[![URP](https://img.shields.io/badge/URP-17.4.0-0B132B?style=for-the-badge&logoColor=AD47FF)](https://unity.com/)
[![Version](https://img.shields.io/badge/Version-v0.7-0B132B?style=for-the-badge&logoColor=FF29A3)](#quick-start)
[![Interactive Showcase](https://img.shields.io/badge/Showcase-WebGL_Live_Portal-0D1B2A?style=for-the-badge&logo=githubpages&logoColor=1CFF8A)](https://hanxiaoyu-cmd.github.io/AuroraSkyAR-VibeLab/)

<br />

*“当现实的夜幕低垂，抬眸之间，万丈星河与极地磁暴将在你的头顶悄然苏醒。”*

[**在线梦幻展厅**](https://hanxiaoyu-cmd.github.io/AuroraSkyAR-VibeLab/) ·
[**极境掠影**](#visual-gallery) ·
[**四大星域**](#the-four-realms) ·
[**空间交互**](#spatial-interaction) ·
[**声光共鸣**](#audio-resonance) ·
[**技术架构**](#architecture) ·
[**启程指南**](#quick-start)

</div>

<br />

<img src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## 🌌 序言 · Prelude

**极光之境（AuroraSky AR）** 是一款为 **PICO 混合现实（MR / Video See-Through）** 头显打造的沉浸式体积极光天穹应用（`com.auroraar.picosky`）。

它以真实大气原子发射光谱与极地星场为基础，结合 **Unity 6 (`6000.3.14f1`)** 与 **URP** 定制体积极光光幕着色器，将 `557.7 nm` 氧原子翡翠主幕、`427.8 nm` 氮离子粉紫跃动下缘与 `630.0 nm` 稀世红冕编织进真实世界的天空之上。无需远赴极圈，只需戴上头显仰望天穹——或者在室内轻启演示穹顶——即可用目光、裸手或声波指挥一整片流动的极光星海。

> [!TIP]
> **沉浸式 WebGL 极光展示站（在线直达）**：点击前往 [**AuroraSky AR 梦幻交互展厅**](https://hanxiaoyu-cmd.github.io/AuroraSkyAR-VibeLab/)（源码位于 [`docs/index.html`](docs/index.html)）。内置手写 **WebGL 体积极光引擎**、可互动的「极光之境」弧面空间玻璃控制坞、四大星域一键换肤与可选北欧氛围合成音。

<br />

<img id="visual-gallery" src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## ✨ 极境掠影 · Visual Gallery

<table>
  <tr>
    <td colspan="2" align="center">
      <img src="docs/assets/previews/glass_ui_closeup.jpg" alt="Spatial Glass Control Dock and Iceland Emerald Aurora" width="100%" />
      <br />
      <sub><b>空间弧面玻璃控制坞 · Spatial Curved Glass Dock</b> — <code>SpatialGlassPanel.shader</code> 磨砂玻璃面板与「冰岛极夜」主光幕实机渲染预览</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/previews/iceland_horizon.jpg" alt="Iceland Emerald Horizon" width="100%" />
      <br />
      <sub><b>冰岛极夜 · Iceland Emerald</b><br />557.7nm 翡翠流光幕与北欧天际山峦剪影</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/previews/substorm_corona.jpg" alt="Solar Substorm Corona" width="100%" />
      <br />
      <sub><b>极光磁暴 · Solar Substorm</b><br />高速太阳风驱动的强竖纹电光跃动与高空紫辉</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/previews/arctic_violet_ui.jpg" alt="Arctic Violet and Space Dock" width="100%" />
      <br />
      <sub><b>冰川星河 · Arctic Violet</b><br />极地冰蓝青幕、深空紫晶丝绸与弧面交互控制面板</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/previews/crimson_daytime.jpg" alt="Crimson Corona Daytime Veil" width="100%" />
      <br />
      <sub><b>绯红苍穹 · Crimson Corona（昼夜适应）</b><br />630.0nm 稀世红冕叠加日间对比幕自适应效果</sub>
    </td>
  </tr>
</table>

<br />

<img id="the-four-realms" src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## 🌠 四大极光星域 · The Four Realms

`AuroraSkyCinematic.shader` 以多层 FBM 噪声查表（`AuroraNoiseFBM`）与竖向极光纤维查表（`AuroraFilamentLUT`）构建出具有高度分层结构与自然地磁呼吸律动（22 秒周期亚暴波）的立体天穹。四大预设定义于 `AuroraPresetData.cs`，切换时由 `AuroraDirector` 执行平滑色彩与动力学插值：

<div align="center">
  <img src="docs/assets/svg/aurora-spectrum.svg" alt="Atmospheric Aurora Emission Spectrum" width="100%" />
</div>

<br />

| 星域预设 | 意象与光谱特征 | 核心 / 下缘 / 高空色 | 强度 · 流速 · 密度 | 联动北欧氛围曲 |
| :--- | :--- | :---: | :---: | :--- |
| **冰岛极夜**<br />`IcelandEmerald` | 557.7nm 翡翠主光幕 · 粉紫活跃下缘 | `#1CFF8A` · `#FF29A3` · `#1A5CF5` | `0.90` · `0.46` · `1.08` | `AuroraBGM_IcelandEmerald` |
| **极光磁暴**<br />`SolarSubstorm` | 高速太阳风 · 强竖纹电光跃动 | `#3DFF70` · `#FF1F75` · `#732EFF` | `1.16` · `0.88` · `1.30` | `AuroraBGM_SolarSubstorm` |
| **冰川星河**<br />`ArcticViolet` | 极地冰蓝青幕 · 深空紫晶丝绸 | `#1AE0FF` · `#AD47FF` · `#2E29E0` | `0.84` · `0.40` · `1.00` | `AuroraBGM_ArcticViolet` |
| **绯红苍穹**<br />`CrimsonCorona` | 630.0nm 稀世红冕 · 玫瑰金绿辉 | `#FF3857` · `#29FF9E` · `#9E1442` | `0.96` · `0.56` · `1.14` | `AuroraBGM_CrimsonCorona` |

<br />

<img id="spatial-interaction" src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## 🪄 隔空指挥与空间感知 · Spatial Magic

### 1. 多模态天穹交响（`AuroraInteractionController.cs`）

| 交互方式 | 触发动作 | 天穹视觉与反馈 |
| :--- | :--- | :--- |
| **眼动追踪 · Eye Gaze** | 注视夜空并轻捏手指 | 唤醒星光准星 `EyeGazeReticle`，于注视方向绽放地磁能量脉冲 |
| **裸手绘光 · Air Conducting** | 抬手指向天穹轻拂移动 | 4 节点实时轨迹拖尾（`_InteractTrail0..3`）引导极光丝绸随指尖流转 |
| **横挥换幕 · Horizontal Swipe** | 单手在空中横向轻挥 | 无感切换下一重极光星域，光幕无缝渐变过渡 |
| **双手塑形 · Two-Hand Sculpt** | 双手开合或聚拢 | 扩张或收敛极光卵环半径（`_OvalRadiusScale`），并卷起深空旋涡扭转 |
| **托举极光波 · Upward Surge** | 双手同步向上托举 | 掀起横扫天际的彩色极光浪潮与地磁脉冲涟漪，伴随风铃清响 |
| **手柄射线 · Controller Ray** | 扣动扳机 / `Menu · Y · B` | 射向天穹触发脉冲与 `0.35` 触觉震动反馈；一键折叠/展开空间玻璃控制坞 |

### 2. 三重智慧天空感知（`SkyRecognitionController.cs`）

- **室外自动（`AutoOutdoor`）**：融合头显仰角（`-8° ~ +8°` 平滑唤醒）、顶部遮挡侦测（`OutdoorCeilingDetector`）、环境深度置信度（`EnvironmentDepthProvider`）与相机天空分割（`CameraSkySegmenter`），在确认室内天花板时静默收敛，步入户外仰望即刻盛放。
- **室内演示（`IndoorPreview`）**：打破空间边界，在房间内自动调高地平线与穹顶包络，直接呈现完整极夜奇观。
- **全天候 AR（`AlwaysOnAR`）**：始终以混合现实模式在视野上方维持极光星幕，结合实时深度遮挡（`_UseEnvDepthOcclusion`）让极光隐没于建筑与树木轮廓之后。

<br />

<img id="audio-resonance" src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## 🎵 声光共鸣 · Audio Resonance

由 `AuroraMusicReactor.cs` 与 `AuroraSpatialAudio.cs` 驱动的音频可视化管线，让声音的每一次起伏都化作极光的呼吸：

- **512-Bin Blackman-Harris FFT 实时分析**：提取低频 `Bass (35–185 Hz)`、中频 `Mid (185–1650 Hz)`、高频 `Treble (1.65–9 kHz)`、瞬态节拍脉冲 `BeatImpulse` 以及 12 段对数均衡器柱状频谱，实时注入着色器 `_MusicBands` 驱动光幕流速与竖纹辉光。
- **三重音乐播放模式**：
  1. **跟随主题（`ThemeAuto`）**：根据当前极光星域，以等功率平滑交叉淡入淡出切换 4 首专属北欧氛围音景。
  2. **律动预设曲目（`PresetSong`）**：内置 4 首精心编排的极地节拍曲目：
     - `极光脉冲` — `112 BPM · 律动电子`（`AuroraSong_Pulse`）
     - `北欧星夜` — `96 BPM · 治愈钢琴`（`AuroraSong_StarPiano`）
     - `冰原电波` — `118 BPM · 极地合成器`（`AuroraSong_IceWave`）
     - `极地漫游` — `86 BPM · 温暖 Lo-Fi`（`AuroraSong_PolarLofi`）
  3. **本地音乐（`LocalFile`）**：通过 `AuroraLocalMusicLoader` 直接读取 PICO 头显本地存储中的音频文件随曲起舞。

<br />

<img id="architecture" src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## 🏛️ 技术架构与管线 · Architecture

```mermaid
flowchart LR
    subgraph Input["空间感知与多模态输入"]
        S["SkyRecognitionController<br/>仰角 · 深度 · 天空分割"]
        I["AuroraInteractionController<br/>眼动 · 裸手 · 手柄射线"]
        A["AuroraMusicReactor<br/>512-Bin Blackman-Harris FFT"]
    end

    subgraph Core["星穹导演中枢"]
        D["AuroraDirector<br/>预设插值 · 22s 亚暴波<br/>动态步数与眼分辨率自适应"]
        U["AuroraControlDockUI<br/>空间弧面玻璃控制坞"]
    end

    subgraph Render["URP 4K 混合现实渲染"]
        SH["AuroraSkyCinematic.shader<br/>14–24 步体积光线步进 · FBM/Filament LUT"]
        VST["PICO VST 管线<br/>1.25× 超采样 · Low Foveation · 锐化"]
    end

    S --> D
    I --> D
    A --> D
    U <--> D
    D --> SH --> VST
```

<details>
<summary><b>📂 展开工程结构与核心着色器特性</b></summary>

```text
AuroraSkyAR-VibeLab (极光之境)
├── docs/                       # GitHub Pages 沉浸式 WebGL 交互展示页与 README 视觉资产
│   ├── index.html              # 极光展厅主页面（含空间控制坞、4K 画廊灯箱）
│   ├── aurora-engine.js        # WebGL GLSL 16 步体积极光引擎（含 Canvas 2D 回退）
│   ├── app.js                  # 交互逻辑、Web Audio 北欧氛围合成音与中英切换
│   ├── styles.css              # VisionOS 极夜空间玻璃样式表
│   └── assets/                 # 自定义动态 SVG 与 1080p Web 优化预览图
├── launcher/                   # PICO VibeLab Android 应用启动模块与 3D/SDF 图标资源
├── unityLibrary/               # Unity 6 导出的 PICO XR 运行时与原生库
├── shared/                     # Gradle 共享构建配置
└── vibelab.yaml                # PICO VibeLab 发布元信息与版本说明 (v0.7)

# Unity 工程核心模块（AuroraAR）
# ├── Scripts/  AuroraAppBootstrap · AuroraDirector · AuroraPresetData
# │             AuroraInteractionController · AuroraControlDockUI
# │             AuroraMusicReactor · AuroraSpatialAudio · SkyRecognitionController
# └── Shaders/  AuroraSkyCinematic · SpatialGlassPanel · MiniAuroraPreview · EyeGazeReticle
```

- **动态画质自适应（`AuroraDirector.UpdateDynamicQuality`）**：真机运行时持续监测帧率，若平均帧率低于 `78 FPS` 将平滑下调光线步进数（`24 → 14`）及眼分辨率缩放（`1.25× → 1.10×`），高于 `86 FPS` 时自动恢复画质，兼顾极光细腻度与 90Hz 流畅度。
- **PICO 4K 锐化渲染管线（`AuroraAppBootstrap`）**：启动即配置 `1.25×` 渲染分辨率缩放、`FoveationLevel.Low` 以及 `QualitySharpeningAndSelfAdaptive` 超分锐化，确保极光竖向纤维纤毫毕现。

</details>

<br />

<img id="quick-start" src="docs/assets/svg/aurora-divider.svg" alt="Aurora Divider" width="100%" />

## 🚀 启程指南 · Quick Start

### 1. 环境准备
- **Unity Editor**：`6000.3.14f1`（Unity 6，含 Android Build Support / OpenJDK / NDK）
- **渲染管线与 SDK**：URP `17.4.0`、PICO Unity XR SDK、XR Interaction Toolkit `3.4.1`（已配置于 Unity 工程 `Packages/manifest.json`）
- **目标设备**：支持彩色透视（VST）与手势/眼动追踪的 **PICO MR 头显**

### 2. VibeLab 构建与真机部署
本仓库已集成 VibeLab 导出工程（[`vibelab.yaml`](vibelab.yaml) · [`build.gradle`](build.gradle)），支持通过 Gradle 直接构建 Android APK；在完整 Unity 工程中也可通过顶部菜单栏 `AuroraAR`（`AuroraProjectBuilder.cs`）执行自动化流水线：

1. `AuroraAR/1. Build Scene and Assets` — 自动生成 FBM / Filament LUT 纹理、字体资源、材质与 `AuroraMain.unity` 空间玻璃 UI 场景。
2. `AuroraAR/2. Render Verification Previews` — 离屏渲染 5 张 4K (`3840×2160`) 极光与 UI 校验图至 `Verification/previews/`。
3. `AuroraAR/3. Build Android APK` — 编译并输出可安装于 PICO 头显的 `Build/AuroraSkyAR.apk`（包名 `com.auroraar.picosky`）。

### 3. 在线访问梦幻交互展示界面（GitHub Pages）
本仓库已配置 GitHub Pages（`main` 分支 `/docs` 目录），可直接访问：
- **[https://hanxiaoyu-cmd.github.io/AuroraSkyAR-VibeLab/](https://hanxiaoyu-cmd.github.io/AuroraSkyAR-VibeLab/)**

<br />

<div align="center">
  <img src="docs/assets/svg/aurora-footer.svg" alt="AuroraSky AR Footer" width="100%" />
</div>
