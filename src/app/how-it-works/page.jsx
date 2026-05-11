import Footer from "@/components/landing/Footer";
import HowItWorks from "@/components/landing/HowItWorks";
import LandingNavbar from "@/components/landing/LandingNavbar";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNavbar />
      <main className="pt-28">
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
