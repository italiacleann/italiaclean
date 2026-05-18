import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import ReviewsSection from "../components/home/ReviewsSection";
import GetInTouchSection from "../components/home/GetInTouchSection";
import { HomeFAQSection } from "../components/home/FAQSection";
import { HomeAboutSection } from "../components/home/HomeAboutSection";
import { SEOHead } from "../components/SEOHead";
import {
  organization, website, webPage, breadcrumbList, localBusiness,
} from "@/lib/schemas";



const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Cleaning Services in Italy | Book Professional Cleaners"
        description="Professional cleaning services for homes and offices across Italy. Serving Rome, Florence, Venice, Bologna, and Verona. Fully insured, eco-friendly, and trusted by 1500+ clients."
        canonical="https://www.freshpluscleaning.com.au/"
        type="website"
        schema={[
          organization(),
          website(),
          localBusiness(),
          webPage({
            name: "Italia Clean Cleaning — Professional Cleaning Services in Italy",
            url: "/",
            description: "Professional cleaning services for homes and offices across Italy. Trusted by 1,500+ clients, fully insured, eco-friendly.",
            breadcrumbs: [{ name: "Home", url: "/" }],
          }),
          breadcrumbList([{ name: "Home", url: "/" }]),
        ]}
      />
      <HeroSection />
      <HomeAboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <HomeFAQSection />
      <GetInTouchSection />
    </div>
  );
};

export default Index;