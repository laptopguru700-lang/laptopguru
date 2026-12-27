import { BrandStrip } from "@/components/brand-strip";
import { FeedbackSection } from "@/components/feedback-section";
import { HeroSection } from "@/components/hero-section";
import { HomeFaqSection } from "@/components/home-faq-section";
import { HomeOwnerSection } from "@/components/home-owner-section";
import { HomeProcessSection } from "@/components/home-process-section";
import { HomeServicesSection } from "@/components/home-services-section";
import { HomeVideoSection } from "@/components/home-video-section";
import { HomeWorkshopSection } from "@/components/home-workshop-section";
import { ShopDetailsSection } from "@/components/shop-details-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandStrip />
      <HomeVideoSection />
      <HomeServicesSection />
      <HomeOwnerSection />
      <HomeProcessSection />
      <HomeWorkshopSection />
      <ShopDetailsSection />
      <HomeFaqSection />
      <FeedbackSection />
    </>
  );
}
