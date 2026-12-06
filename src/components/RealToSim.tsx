import { homePaths, type Locale } from "../siteCopy";

const detailCopy = {
  en: {
    back: "All projects",
    field: "Real-to-Sim · Robot simulation",
    lead: "SceneCreator turns text, photos and videos into articulated simulation assets, then assembles those assets into OpenUSD scenes for robot manipulation research.",
    workflow: "From references to a simulation scene",
    plan: "Plan the scene",
    planText: "Identify objects across frames and record their estimated dimensions and relative poses. A text prompt can also start a single-asset task.",
    build: "Build and review assets",
    buildText: "Define parts, joints, travel limits and relationships such as a lid that must open before a tray can slide out. Build on Artisan’s design, modeling and review workflow to generate parametric solids, derive mass properties and check assembly, collisions and motion.",
    assemble: "Assemble and export",
    assembleText: "Check exported dimensions and compose the assets at their planned poses in OpenUSD. Foreground assets supply collision geometry. A separate experimental background pipeline handles visual context.",
    examples: "Prototype examples",
    examplesText: "A fastener box reconstructed from a single image demonstrated the lid-and-tray interlock. A separate two-asset fixture exercised OpenUSD composition and dimension checks. These experiments cover asset behavior and scene assembly and support the longer-term goal of building scenes for downstream robot evaluation. Whole-scene physics and robot evaluation remain separate validation steps.",
    status: "Project status",
    statusText: "SceneCreator is a private research prototype. The source may be released once the implementation is ready.",
  },
  zh: {
    back: "返回项目",
    field: "把真实场景搬进仿真",
    lead: "想让机器人在仿真里开盖、抽托盘，光有物体的外形还不够，还得让零件按正确的方式运动。SceneCreator 用文字、照片或视频做出带关节的模型，再把它们组装成 OpenUSD 场景。",
    workflow: "一套场景是怎么做出来的",
    plan: "先弄清场景里有什么",
    planText: "从照片或视频里辨认物体，估算各自的大小，理清它们摆在哪里、朝向哪里。只做一个物体时，也可以从一段文字开始。",
    build: "把零件做出来，再检查能不能动",
    buildText: "用 Artisan 的流程做参数化模型，设定关节和行程，算出质量与惯量。拿盒子来说，盖子关着时托盘要抽不出来，开盖后又要能顺畅滑动。",
    assemble: "把模型摆回场景里",
    assembleText: "核对模型尺寸，再按原先估计的位置和朝向放进 OpenUSD 场景。机器人接触和碰撞用的是前景物体的几何模型，看到的背景则由另一套实验流程生成。",
    examples: "目前做出来的例子",
    examplesText: "试着用一张照片做了个紧固件盒，检查了开盖后才能抽出托盘的动作。也用两个独立模型试过场景组装和尺寸核对。接下来还要单独测整套场景里的物理表现，再让机器人进去跑评测。",
    status: "开发进度",
    statusText: "目前还在做原型，代码暂未公开。等实现再完善一些，会考虑开源。",
  },
};

export function RealToSim({ locale }: { locale: Locale }) {
  const copy = detailCopy[locale];
  return (
    <main className="project-detail">
      <header className="detail-hero">
        <a className="detail-back" href={`${homePaths[locale]}#projects`}><span aria-hidden="true">←</span> {copy.back}</a>
        <p className="eyebrow">{copy.field}</p>
        <h1>SceneCreator</h1>
        <p className="detail-lead">
          {copy.lead}
        </p>
      </header>

      <section className="detail-section" aria-labelledby="workflow-title">
        <h2 id="workflow-title">{copy.workflow}</h2>
        <ol className="detail-workflow">
          <li>
            <h3>{copy.plan}</h3>
            <p>{copy.planText}</p>
          </li>
          <li>
            <h3>{copy.build}</h3>
            <p>{copy.buildText}</p>
          </li>
          <li>
            <h3>{copy.assemble}</h3>
            <p>{copy.assembleText}</p>
          </li>
        </ol>
      </section>

      <section className="detail-section" aria-labelledby="examples-title">
        <h2 id="examples-title">{copy.examples}</h2>
        <p>
          {copy.examplesText}
        </p>
      </section>

      <section className="detail-section" aria-labelledby="status-title">
        <h2 id="status-title">{copy.status}</h2>
        <p>
          {copy.statusText}
        </p>
      </section>
    </main>
  );
}
