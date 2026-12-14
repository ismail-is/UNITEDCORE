import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { aboutContent, buildWhatsAppUrl, homeContent, serviceCategories } from "../../../content";
import { AngledButton } from "../AngledButton";
import { ArchitecturalImage } from "../ArchitecturalImage";
import { BlueprintLine } from "../BlueprintLine";
import { DivisionIcon } from "../DivisionIcon";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";

type ServiceGroupFilter = "all" | "construction" | "finishing" | "mep" | "support";

const FILTER_TABS: { id: ServiceGroupFilter; label: string; slugs: string[] }[] = [
  { id: "all", label: "All 8 Divisions", slugs: serviceCategories.map((s) => s.slug) },
  {
    id: "construction",
    label: "Civil & Maintenance",
    slugs: ["civil-construction", "maintenance-rehabilitation"],
  },
  {
    id: "finishing",
    label: "Finishing & Joinery",
    slugs: ["architectural-finishing", "doors-cabinets-joinery"],
  },
  {
    id: "mep",
    label: "Installations & Utilities",
    slugs: ["specialized-installations", "utility-integration"],
  },
  {
    id: "support",
    label: "Materials & Manpower",
    slugs: ["building-materials", "manpower-equipment"],
  },
];

export function ServicesShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ServiceGroupFilter>("all");

  const visibleServices = useMemo(() => {
    const tab = FILTER_TABS.find((t) => t.id === activeFilter) ?? FILTER_TABS[0];
    return serviceCategories.filter((cat) => tab.slugs.includes(cat.slug));
  }, [activeFilter]);

  return (
    <>
      {/* 6. Services Grid: 4 per row on desktop, smooth animated filter tabs, image zoom + angled amber slide-up on hover */}
      <section
        id="level-services"
        className="bg-core-white py-20 text-core-black sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <SlantedReveal className="lg:col-span-6">
              <SectionLabel number="02" label="Eight Core Disciplines" />
              <h2 className="font-display-expanded mt-4 text-[clamp(1.65rem,3.6vw,3.2rem)] font-black uppercase leading-[1.04] tracking-tight text-core-black">
                {homeContent.servicesOverview.heading}
              </h2>
            </SlantedReveal>

            <SlantedReveal delay={0.08} className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-steel sm:text-base lg:text-right">
                {homeContent.servicesOverview.subheading}
              </p>
            </SlantedReveal>
          </div>

          {/* Category Filter Buttons: single swipeable rail on mobile, clean wrap on tablet/desktop */}
          <div
            role="group"
            aria-label="Filter service divisions"
            className="no-scrollbar mt-8 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:mt-10 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={isSelected}
                  className={`relative min-h-[42px] overflow-hidden pl-4 pr-6 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap clip-angle-tr transition-colors duration-200 active:scale-[0.98] ${
                    isSelected
                      ? "text-core-black"
                      : "bg-concrete/60 text-steel hover:text-core-black"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-filter-active"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-core-amber"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-20 clip-angle-tr-border transition-colors duration-200 ${
                      isSelected ? "bg-core-black" : "bg-core-black/20 hover:bg-core-black"
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <BlueprintLine className="mt-8" />

          {/* 4-Column Service Image Cards */}
          <motion.div
            layout={!shouldReduceMotion}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service, idx) => (
                <motion.article
                  key={service.slug}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col justify-between overflow-hidden border border-core-black/15 bg-core-white transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-core-black hover:shadow-xl"
                >
                  <div>
                    {/* Media frame with smooth expo-out zoom + angled amber slide-up on hover */}
                    <Link to={`/services/${service.slug}`} className="relative block overflow-hidden">
                      <ArchitecturalImage
                        src={service.image}
                        alt={service.imageAlt}
                        aspectClass="aspect-[4/3]"
                        clipClass=""
                        className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-core-amber px-5 py-3.5 text-core-black transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                        style={{
                          clipPath: "polygon(0 12px, 100% 0, 100% 100%, 0 100%)",
                        }}
                      >
                        <span className="block pt-1 text-[11px] font-extrabold uppercase tracking-wider text-core-black">
                          {service.items.length} Specialized Scopes
                        </span>
                      </div>
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 border-b border-core-black/10 pb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center bg-concrete text-core-black clip-angle-tr transition-colors duration-250 group-hover:bg-core-amber">
                            <DivisionIcon slug={service.slug} className="h-4 w-4" />
                          </span>
                          <span className="font-display-expanded text-sm font-black text-core-black tabular-nums">
                            {service.number}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-steel tabular-nums">
                          {service.items.length} Scopes
                        </span>
                      </div>

                      <h3 className="font-display-expanded mt-4 text-lg font-extrabold uppercase leading-snug tracking-tight text-core-black">
                        <Link to={`/services/${service.slug}`} className="hover:underline">
                          {service.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-xs font-semibold text-steel">
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-steel">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Clean Dual Action Footer with Smooth Sweep Button */}
                  <div className="flex items-center justify-between gap-2 border-t border-core-black/10 bg-concrete/40 px-5 py-3.5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-core-black transition-colors hover:text-steel"
                    >
                      <span>Read More</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>

                    <div className="flex items-center gap-1.5">
                      <Link
                        to={`/contact?service=${service.slug}`}
                        className="group/btn relative inline-flex min-h-[38px] items-center justify-center overflow-hidden bg-core-amber pl-3.5 pr-6 py-1.5 text-xs font-extrabold uppercase tracking-wider text-core-black whitespace-nowrap clip-angle-btn transition-transform duration-200 active:scale-95"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-x-2 inset-y-0 -translate-x-full skew-x-[-18deg] bg-core-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-hover/btn:skew-x-0"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 bg-core-amber clip-angle-btn-border transition-colors duration-250 group-hover/btn:bg-core-black"
                        />
                        <span className="relative z-10 transition-colors duration-200 group-hover/btn:text-core-white">
                          Get Quote
                        </span>
                      </Link>
                      <a
                        href={buildWhatsAppUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp about ${service.title}`}
                        title={`WhatsApp about ${service.title}`}
                        className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center border border-core-black/20 bg-core-white text-core-black transition-all duration-200 hover:border-core-black hover:bg-core-amber active:scale-95"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <SlantedReveal delay={0.08}>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-steel">
                Need multiple trades coordinated under one contracting team?
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <AngledButton to="/services" variant="dark">
                  View All 8 Services
                </AngledButton>
                <AngledButton to="/contact" variant="amber">
                  Get a Quote
                </AngledButton>
              </div>
            </div>
          </SlantedReveal>
        </div>
      </section>

      {/* 7. Mission Statement Band with Read More */}
      <section className="relative overflow-hidden bg-core-black py-20 text-core-white sm:py-24">
        <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
          <SlantedReveal className="lg:col-span-8">
            <SectionLabel number="03" label={aboutContent.mission.label} dark />
            <h2 className="font-display-expanded mt-4 text-[clamp(1.65rem,3.2vw,2.75rem)] font-black uppercase leading-[1.08] tracking-tight text-core-white">
              {aboutContent.mission.statement}
            </h2>
          </SlantedReveal>
          <SlantedReveal delay={0.1} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <AngledButton to="/about" variant="amber">
              Read More
            </AngledButton>
            <AngledButton to="/contact" variant="outline-light">
              Get a Quote
            </AngledButton>
          </SlantedReveal>
        </div>
      </section>
    </>
  );
}
