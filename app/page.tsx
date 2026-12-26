import { AboutSection } from "@/components/about-section";
import { BrandStrip } from "@/components/brand-strip";
import { ChatbotWidget } from "@/components/chatbot-widget";
import { ContactSection } from "@/components/contact-section";
import { FaqSection } from "@/components/faq-section";
import { FeedbackSection } from "@/components/feedback-section";
import { HeroSection } from "@/components/hero-section";
import { MapSection } from "@/components/map-section";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { ProcessSection } from "@/components/process-section";
import { ServicesSection } from "@/components/services-section";
import { ShopGallerySection } from "@/components/shop-gallery-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <BrandStrip />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <ShopGallerySection />
        <FaqSection />
        <FeedbackSection />
        <ContactSection />
        <MapSection />
      </main>
      <SiteFooter />
      <MobileContactBar />
      <ChatbotWidget />
    </>
  );
}
