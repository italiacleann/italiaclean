import { SEOHead } from "@/components/SEOHead";
import { webPage, organization, breadcrumbList } from "@/lib/schemas";

const EMAIL = "italiacleann@gmail.com";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Privacy Policy | Italia Clean Cleaning"
        description="How Italia Clean Cleaning collects, uses, and protects your personal information. Your privacy rights, data security and contact details for inquiries."
        canonical="https://www.freshpluscleaning.com.au/privacy-policy"
        schema={[
          webPage({
            name: "Privacy Policy — Italia Clean Cleaning",
            url: "/privacy-policy",
            description: "How Italia Clean Cleaning protects your personal information.",
            breadcrumbs: [
              { name: "Home", url: "/" },
              { name: "Privacy Policy", url: "/privacy-policy" },
            ],
          }),
          organization(),
          breadcrumbList([
            { name: "Home", url: "/" },
            { name: "Privacy Policy", url: "/privacy-policy" },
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
            Privacy Policy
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
            Your privacy matters. Here's how we collect, use, and protect your personal information.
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
              <strong>Italia Clean Cleaning</strong> ("we", "our", or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you
              visit our website or use our cleaning services.
            </p>
            <p className="mb-4">
              We handle personal data in line with applicable data-protection laws, including the EU General Data
              Protection Regulation (GDPR) where it applies.
            </p>

            {/* Information We Collect */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Information We Collect
            </h2>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>Personal information</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Name and contact details (email address, optional phone)</li>
              <li>Home or business address for service delivery</li>
              <li>Payment information for billing purposes</li>
              <li>Service preferences and any special requirements</li>
              <li>Communication records with our team</li>
            </ul>
            <h3 className="font-bold mb-2" style={{ color: "#1F7A63" }}>Automatically collected information</h3>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Website usage analytics</li>
              <li>IP address and basic browser information</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            {/* How We Use */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Provide and deliver our cleaning services</li>
              <li>Process payments and manage billing</li>
              <li>Communicate about appointments and service updates</li>
              <li>Improve our services and customer experience</li>
              <li>Send marketing communications (only with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>

            {/* Sharing */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Information Sharing &amp; Disclosure
            </h2>
            <p className="mb-3">
              We do not sell, trade, or rent your personal information. We may share it only in these circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>With trusted service providers who assist our operations (e.g. hosting, email delivery)</li>
              <li>When required by law or to protect our legal rights</li>
              <li>With your explicit consent</li>
              <li>To protect the safety of our employees and customers</li>
            </ul>

            {/* Security */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Data Security
            </h2>
            <p className="mb-4">
              We use appropriate technical and organisational measures to protect your personal information against
              unauthorised access, alteration, disclosure, or destruction — including encrypted communications,
              secure storage, and regular security reviews.
            </p>

            {/* Rights */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Your Rights
            </h2>
            <p className="mb-3">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your data (subject to legal obligations)</li>
              <li>Opt out of marketing communications at any time</li>
              <li>Lodge a complaint with the relevant data-protection authority</li>
            </ul>

            {/* Cookies */}
            <h2 className="font-extrabold mb-3 mt-10"
              style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.4rem, 2vw, 1.8rem)", lineHeight: 1.25 }}
            >
              Cookies &amp; Tracking
            </h2>
            <p className="mb-4">
              Our website uses cookies to enhance your browsing experience and analyse site usage. You can control
              cookie settings through your browser preferences — disabling them may affect some site functionality.
            </p>

            {/* Contact */}
            <div
              className="p-6 rounded-2xl mt-10"
              style={{ background: "linear-gradient(135deg, #F0FAF6, #FFF3D6)" }}
            >
              <h2 className="font-extrabold mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif", color: "#1F7A63", fontSize: "clamp(1.3rem, 2vw, 1.6rem)", marginTop: 0 }}
              >
                Questions about your privacy?
              </h2>
              <p style={{ marginBottom: 12 }}>
                Get in touch with our team and we'll respond within 30 days.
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
              <h3 className="font-bold mb-1" style={{ color: "#1F7A63" }}>Policy Updates</h3>
              <p className="text-sm" style={{ color: "#5a7090", marginBottom: 0 }}>
                We may update this Privacy Policy from time to time. We'll notify you of material changes by posting
                the updated policy on this page.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
