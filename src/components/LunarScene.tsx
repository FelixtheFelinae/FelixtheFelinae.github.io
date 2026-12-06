import { useEffect, useRef } from "react";

export function LunarScene() {
  const artwork = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = artwork.current;
    if (!art) return;

    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    function followPointer(event: PointerEvent) {
      if (!art || !motion.matches || event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = art.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        art.style.setProperty("--scene-x", `${x * 24}px`);
        art.style.setProperty("--scene-y", `${y * 16}px`);
      });
    }

    function resetScene() {
      cancelAnimationFrame(frame);
      art?.style.removeProperty("--scene-x");
      art?.style.removeProperty("--scene-y");
    }

    art.addEventListener("pointermove", followPointer);
    art.addEventListener("pointerleave", resetScene);
    art.addEventListener("pointercancel", resetScene);
    motion.addEventListener("change", resetScene);

    return () => {
      art.removeEventListener("pointermove", followPointer);
      art.removeEventListener("pointerleave", resetScene);
      art.removeEventListener("pointercancel", resetScene);
      motion.removeEventListener("change", resetScene);
      resetScene();
    };
  }, []);

  return (
    <div className="hero-art" ref={artwork}>
      <div className="lunar-scene" aria-hidden="true" />
      <img className="portrait portrait-day" src="/portrait-day.jpg" alt="FelixtheFelinae cybernetic cat portrait" width="400" height="400" />
      <img className="portrait portrait-night" src="/portrait-night.jpg" alt="FelixtheFelinae cybernetic cat portrait" width="400" height="400" />
    </div>
  );
}
