import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AccordionForm } from "@/components/booking/AccordionForm";
import { SEOHead } from "@/components/SEOHead";
import { service, faqPage, localBusiness, organization, breadcrumbList } from "@/lib/schemas";
import { supabase } from "@/lib/supabase";
import {
  calculateTotalPrice,
  bedroomOptions,
  extraServices,
  getActiveBundle,
  isSixPlusBedroomQuoteOnly,
  serviceCategories,
  type InstantQuoteFormState,
} from "@/lib/pricing-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Landing sections
import { LandingHeader } from "@/components/landing/eol/LandingHeader";
import { HeroSection } from "@/components/landing/eol/HeroSection";
import { WhatsIncludedSection } from "@/components/landing/eol/WhatsIncludedSection";
import { GuaranteeSection } from "@/components/landing/eol/GuaranteeSection";
import { BenefitsSection } from "@/components/landing/eol/BenefitsSection";
import { TestimonialsSection } from "@/components/landing/eol/TestimonialsSection";
import { FAQSection, eolFAQs } from "@/components/landing/eol/FAQSection";
import { FinalCTASection } from "@/components/landing/eol/FinalCTASection";
import { LandingFooter } from "@/components/landing/eol/LandingFooter";

// Conversion boosters
import { LiveBookingNotification } from "@/components/landing/eol/LiveBookingNotification";
import { WhatsAppButton } from "@/components/landing/eol/WhatsAppButton";
import { MobileStickyBar } from "@/components/landing/eol/MobileStickyBar";

// SEO schemas
const eolUrl = "/ad/end-of-lease-cleaning";
const eolBreadcrumbs = [
  { name: "Home", url: "/" },
  { name: "End of Lease Cleaning", url: eolUrl },
];
const eolSchemas = [
  service({
    name: "End of Lease Cleaning Italy",
    description:
      "Professional end of lease cleaning services in Italy with 7-day bond back guarantee. Fixed upfront pricing, book online in 60 seconds.",
    url: eolUrl,
    serviceType: "CleaningService",
  }),
  faqPage(eolFAQs),
  localBusiness(),
  organization(),
  breadcrumbList(eolBreadcrumbs),
];

const EndOfLeaseCleaningLanding = () => {
  useScrollAnimation();
  const navigate = useNavigate();

  // Fire landing page view event
  useEffect(() => {
    if (typeof gtag !== "undefined") {
      gtag("event", "landing_page_view", {
        event_category: "engagement",
        event_label: "end_of_lease_landing",
        page_path: "/ad/end-of-lease-cleaning",
      });
    }
  }, []);

  const handleSubmit = async (formState: InstantQuoteFormState): Promise<string> => {
    const pricing = calculateTotalPrice(
      formState,
      bedroomOptions,
      extraServices,
      getActiveBundle(formState.furnished, formState.selectedService)
    );
    const selectedService = serviceCategories.find((s) => s.id === formState.selectedService);

    const isCommercial = formState.selectedService === "commercial";
    const isQuoteFlow =
      selectedService?.pricingMode === "quote-only" ||
      isSixPlusBedroomQuoteOnly(formState.selectedService, formState.bedrooms);

    const bookingData = {
      service_type: formState.selectedService,
      service_name: selectedService?.name || "",
      service_size: isCommercial ? formState.numberOfRooms : formState.bedrooms,
      property_type: isCommercial ? formState.commercialPropertyType : formState.propertyType,
      furnished: isCommercial ? null : formState.furnished,
      bathrooms: isCommercial ? null : formState.bathrooms,
      commercial_property_type: isCommercial ? formState.commercialPropertyType : null,
      number_of_rooms: isCommercial ? formState.numberOfRooms : null,
      approximate_area: isCommercial ? formState.approximateArea : null,
      building_type: isCommercial ? formState.buildingType : null,
      selected_extras: formState.selectedExtras,
      bundle_selected: formState.bundleSelected,
      original_price: pricing.subtotal,
      discount_amount: pricing.promoDiscount,
      final_price: pricing.total,
      same_day_booking: formState.sameDayBooking,
      promo_code: formState.promoCode || null,
      promo_discount: pricing.promoDiscount,
      preferred_date: formState.preferredDate?.toISOString().split("T")[0] || null,
      preferred_time: formState.preferredTime,
      first_name: formState.firstName,
      last_name: formState.lastName,
      email: formState.email,
      phone: formState.phone,
      address: formState.address,
      suburb: formState.suburb,
      postcode: formState.postcode,
      comments: formState.comments,
      agreed_to_terms: formState.agreedToTerms,
      terms_agreed_at: formState.agreedToTerms ? new Date().toISOString() : null,
      status: "pending",
    };

    try {
      const { data, error } = await supabase
        .from("instant_bookings")
        .insert(bookingData)
        .select("id")
        .single();

      if (error) {
        console.error("Database error:", error);
        throw error;
      }

      // Mark promo code as used
      if (formState.promoCode && formState.promoValidated) {
        try {
          await supabase
            .from("promo_subscribers")
            .update({
              is_used: true,
              used_at: new Date().toISOString(),
              used_booking_id: data.id,
            })
            .eq("promo_code", formState.promoCode);
        } catch (promoError) {
          console.error("Promo update error:", promoError);
        }
      }

      // Send email notification
      try {
        const extraServiceNames: Record<string, string> = {};
        extraServices.forEach((extra) => {
          extraServiceNames[extra.id] = extra.name;
        });

        await supabase.functions.invoke("email-dispatch", {
          body: {
            type: "instant_booking",
            booking: { id: data.id, ...bookingData },
            extraServiceNames,
            adminEmail: "italiacleann@gmail.com",
          },
        });
      } catch (emailError) {
        console.error("Email notification error:", emailError);
      }

      // Redirect to /booking-confirmed � conversion tracking fires there (single source of truth)
      navigate(
        `/booking-confirmed?name=${encodeURIComponent(formState.firstName)}&price=${pricing.total}&source=end-of-lease`
      );

      return data.id;
    } catch (error) {
      console.error("Submission error:", error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="End of Lease Cleaning Italy | Instant Quote & Bond Back Guarantee"
        description="Get an instant quote for end of lease cleaning in Italy. Fixed prices, 7-day bond back guarantee. Book online in 60 seconds � no payment required today."
        canonical="https://www.freshpluscleaning.com.au/ad/end-of-lease-cleaning"
        schema={eolSchemas}
        noindex={true}
      />

      {/* Isolated layout — no Navigation, custom header */}
      <LandingHeader />
      <HeroSection />

      {/* -- Instant Quote Calculator -- */}
      <section
        id="instant-quote"
        className="relative py-20 sm:py-28 scroll-mt-16 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #FFF3D6 0%, #F0FDF4 30%, #F8FAF9 60%, #FAFAFA 100%)",
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC857]/30 to-transparent" />
        <div className="absolute top-20 right-0 w-80 h-80 bg-[#FFC857]/30/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-teal-100/20 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-14 landing-animate">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#1F7A63]/60 mb-4">
              Instant Calculator
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0f172a] mb-4">
              See Your Exact Price � Takes 60 Seconds
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Select your property details below and see your fixed price in
              real time. No callbacks, no waiting, no surprises.
            </p>
          </div>

          <AccordionForm onSubmit={handleSubmit} initialService="end-of-lease" hideServiceSelection showPromoPopup={false} quoteRevealMode />
        </div>
      </section>

      <WhatsIncludedSection />
      <GuaranteeSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
      <LandingFooter />

      {/* Conversion Boosters */}
      <LiveBookingNotification serviceLabel="end of lease cleaning" />
      <WhatsAppButton />
      <MobileStickyBar />
    </div>
  );
};

export default EndOfLeaseCleaningLanding;
