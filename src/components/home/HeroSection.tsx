import { TouchEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, homeContent, siteConfig } from "../../../content";
import { AngledButton } from "../AngledButton";
import { SectionLabel } from "../SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;
const SLIDE_DURATION_MS = 5800;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const { slides } = homeContent.hero;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const goToSlide = useCallback(
    (index: number) => {
      const total = slides.length;
      setActiveIndex(((index % total) + total) % total);
    },
    [slides.length]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  // Auto-advance timer (pauses on hover/focus or reduced motion)
  useEffect(() => {
    if (shouldReduceMotion || isPaused || slides.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, shouldReduceMotion, slides.length]);

  // Warm-cache upcoming slide image for instant visual crossfades
  useEffect(() => {
    if (slides.length <= 1) return;
    const nextSlide = slides[(activeIndex + 1) % slides.length];
    if (nextSlide?.image) {
      const preload = new Image();
      preload.src = nextSlide.image;
    }
  }, [activeIndex, slides]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="level-ground"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="UNITED CORE featured capabilities"
      className="relative flex min-h-[86svh] flex-col justify-end overflow-hidden bg-core-black pt-28 text-core-white sm:min-h-[92svh] sm:pt-36"
    >
      {/* Background Photo Crossfade & Ken Burns Settle with Scroll Parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={activeSlide.id}
              initial={shouldReduceMotion ? { opacity: 0.78 } : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 0.78, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="absolute inset-0 will-change-transform"
            >
              <img
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                loading={activeIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                className="h-full w-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Subtle Architectural Datum Hairlines */}
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-45"
        >
          <motion.line
            x1="48"
            y1="140"
            x2="48"
            y2="820"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.line
            x1="48"
            y1="820"
            x2="1552"
            y2="820"
            stroke="#F4AF1A"
            strokeOpacity="0.4"
            strokeWidth="1"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.0, ease: EASE }}
          />
        </svg>

        {/* High-Contrast Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-core-black via-core-black/65 to-core-black/35" />
      </div>

      {/* Main Hero Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          {/* Left: Slide Eyebrow & Animated Headline */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-5">
              <SectionLabel
                number={`${activeSlide.number} / 0${slides.length}`}
                label={`${activeSlide.label} · ${siteConfig.tagline}`}
                dark
              />

              {/* Prev / Next Controls on Mobile */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous hero slide"
                  className="group relative inline-flex h-10 w-10 items-center justify-center bg-core-black/70 text-core-white clip-angle-tr transition-colors hover:bg-core-amber hover:text-core-black active:scale-95"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-core-white/30 clip-angle-tr-border group-hover:bg-core-amber"
                  />
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero slide"
                  className="group relative inline-flex h-10 w-10 items-center justify-center bg-core-black/70 text-core-white clip-angle-tr transition-colors hover:bg-core-amber hover:text-core-black active:scale-95"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-core-white/30 clip-angle-tr-border group-hover:bg-core-amber"
                  />
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false} mode="wait">
              <motion.h1
                key={activeSlide.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: EASE }}
                className="font-display-expanded text-[clamp(1.6rem,5vw,4.15rem)] font-black uppercase leading-[1.02] tracking-[-0.025em] text-core-white"
              >
                {activeSlide.headlineLines.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      className="block"
                      initial={shouldReduceMotion ? { y: 0 } : { y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.52,
                        delay: shouldReduceMotion ? 0 : index * 0.08,
                        ease: EASE,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Right: Active Slide Summary, Action Buttons & Desktop Arrows */}
          <div className="lg:col-span-4 lg:pb-1">
            <div className="border-t border-core-white/30 pt-5">
              <AnimatePresence initial={false} mode="wait">
                <motion.p
                  key={`${activeSlide.id}-sub`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="min-h-[3.5rem] text-sm leading-relaxed text-core-white/90 sm:text-base"
                >
                  {activeSlide.subheadline}
                </motion.p>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <AngledButton to={activeSlide.ctaHref} variant="amber">
                    {activeSlide.ctaLabel}
                  </AngledButton>
                  <AngledButton
                    href={buildWhatsAppUrl(activeSlide.label)}
                    external
                    variant="outline-light"
                    showArrow={false}
                    icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  >
                    WhatsApp Us
                  </AngledButton>
                </div>

                {/* Desktop Prev / Next Arrows */}
                <div className="hidden items-center gap-2 lg:flex">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous hero slide"
                    className="group relative inline-flex h-11 w-11 items-center justify-center bg-core-black/65 text-core-white backdrop-blur-sm clip-angle-tr transition-colors duration-200 hover:bg-core-amber hover:text-core-black active:scale-95"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-core-white/35 clip-angle-tr-border transition-colors group-hover:bg-core-amber"
                    />
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next hero slide"
                    className="group relative inline-flex h-11 w-11 items-center justify-center bg-core-black/65 text-core-white backdrop-blur-sm clip-angle-tr transition-colors duration-200 hover:bg-core-amber hover:text-core-black active:scale-95"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-core-white/35 clip-angle-tr-border transition-colors group-hover:bg-core-amber"
                    />
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Slide Selector Rail with Animated Progress Indicator */}
      <div className="relative z-10 border-t border-core-white/15 bg-core-black/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-4 divide-x divide-core-white/10 px-4 sm:px-8 lg:px-12">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Show slide ${slide.number}: ${slide.label}`}
                aria-current={isActive ? "true" : undefined}
                className={`group relative flex flex-col items-start px-2.5 py-3.5 text-left transition-colors sm:px-5 sm:py-4 ${
                  isActive
                    ? "bg-core-white/[0.06] text-core-white"
                    : "text-core-white/55 hover:bg-core-white/[0.03] hover:text-core-white/90"
                }`}
              >
                {/* Live progress fill line across top of active slide selector */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-core-white/10"
                />
                {isActive && (
                  <motion.span
                    key={`progress-${activeIndex}-${isPaused ? "paused" : "play"}`}
                    aria-hidden="true"
                    initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={
                      isPaused || shouldReduceMotion ? { scaleX: 1 } : { scaleX: 1 }
                    }
                    transition={
                      isPaused || shouldReduceMotion
                        ? { duration: 0.2 }
                        : { duration: SLIDE_DURATION_MS / 1000, ease: "linear" }
                    }
                    style={{ transformOrigin: "left center" }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-core-amber"
                  />
                )}

                <span
                  className={`text-[11px] font-bold tracking-widest tabular-nums transition-colors ${
                    isActive ? "text-core-amber" : "text-core-white/45 group-hover:text-core-amber"
                  }`}
                >
                  {slide.number}
                </span>
                <span className="mt-1 hidden w-full truncate text-xs font-bold uppercase tracking-wider sm:block">
                  {slide.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
