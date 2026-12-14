import { homeContent } from "../../content";
import { PageHead } from "../components/PageHead";
import { HeroSection } from "../components/home/HeroSection";
import { FeaturedServicePanelsAndHighlights } from "../components/home/FeaturedPanelsAndHighlights";
import { AboutSummarySection } from "../components/home/AboutSummarySection";
import {
  ClientMarqueeSection,
  FeaturePhotoAndStatsSection,
  HomeFaqSection,
  HomeProjectsSection,
  PhotoGallerySection,
  TeamSection,
} from "../components/home/OwnerDataSections";
import { ServicesShowcaseSection } from "../components/home/ServicesShowcaseSection";
import { ValuesAndWhySection } from "../components/home/ValuesAndWhySection";

export function HomePage() {
  return (
    <>
      <PageHead title={homeContent.seo.title} description={homeContent.seo.description} />
      {/* 1. Hero */}
      <HeroSection />
      {/* 2 & 3. Three Featured Service Panels + Highlights Strip */}
      <FeaturedServicePanelsAndHighlights />
      {/* 4. Who We Are */}
      <AboutSummarySection />
      {/* 5. Large Photo with Caption + Statistics Row (hidden if stats empty) */}
      <FeaturePhotoAndStatsSection />
      {/* 6 & 7. Services 4-column Grid with Filter + Mission Statement Band */}
      <ServicesShowcaseSection />
      {/* 8. Completed & Ongoing Projects (hidden when empty) */}
      <HomeProjectsSection />
      {/* 9. Team Cards (hidden when empty) */}
      <TeamSection />
      {/* 10. Client Logos Marquee (hidden when empty) */}
      <ClientMarqueeSection />
      {/* 11. Photo Gallery with Lightbox (hidden when empty) */}
      <PhotoGallerySection />
      {/* 12. FAQ Accordion */}
      <HomeFaqSection />
      {/* 13. Get in Touch (Contact Details + Enquiry Form) */}
      <ValuesAndWhySection />
    </>
  );
}
