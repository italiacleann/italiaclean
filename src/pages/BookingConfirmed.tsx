import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle, Phone, ArrowLeft } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { LandingHeader } from "@/components/landing/eol/LandingHeader";
import { LandingFooter } from "@/components/landing/eol/LandingFooter";

const BookingConfirmed = () => {
  const [searchParams] = useSearchParams();

  const name = searchParams.get("name") || "there";
  const price = searchParams.get("price") || "";
  const source = searchParams.get("source") || "end-of-lease";

  // Fire Google Ads conversion ONCE on page load � this is the ONLY place this fires
  useEffect(() => {
    if (typeof gtag !== "undefined") {
      // Google Ads conversion
      gtag("event", "conversion", {
        send_to: "AW-17525851975/avIKCMDsq5MbEMeO_aRB",
        value: price ? parseFloat(price) : undefined,
        currency: "AUD",
      });

      // GA4 custom event
      gtag("event", "booking_confirmed", {
        event_category: "conversion",
        event_label: source,
        value: price ? parseFloat(price) : undefined,
      });
    }
  }, [price, source]);

  const displayName = name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SEOHead
        title="Booking Confirmed - Italia Clean Cleaning Italy"
        description="Your booking request has been received. We'll call you within 2 hours (6am�9pm, 7 days) to confirm."
        noindex={true}
      />

      <LandingHeader />

      <main className="flex-grow flex items-center justify-center bg-gradient-to-b from-[#F0FAF6]/50 to-white px-4 py-24 sm:py-32">
        <div className="max-w-lg w-full text-center">
          {/* Success Icon */}
          <div className="mx-auto flex items-center justify-center w-20 h-20 bg-[#F0EBD8] rounded-full mb-8">
            <CheckCircle className="w-10 h-10 text-[#1F7A63]" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Booking Request Received!
          </h1>

          <p className="text-lg text-gray-600 mb-3 leading-relaxed">
            Thanks {displayName} � we've got your details.
          </p>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            We'll call you within <strong className="text-gray-900">2 hours</strong> (6am�9pm, 7 days) to confirm your booking.
          </p>

          {/* Price locked */}
          {price && (
            <div className="inline-flex items-center gap-2 bg-[#F0FAF6] border border-[#FFC857]/30 rounded-full px-6 py-3 mb-8">
              <CheckCircle className="w-5 h-5 text-[#1F7A63] flex-shrink-0" />
              <span className="text-[#166B54] font-semibold">
                Your price of ${price} is locked in
              </span>
            </div>
          )}

          {/* What happens next */}
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 text-left mb-8 border border-gray-100">
            <h2 className="font-bold text-gray-900 text-lg mb-5">What Happens Next</h2>
            <div className="space-y-4">
              {[
                {
                  step: "1",
                  title: "Confirmation call",
                  desc: "We'll call within 2 hours (6am�9pm, 7 days) to verify your property details and lock in your preferred date.",
                },
                {
                  step: "2",
                  title: "Our team arrives",
                  desc: "Fully equipped professionals arrive on time and get to work.",
                },
                {
                  step: "3",
                  title: "Bond secured",
                  desc: "We clean to real estate inspection standards. Your bond is protected.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1F7A63] text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* No payment notice */}
          <p className="text-sm text-gray-400 mb-8">
            No payment has been taken. You pay after the clean is complete.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:03148932631"
              className="inline-flex items-center gap-2 bg-[#1F7A63] hover:bg-[#166B54] text-white font-bold px-8 py-3.5 rounded-xl transition-colors duration-200 shadow-lg shadow-[#1F7A63]/20"
            >
              <Phone className="w-4 h-4" />
              Call 03148932631
            </a>
            <a
              href="/ad/end-of-lease-cleaning"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 font-medium text-sm transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to page
            </a>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
};

export default BookingConfirmed;
