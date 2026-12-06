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
    field: "Agentic Robotics",
    education: "HUST BME ’28",
    viewProjects: "View projects",
    research: "Research",
    publicationIntro: "Papers and technical reports, listed with links to the manuscript, code and project page.",
    publicationStatus: "No formal publications listed yet",
    publicationNote: "Until there is finished work to cite, implementation details and open-source records are available in the projects section.",
    exploreProjects: "Explore projects",
    work: "Work",
    projectIntro: "Robotics projects documented through the problem, the system and the contribution.",
    writing: "Writing",
    noteIntro: "Short writing on research, engineering choices and life around the work.",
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
    field: "机器人智能体（Agentic Robotics）",
    education: "华科 BME ’28",
    viewProjects: "查看项目",
    research: "",
    publicationIntro: "",
    publicationStatus: "暂时还没有论文可以分享",
    publicationNote: "现阶段的工作和公开代码可以在项目里看到。",
    exploreProjects: "浏览项目",
    work: "",
    projectIntro: "这几年做过的项目，从爬壁四足、灵巧手到机器人仿真。",
    writing: "",
    noteIntro: "记一些做项目时遇到的问题，也写点研究之外的事。",
    contact: "如果你也对机器人、具身智能或硬件感兴趣，欢迎来聊。我的项目和开源代码都在 GitHub 上。",
    contactLink: "去 GitHub 找我",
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
      title: "给乐聚夸父接上灵巧手",
      description: "把灵巧手接入夸父人形机器人，并做了一套控制接口。",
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
      description: "用文字、照片或视频做出带关节的模型，再用 OpenUSD 把这些模型摆成一个可供机器人使用的仿真场景。",
      tags: ["Real-to-Sim", "场景生成", "机器人仿真"],
      status: "原型开发中，代码暂未公开",
    },
  },
];

export const noteCopy = [
  {
    en: {
      type: "Personal",
      date: "Sep 2026",
      title: "A quieter place for the work",
      summary: "Rebuilding this site around clear research context, honest project records and room for longer notes as the work develops.",
    },
    zh: {
      type: "个人随笔",
      date: "2026 年 9 月",
      title: "为什么重做这个网站",
      summary: "想把自己在做什么讲清楚，也把项目里的取舍和踩过的坑记下来。以后有值得展开的话题，就在这里慢慢写。",
    },
  },
  {
    href: projectCopy[0].href,
    en: {
      type: "Project note",
      date: "Aug 2026",
      title: "Wall-climbing quadruped: system overview",
      summary: "A compact introduction to the mechanical, adhesion and embedded-control ideas behind the platform.",
    },
    zh: {
      type: "项目笔记",
      date: "2026 年 8 月",
      title: "爬壁四足机器人是怎么做的",
      summary: "聊聊四条腿怎么做、脚底怎么吸住，以及控制板怎么驱动整台机器人。",
    },
  },
];
