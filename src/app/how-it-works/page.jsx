import AutopilotBanner from "@/components/landing/AutopilotBanner";
import CTABanner from "@/components/landing/CTABanner";
import DropshippingHub from "@/components/landing/DropshippingHub";
import ExploreCategories from "@/components/landing/ExploreCategories";
import Footer from "@/components/landing/Footer";
import HowItWorks from "@/components/landing/HowItWorks";
import LandingNavbar from "@/components/landing/LandingNavbar";
import PricingPlan from "@/components/landing/pricingPlan";
import StartSellingSteps from "@/components/landing/StartSellingSteps";
import TestimonialsAndFAQ from "@/components/landing/TestimonialsAndFAQ";
import TrialReadyBanner from "@/components/landing/TrialReadyBanner";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#f8f2e8]/96">
      <LandingNavbar />
      <main className="pt-2">
        <HowItWorks />
                <StartSellingSteps />
                        <AutopilotBanner />
        <ExploreCategories></ExploreCategories>
        <DropshippingHub></DropshippingHub>

                        <TrialReadyBanner />
        <TestimonialsAndFAQ></TestimonialsAndFAQ>
        <CTABanner></CTABanner>
      </main>
      <Footer />
    </div>
  );
}
