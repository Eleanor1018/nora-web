export interface ProjectHighlight {
  icon: 'map' | 'accessibility' | 'offline' | 'globe' | 'cpu' | 'bot' | 'radio' | 'terminal'
  title: string
  body: string
}

export interface ProjectVideoClip {
  src: string
  poster: string
  zh: string
  en: string
}

export type ProjectPreview =
  | {
      kind: 'adaptive-image'
      zhLight: string
      zhDark: string
      enLight: string
      enDark: string
      badge: { zh: string; en: string }
      alt: { zh: string; en: string }
      caption: { zh: string; en: string }
    }
  | {
      kind: 'video-demos'
      featuredIndex: number
      badge: { zh: string; en: string }
      clips: ProjectVideoClip[]
    }

export interface ProjectLocaleCopy {
  name: string
  status: string
  tagline: string
  summary: string
  platforms: string[]
  highlights: ProjectHighlight[]
}

export interface ProjectItem {
  id: string
  repoName: string
  githubUrl: string
  license: string
  iconLight: string
  iconDark?: string
  homepageUrl: { zh: string; en: string }
  homepageLabel: { zh: string; en: string }
  preview: ProjectPreview
  zh: ProjectLocaleCopy
  en: ProjectLocaleCopy
  techStack: string[]
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lycoris-map',
    repoName: 'Project-Lycoris/lycoris-map',
    githubUrl: 'https://github.com/Project-Lycoris/lycoris-map',
    license: 'MIT',
    iconLight: '/projects/lycoris-icon.png',
    iconDark: '/projects/lycoris-icon-dark.png',
    homepageUrl: {
      zh: 'https://lycoris-map.cn',
      en: 'https://lycoris-map.com',
    },
    homepageLabel: {
      zh: '打开在线地图',
      en: 'Open Live Map',
    },
    preview: {
      kind: 'adaptive-image',
      zhLight: '/projects/previews/lycoris-zh-light.webp',
      zhDark: '/projects/previews/lycoris-zh-dark.webp',
      enLight: '/projects/previews/lycoris-en-light.webp',
      enDark: '/projects/previews/lycoris-en-dark.webp',
      badge: {
        zh: '线上实时界面',
        en: 'Live UI',
      },
      alt: {
        zh: '夏水仙地图界面预览：展示无障碍卫生间实拍图、分类筛选条与地图点位',
        en: 'Lycoris Maps preview showing accessible restroom photos, category filters, and map pins',
      },
      caption: {
        zh: '线上网页端实景预览 · 自动跟随浅色 / 深色与中英文切换',
        en: 'Live Web UI preview · adapts to light/dark theme and language',
      },
    },
    zh: {
      name: '夏水仙地图',
      status: '持续迭代中',
      tagline: '一起跨越山与海，社区共建的无障碍设施地图',
      summary:
        '将社区贡献并审核过的无障碍卫生间、母婴室与友好医疗机构汇聚于一张开放地图，提供实拍照片、开放时间、临近关门提醒与多端导航，面向 WCAG 2.2 AA 无障碍标准打造。',
      platforms: ['网页版已上线', 'iOS 18+ TestFlight', 'Android 8+ APK', 'Rust / PostGIS 后端'],
      highlights: [
        {
          icon: 'map',
          title: '找得到、看得清',
          body: '支持按无障碍卫生间、母婴室、友好医疗机构与正在营业实时筛选，采用色弱友好带符号图钉，详情附实拍灯箱与更新时间。',
        },
        {
          icon: 'accessibility',
          title: 'WCAG 2.2 AA 无障碍体验',
          body: '内置浅色、深色与高对比度主题、动态字号缩放、完整键盘焦点流与 VoiceOver / TalkBack 屏幕阅读器语义。',
        },
        {
          icon: 'offline',
          title: '弱网与地下空间可用',
          body: '原生 iOS / Android 内置离线点位与收藏缓存；草稿本机持久保存，支持断网分片断点续传。',
        },
        {
          icon: 'globe',
          title: '三端一致与隐私克制',
          body: 'Web、iOS 与 Android 共用 Rust / PostGIS 接口，支持多底图与主流导航直达，语音搜索纯端侧运行不上云。',
        },
      ],
    },
    en: {
      name: 'Lycoris Maps',
      status: 'Active',
      tagline: 'Across mountains and seas, together — a community-built accessibility map.',
      summary:
        'Brings community-contributed, moderated accessible toilets, nursing rooms, and friendly medical clinics onto one calm, open map with real photos, opening hours, and WCAG 2.2 AA accessibility.',
      platforms: ['Web Live', 'iOS 18+ TestFlight', 'Android 8+ APK', 'Rust / PostGIS API'],
      highlights: [
        {
          icon: 'map',
          title: 'Find reliable places fast',
          body: 'Live filters for accessible toilets, nursing rooms, friendly clinics, and open-now status, with colorblind-friendly symbol pins and photo lightboxes.',
        },
        {
          icon: 'accessibility',
          title: 'Built for WCAG 2.2 AA',
          body: 'Light, Dark, and High-Contrast themes, fluid dynamic type scaling, full keyboard navigation, and VoiceOver / TalkBack semantics.',
        },
        {
          icon: 'offline',
          title: 'Works underground & offline',
          body: 'Native iOS and Android read-only disk caches for places and bookmarks, plus durable offline drafts with resumable chunked uploads.',
        },
        {
          icon: 'globe',
          title: 'Three clients, one API',
          body: 'Web, native iOS 18+, and Android 8+ backed by Rust & PostGIS, with multi-basemap support and on-device privacy-first voice search.',
        },
      ],
    },
    techStack: ['TypeScript', 'React', 'Rust / Axum', 'PostGIS', 'SwiftUI', 'Jetpack Compose'],
  },
  {
    id: 'human-humanoid-tools',
    repoName: 'Roboparty/human-humanoid-tools',
    githubUrl: 'https://github.com/Roboparty/human-humanoid-tools',
    license: 'Apache-2.0',
    iconLight: '/projects/hhtools-robot.svg',
    homepageUrl: {
      zh: 'https://roboparty.github.io/human-humanoid-tools/',
      en: 'https://roboparty.github.io/human-humanoid-tools/',
    },
    homepageLabel: {
      zh: '访问项目主页',
      en: 'Project Page',
    },
    preview: {
      kind: 'video-demos',
      featuredIndex: 0,
      badge: {
        zh: '动作重映射演示',
        en: 'Retargeting Demo',
      },
      clips: [
        {
          src: '/projects/previews/hhtools-demo-02.mp4',
          poster: '/projects/previews/hhtools-demo-02-poster.jpg',
          zh: '人体 → 机器人同步重映射',
          en: 'Human → Humanoid retargeting',
        },
        {
          src: '/projects/previews/hhtools-demo-03.mp4',
          poster: '/projects/previews/hhtools-demo-03-poster.jpg',
          zh: '复杂地形与台阶攀爬（HSI）',
          en: 'Terrain & step climbing (HSI)',
        },
        {
          src: '/projects/previews/hhtools-demo-04.mp4',
          poster: '/projects/previews/hhtools-demo-04-poster.jpg',
          zh: '跑酷与障碍跨越',
          en: 'Parkour & obstacle vaulting',
        },
        {
          src: '/projects/previews/hhtools-demo-01.mp4',
          poster: '/projects/previews/hhtools-demo-01-poster.jpg',
          zh: '人机物体交互（HOI）',
          en: 'Object interaction (HOI)',
        },
      ],
    },
    zh: {
      name: 'Human-Humanoid Tools',
      status: '持续迭代中',
      tagline: '让人形机器人在约 30 秒内完成跑酷、跳舞与交互动作的重映射',
      summary:
        '开源人形机器人动作重映射与数据集分析工具箱，覆盖人体→机器人、机器人→机器人、亚毫秒级实时遥操、视频→动作提取，以及支持 CLI 与 MCP 的自动化工作流。',
      platforms: ['跨平台桌面端', 'WebUI 工作台', '批处理 CLI', 'Agent / MCP'],
      highlights: [
        {
          icon: 'cpu',
          title: '碰撞安全的高精度重映射',
          body: '默认采用 FRAX（EMR 配置），支持胶囊/SDF 碰撞保护、单帧跳变修复、地形与物体交互（HOI/HSI）及灵巧手重定向。',
        },
        {
          icon: 'bot',
          title: '预标定 7 款机型，适配任意 URDF',
          body: '桌面端内置 30 个动作与 49 份经校验默认标定（ROBOTO 01、Unitree G1、Fourier GR-2 等），也支持拖入任意 URDF 自动标定。',
        },
        {
          icon: 'radio',
          title: '实时遥操与视频转动作',
          body: '通过 hhtools teleop 与 WebSocket 提供亚毫秒级因果微分 IK 实时遥操，并可选接入 GVHMR 从视频生成动作。',
        },
        {
          icon: 'terminal',
          title: '数据集分析与 Agent 自动化',
          body: '支持 AMASS / LAFAN / SMPL 等多格式扫描、嵌入聚类与量化误差诊断，可通过 CLI、JSON 接口或 MCP 驱动批量任务。',
        },
      ],
    },
    en: {
      name: 'Human-Humanoid Tools',
      status: 'Active',
      tagline: 'Retarget parkour, dance, and interaction clips onto any humanoid in ~30 seconds.',
      summary:
        'Open-source humanoid motion retargeting and dataset analysis toolkit covering Motion→Robot, Robot→Robot, sub-millisecond real-time teleop, Video→Motion extraction, and Agent / MCP automation.',
      platforms: ['Desktop App', 'WebUI', 'Batch CLI', 'Agent / MCP'],
      highlights: [
        {
          icon: 'cpu',
          title: 'Collision-safe motion retargeting',
          body: 'Uses FRAX (EMR profile) with analytical capsule/SDF collision barriers, pop repair, terrain & object interaction (HOI/HSI), and dexterous hands.',
        },
        {
          icon: 'bot',
          title: '7 pre-calibrated humanoids & any URDF',
          body: 'Ships with 30 motions and 49 validated calibrations (ROBOTO 01, Unitree G1, Fourier GR-2, and more), or drag in any URDF for automatic calibration.',
        },
        {
          icon: 'radio',
          title: 'Real-time teleop & Video→Motion',
          body: 'Stream live poses via hhtools teleop or WebSocket with sub-millisecond causal differential IK, plus optional GVHMR video-to-motion extraction.',
        },
        {
          icon: 'terminal',
          title: 'Dataset analytics & MCP automation',
          body: 'Scan, tag, embed, and cluster AMASS/LAFAN/SMPL clips with height-normalized IK diagnostics, driven from CLI, JSON API, or MCP agents.',
        },
      ],
    },
    techStack: ['Python 3.12+', 'FRAX / IK', 'CUDA 12', 'URDF / SMPL', 'WebUI', 'MCP'],
  },
]
