import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, serviceCategories } from "../../../content";
import { AngledButton } from "../AngledButton";
import { ArchitecturalImage } from "../ArchitecturalImage";
import { DivisionIcon } from "../DivisionIcon";
import { SlantedReveal } from "../SlantedReveal";

const featuredSlugs = [
  "civil-construction",
  "architectural-finishing",
  "utility-integration",
] as const;

export function FeaturedServicePanelsAndHighlights() {
  const featured = featuredSlugs
    .map((slug) => serviceCategories.find((s) => s.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      {/* 2. Three Featured Service Panels (Civil, Architectural, Utility Integration) */}
      <section className="bg-core-black pb-16 text-core-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featured.map((service, idx) => (
              <SlantedReveal key={service.slug} delay={idx * 0.06}>
                <article className="group relative flex h-full flex-col justify-between bg-core-white/[0.03] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 clip-angle-panel">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-core-white/15 clip-angle-panel-border transition-colors duration-300 group-hover:bg-core-amber/60"
                  />
                  <div>
                    <div className="overflow-hidden">
                      <ArchitecturalImage
                        src={service.image}
                        alt={service.imageAlt}
                        aspectClass="aspect-[16/10]"
                        clipClass=""
                        className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center border border-core-white/15 bg-core-white/5 text-core-amber clip-angle-tr transition-colors duration-250 group-hover:border-core-amber group-hover:bg-core-amber group-hover:text-core-black">
                            <DivisionIcon slug={service.slug} className="h-5 w-5" />
                          </span>
                          <span className="font-display-expanded text-sm font-black text-core-amber tabular-nums">
                            {service.number}
                          </span>
                        </div>
                        <span className="h-px flex-1 bg-core-white/15" aria-hidden="true" />
                      </div>
                      <h2 className="font-display-expanded mt-4 text-xl font-extrabold uppercase tracking-tight text-core-white">
                        {service.title}
                      </h2>
                      <p className="mt-1.5 text-xs font-semibold text-core-amber">
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-core-white/75">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-core-white/15 px-6 py-4 sm:px-7">
                    <AngledButton
                      to={`/services/${service.slug}`}
                      variant="outline-light"
                      className="flex-1 !pl-5 !pr-7 !py-2.5 text-xs"
                    >
                      Read More
                    </AngledButton>

                    <AngledButton
                      href={buildWhatsAppUrl(service.title)}
                      external
                      variant="amber"
                      showArrow={false}
                      icon={<MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                      className="!pl-4 !pr-6 !py-2.5 text-xs"
                    >
                      WhatsApp
                    </AngledButton>
                  </div>
                </article>
              </SlantedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Highlights Strip with Links to Projects and Services */}
      <section className="border-y border-core-black/15 bg-core-amber text-core-black">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-core-black/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="px-6 py-6 sm:px-8">
            <span className="text-[11px] font-bold uppercase tracking-widest text-core-black/75">
              01 · Disciplines
            </span>
            <p className="font-display-expanded mt-1 text-base font-black uppercase">
              8 Integrated Contracting Divisions
            </p>
          </div>
          <div className="px-6 py-6 sm:px-8">
            <span className="text-[11px] font-bold uppercase tracking-widest text-core-black/75">
              02 · Sectors
            </span>
            <p className="font-display-expanded mt-1 text-base font-black uppercase">
              Residential · Commercial · Industrial
            </p>
          </div>
          <Link
            to="/services"
            className="group relative flex items-center justify-between overflow-hidden px-6 py-6 transition-colors duration-250 hover:bg-core-black hover:text-core-white sm:px-8"
          >
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-widest opacity-75">
                Capabilities
              </span>
              <span className="font-display-expanded mt-1 block text-base font-black uppercase">
                Explore All Services
              </span>
            </div>
            <ArrowRight
              className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/projects"
            className="group relative flex items-center justify-between overflow-hidden px-6 py-6 transition-colors duration-250 hover:bg-core-black hover:text-core-white sm:px-8"
          >
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-widest opacity-75">
                Portfolio
              </span>
              <span className="font-display-expanded mt-1 block text-base font-black uppercase">
                View Projects
              </span>
            </div>
            <ArrowRight
              className="h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
