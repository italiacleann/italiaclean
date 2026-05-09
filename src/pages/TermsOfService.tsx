import { SEOHead } from "@/components/SEOHead";
import { webPage, organization, breadcrumbList } from "@/lib/schemas";

const EMAIL = "italiacleann@gmail.com";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Terms of Service | Italia Clean Cleaning"
        description="The terms governing use of Italia Clean Cleaning's services and website — pricing, bookings, cancellations, guarantees, and liability."
        canonical="https://www.freshpluscleaning.com.au/terms-of-service"
        schema={[
          webPage({
            name: "Terms of Service — Italia Clean Cleaning",
            url: "/terms-of-service",
            description: "Terms governing the use of Italia Clean Cleaning's services and website.",
            breadcrumbs: [
              { name: "Home", url: "/" },
              { name: "Terms of Service", url: "/terms-of-service" },
            ],
          }),
          organization(),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Terms of Service", url: "/terms-of-service" },
          ]),
        ]}
      />

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-4 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0B2341 0%, #1F7A63 60%, #0B2341 100%)" }}
      >
        <div aria-hidden className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full blur-[140px] opacity-25" style={{ background: "#FFC857" }} />
        <div aria-hidden className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full blur-[140px] opacity-20" style={{ background: "#1F7A63" }} />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "#FFC857" }}>
            Legal
          </p>
          <h1 className="font-extrabold text-white mb-4"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "clamp(2rem, 3.5vw, 2.6rem)",
              lineHeight: 1.2,
            }}
          >
            Terms of Service
          </h1>
          <p
            className="mx-auto"
            style={{
              fontFamily: "'Roboto', sans-serif",
              fontSize: "16px",
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.85)",
              maxWidth: 560,
            }}
          >
            The terms that govern your use of our cleaning services and website.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4" style={{ background: "#F8FAF9" }}>
        <div className="max-w-3xl mx-auto">
          <article
            className="bg-white rounded-3xl p-8 md:p-12"
            style={{
              border: "1px solid rgba(31,122,99,0.08)",
              boxShadow: "0 8px 32px rgba(31,122,99,0.06)",
              fontFamily: "'Roboto', sans-serif",
              fontSize: "16px",
              lineHeight: 1.65,
              color: "#374151",
            }}
          >
            <div
              className="mb-8 px-4 py-3 rounded-xl"
              style={{ background: "#F0FAF6", borderLeft: "4px solid #1F7A63" }}
            >
              <p className="text-sm" style={{ color: "#5a7090" }}>
                <strong style={{ color: "#1F7A63" }}>Last updated:</strong>{" "}
                {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>

            {/* Introduction */}
            <h2 className="font-extrabold mb-3"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25, marginTop: 0 }}
            >
              Introduction
            </h2>
            <p className="mb-4">
              Welcome to <strong>Italia Clean Cleaning</strong>. These Terms of Service ("Terms") govern your use of
              our cleaning services and website. By engaging our services you agree to be bound by these Terms — please
              read them carefully before booking.
            </p>

            {/* Services */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Our Services
            </h2>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Residential cleaning services</li>
              <li>Commercial cleaning services</li>
              <li>Deep cleaning and spring cleaning</li>
              <li>Carpet and upholstery cleaning</li>
              <li>Window, tile &amp; grout, pressure washing, solar panel cleaning</li>
              <li>End-of-lease (bond) cleaning</li>
              <li>Post-construction cleanup</li>
            </ul>
            <p className="mb-4">
              All services are performed by trained, insured professionals using eco-friendly products and modern
              equipment.
            </p>

            {/* Complete Clean Commitment */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Italia Clean Complete-Clean Commitment
            </h2>
            <div
              className="p-5 rounded-xl mb-4"
              style={{ background: "#FFF8E1", borderLeft: "4px solid #FFC857" }}
            >
              <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>Our Promise</h3>
              <p style={{ marginBottom: 0 }}>
                We work to results, not the clock. Our flat-rate cleans are delivered to a complete checklist —
                we don't leave until every item is done to our standard.
              </p>
            </div>
            <h3 className="font-bold mb-2 mt-5" style={{ color: "#1F7A63" }}>1. Results-based service</h3>
            <p className="mb-4">
              Flat-rate services (Residential, End of Lease, Deep Cleaning) are results-based. Time estimates guide our
              teams' day; quality always takes priority.
            </p>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>2. Pre-clean consultation</h3>
            <p className="mb-4">
              Before confirming, we'll discuss the property's size and condition so we can recommend the right service
              level — no surprises on the day.
            </p>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>3. Extended-time allowance</h3>
            <p className="mb-4">
              On the rare occasion our estimate proves short, we'll continue cleaning for up to{" "}
              <strong>1 additional hour at no extra charge</strong> to make sure the job is done right.
            </p>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>4. Transparent overtime policy</h3>
            <p className="mb-4">
              If a job needs more than that extra hour (e.g. previously undisclosed conditions), we{" "}
              <strong>always contact you before continuing</strong>. Additional time is charged at our standard
              hourly rate. You'll never be charged more than your quoted price without explicit consent.
            </p>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>5. No hidden fees</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Your quoted price is what you pay</li>
              <li>Any extras or additional time require your approval first</li>
              <li>All payments are processed securely after service completion</li>
              <li>Pricing is transparent on our website and at booking</li>
            </ul>

            {/* Booking */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Booking &amp; Scheduling
            </h2>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>Booking</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Book online or by email — we'll confirm by email</li>
              <li>A written quote is provided before work begins</li>
              <li>Booking confirmation includes date, time and service details</li>
              <li>We reserve the right to accept or decline service requests</li>
            </ul>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>Rescheduling &amp; Cancellation</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>24-hour notice required for cancellations or rescheduling</li>
              <li>Same-day cancellations may incur a service fee</li>
              <li>Weather-related cancellations are rescheduled at no charge</li>
              <li>We may reschedule due to unforeseen circumstances</li>
            </ul>

            {/* Pricing */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Pricing &amp; Payment
            </h2>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Flat rate:</strong> Fixed price based on property size — results-based, our Complete-Clean Commitment applies.</li>
              <li><strong>Hourly rate:</strong> Time-based with a minimum of 2 hours — best for specific tasks. Recurring bookings receive a discount.</li>
              <li>All prices are quoted upfront and include applicable taxes</li>
              <li>Quotes are valid for 30 days from issue date</li>
              <li>Bundle discounts apply automatically (e.g. inside + outside windows)</li>
              <li>Same-day bookings may attract a small surcharge for priority scheduling</li>
            </ul>

            {/* Customer Responsibilities */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Customer Responsibilities
            </h2>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Provide safe access to all areas requiring cleaning</li>
              <li>Secure or remove valuable and fragile items</li>
              <li>Inform us of any special requirements or concerns</li>
              <li>Ensure pets are secured during service</li>
              <li>Provide accurate contact information and property access</li>
              <li>Report any damage or concerns within 24 hours</li>
            </ul>

            {/* Guarantee */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Service Guarantee
            </h2>
            <div
              className="p-5 rounded-xl mb-4"
              style={{ background: "#F0FAF6", borderLeft: "4px solid #1F7A63" }}
            >
              <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>100% Satisfaction Guarantee</h3>
              <p style={{ marginBottom: 0 }}>
                If you're not completely satisfied, contact us within 24 hours and we'll re-clean the affected areas
                at no additional charge.
              </p>
            </div>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>All staff are trained, vetted and insured</li>
              <li>Eco-friendly products used unless otherwise requested</li>
              <li>Comprehensive public liability insurance</li>
            </ul>

            {/* Liability */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Limitation of Liability
            </h2>
            <p className="mb-2">
              Italia Clean Cleaning's liability is limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>The cost of the cleaning service provided</li>
              <li>Coverage available through our public liability insurance</li>
              <li>Direct damages only (not consequential or indirect)</li>
            </ul>
            <p className="mb-4">
              We are not liable for damage to items that should have been secured by the customer, or pre-existing
              damage to items in poor condition prior to cleaning.
            </p>

            {/* Governing Law */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Governing Law
            </h2>
            <p className="mb-4">
              These Terms are governed by applicable consumer-protection law in the jurisdiction in which the service
              is performed. Any disputes will be resolved in the competent courts of that jurisdiction.
            </p>

            {/* Contact */}
            <div
              className="p-6 rounded-2xl mt-10"
              style={{ background: "linear-gradient(135deg, #F0FAF6, #FFF3D6)" }}
            >
              <h2 className="font-extrabold mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.3rem, 2vw, 1.6rem)", marginTop: 0 }}
              >
                Questions about these Terms?
              </h2>
              <p style={{ marginBottom: 12 }}>
                Get in touch and we'll be happy to help.
              </p>
              <p style={{ marginBottom: 6 }}>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${EMAIL}`} style={{ color: "#1F7A63", fontWeight: 600 }}>
                  {EMAIL}
                </a>
              </p>
              <p style={{ marginBottom: 0 }}>
                <strong>Service areas:</strong> Italy — all major cities
              </p>
            </div>

            {/* Updates */}
            <div
              className="mt-8 p-4 rounded-xl"
              style={{ background: "#F0FAF6", borderLeft: "4px solid #1F7A63" }}
            >
              <h3 className="font-bold mb-1" style={{ color: "#1F7A63" }}>Terms Updates</h3>
              <p className="text-sm" style={{ color: "#5a7090", marginBottom: 0 }}>
                We may modify these Terms from time to time. Updated Terms are posted on this page and take effect
                immediately. Continued use of our services constitutes acceptance.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
