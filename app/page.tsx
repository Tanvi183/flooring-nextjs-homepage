import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryBar from "@/components/CategoryBar";
import WhyChooseUs from "@/components/WhyChooseUs";
import Collections from "@/components/Collections";
import DiscountSection from "@/components/DiscountSection";
import EditorialBand from "@/components/EditorialBand";
import ProductSection from "@/components/ProductSection";
import RealHomesSection from "@/components/RealHomesSection";
import CompareSection from "@/components/CompareSection";
import CalculatorSection from "@/components/CalculatorSection";
import SampleSection from "@/components/SampleSection";
import TradeSection from "@/components/TradeSection";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <CategoryBar />
      <WhyChooseUs />
      <Collections />
      <DiscountSection />
      <EditorialBand />
      <ProductSection />
      <RealHomesSection />
      <CompareSection />
      <CalculatorSection />
      <SampleSection />
      <TradeSection />
      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
