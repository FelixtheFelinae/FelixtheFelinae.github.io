export const realToSimPath = "/projects/real-to-sim/";

export function RealToSim() {
  return (
    <main className="project-detail">
      <header className="detail-hero">
        <a className="detail-back" href="/#projects"><span aria-hidden="true">←</span> All projects</a>
        <p className="eyebrow">Real-to-Sim · Robot simulation</p>
        <h1>SceneCreator</h1>
        <p className="detail-lead">
          SceneCreator turns text, photos and videos into articulated simulation assets, then assembles
          those assets into OpenUSD scenes for robot manipulation research.
        </p>
      </header>

      <section className="detail-section" aria-labelledby="workflow-title">
        <h2 id="workflow-title">From references to a simulation scene</h2>
        <ol className="detail-workflow">
          <li>
            <h3>Plan the scene</h3>
            <p>Identify objects across frames and record their estimated dimensions and relative poses. A text prompt can also start a single-asset task.</p>
          </li>
          <li>
            <h3>Build and review assets</h3>
            <p>Define parts, joints, travel limits and relationships such as a lid that must open before a tray can slide out. Build on Artisan’s design, modeling and review workflow to generate parametric solids, derive mass properties and check assembly, collisions and motion.</p>
          </li>
          <li>
            <h3>Assemble and export</h3>
            <p>Check exported dimensions and compose the assets at their planned poses in OpenUSD. Foreground assets supply collision geometry. A separate experimental background pipeline handles visual context.</p>
          </li>
        </ol>
      </section>

      <section className="detail-section" aria-labelledby="examples-title">
        <h2 id="examples-title">Prototype examples</h2>
        <p>
          A fastener box reconstructed from a single image demonstrated the lid-and-tray interlock.
          A separate two-asset fixture exercised OpenUSD composition and dimension checks. These
          experiments cover asset behavior and scene assembly and support the longer-term goal of
          building scenes for downstream robot evaluation. Whole-scene physics and robot evaluation remain separate validation steps.
        </p>
      </section>

      <section className="detail-section" aria-labelledby="status-title">
        <h2 id="status-title">Project status</h2>
        <p>
          SceneCreator is a private research prototype. The source may be released once the
          implementation is ready.
        </p>
      </section>
    </main>
  );
}
