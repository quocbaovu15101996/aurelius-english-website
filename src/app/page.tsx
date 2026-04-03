import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutStackSection } from "@/components/sections/about-stack";
import { BookingSection } from "@/components/sections/booking";
import { AdditionalProgramsSection } from "@/components/sections/additional-programs";
import { FAQSection } from "@/components/sections/faq";
import { FeaturedProgramsSection } from "@/components/sections/featured-programs";
import { HeroSection } from "@/components/sections/hero";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { WhyAureliusSection } from "@/components/sections/why-aurelius";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <div className="page-gutter py-4 sm:py-6 lg:py-8">
          <div className="content-shell">
            <HeroSection />
          </div>
        </div>

        <div className="page-gutter pb-8 sm:pb-10 lg:pb-12">
          <div className="content-shell">
            <div className="section-stack">
              <WhyAureliusSection />
              <FeaturedProgramsSection />
              <AdditionalProgramsSection />
              <AboutStackSection />
              <TestimonialsSection />
              <FAQSection />
              <BookingSection />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
