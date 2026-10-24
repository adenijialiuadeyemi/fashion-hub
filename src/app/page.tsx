import FrontendLayout from "@/components/layouts/FrontendLayout";
import HeroSection from "@/components/home/HeroSection";
import LatestCollections from "@/components/home/LatestCollections";
import BestSellers from "@/components/home/BestSellers";
import ShopWithUs from "@/components/home/ShopWithUs";

export default function HomePage() {
  return (
    <FrontendLayout>
      <HeroSection />
      <LatestCollections />
      <BestSellers />
      <ShopWithUs />
    </FrontendLayout>
  );
}