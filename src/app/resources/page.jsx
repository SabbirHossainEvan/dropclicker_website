import Footer from "@/components/landing/Footer";
import DropshippingHub from "@/components/landing/DropshippingHub";
import LandingNavbar from "@/components/landing/LandingNavbar";
import ExploreCategories from "@/components/landing/ExploreCategories";
import ResourcesTrialCTA from "@/components/landing/ResourcesTrialCTA";
import TrendingMarketplace from "@/components/landing/TrendingMarketplace";
import TestimonialsAndFAQ from "@/components/landing/TestimonialsAndFAQ";
import ResourcesFooterCTA from "@/components/landing/ResourcesFooterCTA";

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-[#f8f2e8]">
      <LandingNavbar />
      <main>
        <DropshippingHub />
        <ExploreCategories />
        <TrendingMarketplace />
        <ResourcesTrialCTA />
        <TestimonialsAndFAQ></TestimonialsAndFAQ>
      </main>
      <ResourcesFooterCTA />
      <Footer />
    </div>
  );
}
