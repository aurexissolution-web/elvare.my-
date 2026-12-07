export function DoorIntro({ comingSoon }: { comingSoon: string }) {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-world">
        <div className="absolute inset-x-0 top-0 flex justify-between px-5 pt-6 font-mono text-[11px] uppercase tracking-[0.32em] text-stone md:px-12 md:pt-8">
          <span>Aurexis Solution</span>
          <span>{comingSoon}</span>
        </div>

        <div className="intro-floor" />

        <div className="door-stage">
          <div className="door-light">
            <div className="door-spill" />
            <div className="door-sliver" />
          </div>

          <div className="door-arch">
            <div className="door-opening">
              <div className="door-interior forest-glow">
                <div className="door-glow" />
              </div>
              <div className="door-seam" />
              <div className="door-panel" data-side="left">
                <span className="door-pull" />
              </div>
              <div className="door-panel" data-side="right">
                <span className="door-pull" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
