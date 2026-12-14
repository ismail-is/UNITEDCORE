import { motion, useReducedMotion } from "motion/react";
import { PageHead } from "../components/PageHead";
import { AngledButton } from "../components/AngledButton";

export function NotFoundPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <PageHead
        title="Page Not Found — UNITED CORE"
        description="The requested UNITED CORE page could not be found."
      />
      <section className="flex min-h-[78svh] items-center bg-core-white pt-28 pb-20 text-core-black">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-2xl bg-concrete p-8 clip-angle-panel sm:p-12"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border"
            />
            <span className="inline-block bg-core-amber px-3 py-1 font-display-expanded text-xs font-black uppercase text-core-black tabular-nums clip-angle-slash">
              ERROR 404
            </span>
            <h1 className="font-display-expanded mt-6 text-[clamp(2rem,4vw,3.4rem)] font-black uppercase leading-[1.0] tracking-tight text-core-black">
              Section Not Found
            </h1>
            <p className="mt-4 text-base leading-relaxed text-steel">
              The page you requested is unavailable or has moved. Return to the main site or explore our eight contracting divisions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AngledButton to="/" variant="amber">
                Return Home
              </AngledButton>
              <AngledButton to="/services" variant="outline-dark">
                Explore Services
              </AngledButton>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
