import FeaturesComponent from "../components/Features";
import HeroComponent from "../components/temp-hero";
import PricingFooterComponent from "../components/PricingFooter";


export default function Home() {
  return (
    <main className="bg-[#0A0A0A]">
      <HeroComponent />
      <FeaturesComponent />
      <PricingFooterComponent />
    </main>
  );
}
