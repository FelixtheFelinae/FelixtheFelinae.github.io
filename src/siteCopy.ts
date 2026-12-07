export type Locale = "en" | "zh";

export const homePaths = { en: "/", zh: "/zh/" };
export const realToSimPath = "projects/real-to-sim/";

export const homeCopy = {
  en: {
    nav: ["About", "Publications", "Projects", "Notes", "Contact"],
    navLabel: "Primary navigation",
    menu: "Menu",
    homeLabel: "Zimo Zhou, home",
    themeLabel: "Night mode",
    avatarLabel: "FelixtheFelinae cybernetic cat portrait",
    topics: (title: string) => `${title} topics`,
    researchFocus: "My research focuses on",
    education: "HUST BME ’28",
    viewProjects: "View projects",
    research: "Research",
    publicationIntro: "Papers and technical reports, listed with links to the manuscript, code and project page.",
    publicationStatus: "No formal publications listed yet",
    publicationNote: "Until there is finished work to cite, implementation details and open-source records are available in the projects section.",
    exploreProjects: "Explore projects",
    work: "Work",
    projectIntro: "Robotics projects documented through the problem, the system and the contribution.",
    contact: "I am interested in conversations about robots, embodied systems and practical hardware. GitHub is currently the best place to find my work and get in touch.",
    contactLink: "Find me on GitHub",
  },
  zh: {
    nav: ["关于", "论文", "项目", "随笔", "联系"],
    navLabel: "主导航",
    menu: "菜单",
    homeLabel: "Zimo Zhou，首页",
    themeLabel: "夜间模式",
    avatarLabel: "FelixtheFelinae 的机械猫头像",
    topics: (title: string) => `${title}的主题`,
    researchFocus: "我目前关注",
    education: "华科 BME ’28",
    viewProjects: "查看项目",
    research: "",
    publicationIntro: "",
    publicationStatus: "暂无论文可公开",
    publicationNote: "项目区有目前的工作和公开代码。",
    exploreProjects: "浏览项目",
    work: "",
    projectIntro: "最近做过的一些项目，包括爬壁机器人、灵巧手和仿真场景搭建。",
    contact: "欢迎来聊机器人、具身智能和硬件。公开的项目和代码可以在 GitHub 上找到。",
    contactLink: "我的 GitHub",
  },
};

export const projectCopy = [
  {
    href: "https://github.com/FelixtheFelinae/wall-climbing-quadruped",
    accent: "lime",
    en: {
      title: "Wall-Climbing Quadruped",
      description: "A quadruped robot with active suction feet for free-form surface adhesion, built around an STM32F407 controller and twelve bus servos.",
      tags: ["Robot design", "Embedded control", "Active suction"],
    },
    zh: {
      title: "爬壁四足机器人",
      description: "这台四足机器人靠脚底的主动吸附装置贴住曲面，用 STM32F407 控制 12 个总线舵机。",
      tags: ["机器人设计", "嵌入式控制", "主动吸附"],
    },
  },
  {
    href: "https://github.com/FelixtheFelinae/Dexterous-Hand-Expansion-for-Leju-Kuavo",
    accent: "magenta",
    en: {
      title: "Dexterous Hand Expansion for Leju Kuavo",
      description: "Integration work extending the Leju Kuavo humanoid platform with dexterous-hand capabilities and a practical control interface.",
      tags: ["Humanoid robotics", "Dexterous hand", "Python"],
    },
    zh: {
      title: "乐聚夸父的灵巧手集成",
      description: "把灵巧手接到夸父人形机器人上，并实现配套的控制接口。",
      tags: ["人形机器人", "灵巧手", "Python"],
    },
  },
  {
    href: realToSimPath,
    accent: "lime",
    en: {
      title: "SceneCreator: Real-to-Sim Scene Generation",
      description: "A research prototype that builds articulated simulation assets from text, photos and videos and assembles them into OpenUSD scenes.",
      tags: ["Real-to-Sim", "Scene generation", "Robot simulation"],
      status: "Private research prototype",
    },
    zh: {
      title: "SceneCreator · 把真实场景搬进仿真",
      description: "从文字、照片或视频生成带关节的模型，再用 OpenUSD 搭建机器人仿真场景。",
      tags: ["Real-to-Sim", "场景生成", "机器人仿真"],
      status: "原型开发中，代码暂未公开",
    },
  },
];
