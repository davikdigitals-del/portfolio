import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CTASection from "@/components/CTASection";
import Technologies from "@/components/Technologies";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import RecentWork from "@/components/RecentWork";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Process />
      <RecentWork />
      <Technologies />
      <CTASection
        title="Ready to Grow Your Business Online?"
        description="From a high-performing website to targeted Google Ads, let's bring the right customers to your business."
        buttonText="Start Your Project"
        buttonLink="/contact"
      />
    </>
  );
}
