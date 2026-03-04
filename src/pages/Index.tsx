import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesStrip from "@/components/FeaturesStrip";
import AboutSection from "@/components/AboutSection";
import ProductRange from "@/components/ProductRange";
import FeaturedProducts from "@/components/FeaturedProducts";
import SpicesGallery from "@/components/SpicesGallery";
import WhyUsSection from "@/components/WhyUsSection";
import GlobalReach from "@/components/GlobalReach";
import Certifications from "@/components/Certifications";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <FeaturesStrip />
    <AboutSection />
    <ProductRange />
    <FeaturedProducts />
    <SpicesGallery />
    <WhyUsSection />
    <GlobalReach />
    <Certifications />
    <CTABanner />
    <Footer />
  </div>
);

export default Index;
