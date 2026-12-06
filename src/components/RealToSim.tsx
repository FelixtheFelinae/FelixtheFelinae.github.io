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
    back: "返回项目列表",
    field: "现实到仿真 · 机器人仿真",
    lead: "SceneCreator 从文字、照片和视频生成带关节的仿真资产，再用 OpenUSD 组装场景，用于机器人操作研究。",
    workflow: "从参考资料到仿真场景",
    plan: "规划场景",
    planText: "跨帧识别物体，记录估计尺寸和相对位姿。也可以用一段文字启动单资产任务。",
    build: "构建并审核资产",
    buildText: "定义零件、关节、行程和机械联动关系，例如开盖后才能抽出托盘。沿用 Artisan 的设计、建模和审核流程生成参数化实体，计算质量属性，并检查装配、碰撞与运动。",
    assemble: "组装和导出",
    assembleText: "核对导出资产的尺寸，并按规划位姿在 OpenUSD 中组装。前景资产提供碰撞几何，视觉背景由独立的实验流程处理。",
    examples: "原型样例",
    examplesText: "一个从单张照片重建的紧固件盒展示了上盖与托盘的互锁；另一个双资产样例检验了 OpenUSD 组装和尺寸核对。实验覆盖了资产行为与场景组装，为后续机器人评测提供场景基础。整场景物理和机器人评测仍需分别验证。",
    status: "项目状态",
    statusText: "SceneCreator 目前是私有研究原型。实现完善后会考虑开源。",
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
