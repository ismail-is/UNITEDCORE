import { Phone } from "lucide-react";
import { homeContent, siteConfig } from "../../../content";
import { AngledButton } from "../AngledButton";
import { BlueprintLine } from "../BlueprintLine";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";

export function AboutSummarySection() {
  const { aboutSummary } = homeContent;

  return (
    <section
      id="level-about"
      className="relative bg-concrete py-20 text-core-black sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <BlueprintLine />
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <SlantedReveal direction="up" className="lg:col-span-5">
            <SectionLabel number="01" label="Who We Are" />
            <h2 className="font-display-expanded mt-4 text-[clamp(1.65rem,3.4vw,3rem)] font-black uppercase leading-[1.03] tracking-tight text-core-black">
              {aboutSummary.heading}
            </h2>
          </SlantedReveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <SlantedReveal delay={0.08}>
              <p className="text-lg font-medium leading-relaxed text-core-black sm:text-xl">
                {aboutSummary.lead}
              </p>
            </SlantedReveal>

            <SlantedReveal delay={0.15}>
              <p className="mt-5 text-base leading-relaxed text-steel">
                {aboutSummary.body}
              </p>
            </SlantedReveal>

            <SlantedReveal delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AngledButton to="/about" variant="dark">
                  Read More
                </AngledButton>
                <AngledButton
                  href={siteConfig.topBar.phoneHref}
                  variant="outline-dark"
                  showArrow={false}
                  icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                >
                  {siteConfig.topBar.phone}
                </AngledButton>
              </div>
            </SlantedReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
