import { useEffect, useState } from "react";
import { scrollToElementById } from "../lib/lenis";

export interface LevelSection {
  id: string;
  code: string;
  label: string;
}

interface LevelRailProps {
  levels: LevelSection[];
}

export function LevelRail({ levels }: LevelRailProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActive = () => {
      const viewportMid = window.innerHeight * 0.4;
      let current = 0;

      levels.forEach((level, idx) => {
        const el = document.getElementById(level.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          current = idx;
        }
      });

      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [levels]);

  const scrollToLevel = (id: string) => {
    scrollToElementById(id, 88);
  };

  if (levels.length === 0) return null;

  return (
    <aside
      aria-label="Page floor levels"
      className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-2 bg-core-black/85 px-2.5 py-3 text-core-white backdrop-blur-sm clip-angle-tr border border-core-white/15">
        {levels.map((level, idx) => {
          const isReached = idx <= activeIndex;
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={level.id}
              type="button"
              onClick={() => scrollToLevel(level.id)}
              title={level.label}
              aria-label={`Jump to ${level.code}: ${level.label}`}
              aria-current={isCurrent ? "location" : undefined}
              className="group flex items-center gap-2 py-0.5 text-right focus-visible:outline-core-amber"
            >
              <span
                className={`text-[10px] font-semibold tracking-wider tabular-nums transition-colors duration-200 ${
                  isCurrent
                    ? "text-core-amber"
                    : isReached
                      ? "text-core-white/80"
                      : "text-core-white/40 group-hover:text-core-white/75"
                }`}
              >
                {level.code}
              </span>
              <span
                aria-hidden="true"
                className={`block h-2.5 w-3.5 transition-transform duration-200 clip-angle-slash ${
                  isReached
                    ? "bg-core-amber scale-x-100"
                    : "bg-core-white/20 group-hover:bg-core-white/45"
                } ${isCurrent ? "ring-1 ring-core-amber ring-offset-1 ring-offset-core-black" : ""}`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
