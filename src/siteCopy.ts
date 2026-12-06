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
    field: "智能体机器人（Agentic Robotics）",
    education: "华中科技大学 BME ’28",
    viewProjects: "查看项目",
    research: "研究",
    publicationIntro: "这里汇集论文与技术报告，并附上原文、代码和项目页面链接。",
    publicationStatus: "暂无正式发表的论文",
    publicationNote: "目前可以在项目栏目查看实现细节和开源记录。",
    exploreProjects: "浏览项目",
    work: "实践",
    projectIntro: "从问题、系统实现和具体贡献三个方面记录机器人项目。",
    writing: "写作",
    noteIntro: "关于研究、工程取舍和日常实践的短文。",
    contact: "欢迎交流机器人、具身系统和硬件实践。目前可以通过 GitHub 查看我的工作并与我联系。",
    contactLink: "在 GitHub 联系我",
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
      description: "一款配有主动吸附足端的四足机器人，可附着在自由曲面上，采用 STM32F407 控制器和 12 个总线舵机。",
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
      title: "乐聚夸父人形机器人灵巧手扩展",
      description: "为乐聚夸父人形机器人集成灵巧手，并实现可用的控制接口。",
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
      title: "SceneCreator：从现实到仿真的场景生成",
      description: "一个研究原型，从文字、照片和视频生成带关节的仿真资产，并将其组装为 OpenUSD 场景。",
      tags: ["Real-to-Sim", "场景生成", "机器人仿真"],
      status: "私有研究原型",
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
      title: "给研究留一块安静的地方",
      summary: "重新整理这个网站，把研究背景交代清楚，如实记录项目，也为今后写更长的笔记留些空间。",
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
      title: "爬壁四足机器人系统概览",
      summary: "简要介绍这套平台的机械结构、吸附方案和嵌入式控制思路。",
    },
  },
];
