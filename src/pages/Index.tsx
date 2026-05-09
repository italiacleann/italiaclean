import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";
import ReviewsSection from "../components/home/ReviewsSection";
import GetInTouchSection from "../components/home/GetInTouchSection";
import { HomeFAQSection } from "../components/home/FAQSection";
import { HomeAboutSection } from "../components/home/HomeAboutSection";
import { SEOHead } from "../components/SEOHead";
import { Trophy, Users, ThumbsUp, Clock } from "lucide-react";
import {
  organization, website, webPage, breadcrumbList, localBusiness,
} from "@/lib/schemas";

const StatsSection = () => {
  const stats = [
    { icon: Trophy, number: "12+", label: "Years Experience" },
    { icon: Users, number: "1500+", label: "Happy Clients" },
    { icon: ThumbsUp, number: "100%", label: "Satisfaction" },
    { icon: Clock, number: "24/7", label: "Availability" },
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, number, label }, index) => (
            <div
              key={index}
              className="p-[2px] rounded-[20px] bg-gradient-to-br from-[#1F7A63] via-[#FFC857] to-[#1F7A63] shadow-xl transition-transform duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-full h-full rounded-[18px] bg-white p-8 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full mb-5 flex items-center justify-center bg-[#F5F7F6] border border-[rgba(31,122,99,0.08)] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={28} className="text-[#1F7A63]" />
                </div>
                <div className="text-[1.65rem] font-extrabold leading-none mb-1" style={{ color: "#1F7A63" }}>
                  {number}
                </div>
                <div className="text-[0.72rem] font-bold uppercase tracking-wider text-[#5a7090] mt-1">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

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
      <StatsSection />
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