import CTABanner from "@/components/landing/CTABanner";
import Footer from "@/components/landing/Footer";
import LandingNavbar from "@/components/landing/LandingNavbar";
import PricingPlan from "@/components/landing/pricingPlan";
import ProductReliability from "@/components/landing/ProductReliability";
import ProductShowcase from "@/components/landing/ProductShowcase";
import TestimonialsAndFAQ from "@/components/landing/TestimonialsAndFAQ";

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-[#f8f2e8]">
      <LandingNavbar />
      <main>
        <ProductShowcase />
        <ProductReliability />
        <PricingPlan />
        <TestimonialsAndFAQ></TestimonialsAndFAQ>
        <CTABanner></CTABanner>
      </main>
      <Footer />
    </div>
  );
}
