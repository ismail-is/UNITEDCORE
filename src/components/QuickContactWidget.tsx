import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { buildWhatsAppUrl } from "../../content";
import { scrollToPosition } from "../lib/lenis";

function WhatsAppGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function QuickContactWidget() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
      setScrollProgress(progress);
      setAtTop(y <= 60);
      setAtBottom(docHeight > 0 && docHeight - y <= 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleScrollTop = () => {
    scrollToPosition(0, false);
  };

  const handleScrollBottom = () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    scrollToPosition(maxScroll, false);
  };

  return (
    <div
      className="fixed right-3.5 bottom-3.5 z-30 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* Compact Top & Bottom Page Scroll Controls */}
      <div
        role="group"
        aria-label="Page scroll controls"
        className="relative flex items-center overflow-hidden bg-core-black/95 text-core-white shadow-xl backdrop-blur-sm clip-angle-tr"
      >
        {/* Live horizontal scroll progress bar along top edge */}
        <span
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-core-amber transition-transform duration-150"
        />

        {/* Scroll to Top */}
        <button
          type="button"
          onClick={handleScrollTop}
          disabled={atTop}
          aria-label="Scroll to top of page"
          title="Scroll to top"
          className={`group relative inline-flex h-10 w-10 items-center justify-center overflow-hidden transition-colors duration-200 sm:h-11 sm:w-11 ${
            atTop
              ? "cursor-default text-core-white/35"
              : "text-core-white hover:bg-core-amber hover:text-core-black active:scale-95"
          }`}
        >
          <ArrowUp
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-[18px] sm:w-[18px]"
            aria-hidden="true"
          />
        </button>

        {/* Subtle divider */}
        <span aria-hidden="true" className="h-5 w-px bg-core-white/15" />

        {/* Scroll to Bottom */}
        <button
          type="button"
          onClick={handleScrollBottom}
          disabled={atBottom}
          aria-label="Scroll to bottom of page"
          title="Scroll to bottom"
          className={`group relative inline-flex h-10 w-10 items-center justify-center overflow-hidden transition-colors duration-200 sm:h-11 sm:w-11 ${
            atBottom
              ? "cursor-default text-core-white/35"
              : "text-core-white hover:bg-core-amber hover:text-core-black active:scale-95"
          }`}
        >
          <ArrowDown
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 sm:h-[18px] sm:w-[18px]"
            aria-hidden="true"
          />
        </button>

        {/* Closed 1px perimeter border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-core-white/25 clip-angle-tr-border"
        />
      </div>

      {/* Persistent WhatsApp Direct Action */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with UNITED CORE on WhatsApp"
        className="group relative inline-flex h-10 items-center gap-2 overflow-hidden bg-core-amber pl-3.5 pr-5 text-xs font-extrabold uppercase tracking-wider text-core-black shadow-xl clip-angle-btn transition-[transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-2xl active:scale-95 sm:h-11 sm:pl-4 sm:pr-6"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-2 inset-y-0 -translate-x-full skew-x-[-18deg] bg-core-black transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:skew-x-0"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-core-black/80 clip-angle-btn-border transition-colors duration-250 group-hover:bg-core-amber"
        />
        <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-200 group-hover:text-core-white">
          <WhatsAppGlyph className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" />
          <span>WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
