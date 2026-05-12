import BrandLogosBar from "@/components/landing/BrandLogosBar";
import AutopilotBanner from "@/components/landing/AutopilotBanner";
import ComparisonTable from "@/components/landing/ComparisonTable";
import CTABanner from "@/components/landing/CTABanner";
import ExploreCategories from "@/components/landing/ExploreCategories";
import DropshippingHub from "@/components/landing/DropshippingHub";
import FAQ from "@/components/landing/FAQ";
import FeatureSuite from "@/components/landing/FeatureSuite";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import InfluencerTestimonials from "@/components/landing/InfluencerTestimonials";
import JourneySection from "@/components/landing/JourneySection";
import LandingNavbar from "@/components/landing/LandingNavbar";
import TestimonialsAndFAQ from "@/components/landing/TestimonialsAndFAQ";
import TrendingMarketplace from "@/components/landing/TrendingMarketplace";
import PricingPlan from "@/components/landing/pricingPlan";
import StartSellingSteps from "@/components/landing/StartSellingSteps";
import TrialReadyBanner from "@/components/landing/TrialReadyBanner";


export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />
      <main>
        <HeroSection />
        <StartSellingSteps />
        <HowItWorks></HowItWorks>
        <AutopilotBanner />
        <ExploreCategories></ExploreCategories>
        <DropshippingHub></DropshippingHub>
        {/* <FeatureSuite></FeatureSuite> */}
        {/* <ComparisonTable></ComparisonTable> */}
        {/* <TrendingMarketplace></TrendingMarketplace>

        <JourneySection></JourneySection> */}
        <PricingPlan />
        {/* <InfluencerTestimonials></InfluencerTestimonials> */}
        {/* <FAQ></FAQ>         */}
        <TrialReadyBanner />
        <TestimonialsAndFAQ></TestimonialsAndFAQ>
        <CTABanner></CTABanner>
        <Footer></Footer>
        {/* Further sections like #how-it-works can be added here */}
      </main>
    </div>
  );
}
