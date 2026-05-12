import Footer from '@/components/landing/Footer';
import LandingNavbar from '@/components/landing/LandingNavbar';
import PricingPlan from '@/components/landing/pricingPlan';
import ResourcesFooterCTA from '@/components/landing/ResourcesFooterCTA';
import TestimonialsAndFAQ from '@/components/landing/TestimonialsAndFAQ';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#f8f2e8]">
      <LandingNavbar />
      <main>
        <PricingPlan />
                <TestimonialsAndFAQ></TestimonialsAndFAQ>
      </main>
      <Footer />
    </div>
  );
}
