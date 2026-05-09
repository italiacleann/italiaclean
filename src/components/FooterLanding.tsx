import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const FooterLanding = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("promo_subscribers").insert({
        email: email.trim().toLowerCase(),
        promo_code: "NEWSLETTER-" + Math.floor(Math.random() * 10000), // Dummy code or leave empty if source covers it
        source: "footer_newsletter",
      });

      if (error) {
        if (error.code === "23505") {
          toast.success("You are already subscribed to our newsletter!");
        } else {
          toast.error("Something went wrong. Please try again.");
        }
      } else {
        toast.success("Successfully subscribed to our newsletter!");
        setEmail("");
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <footer className="landing-footer relative overflow-hidden">
      {/* Decorative Layers */}
      <img src="/icons/Layer 535 copy.png" alt="" className="absolute top-0 left-0 w-64 opacity-20 pointer-events-none" />
      <img src="/icons/Layer 535 copy 2.png" alt="" className="absolute bottom-20 right-0 w-64 opacity-20 pointer-events-none z-0" />

      <div className="landing-footer-wave relative z-10"></div>
      <div className="landing-footer-inner relative z-10">
        {/* Floating Partners Bar */}
        <div className="partners-bar">
          <img src="/icons/Partner_1.png" alt="Partner 1" className="partner-logo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <img src="/icons/Partner_2.png" alt="Partner 2" className="partner-logo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <img src="/icons/Partner_3.png" alt="Partner 3" className="partner-logo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <img src="/icons/Partner_4.png" alt="Partner 4" className="partner-logo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </div>

        <div className="footer-grid">
          {/* Column 1: Info */}
          <div className="footer-col-info">
            <div className="footer-logo-container flex items-center mb-6">
              <img src="/logo.png" alt="Italia Clean Cleaning" className="footer-logo max-h-[150px]" />
            </div>

            <div className="footer-contact-item" data-hide-contact>
              <div className="fc-icon">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <div className="fc-text">
                <p className="fc-primary">03148932631</p>
                <p className="fc-secondary">7AM-7PM weekdays</p>
              </div>
            </div>

            <div className="footer-contact-item">
              <div className="fc-icon">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <div className="fc-text">
                <p className="fc-primary" style={{ wordBreak: 'break-all' }}>italiacleann@gmail.com</p>
                <p className="fc-secondary">Email anytime</p>
              </div>
            </div>

            <div className="footer-contact-item">
              <div className="fc-icon">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="fc-text">
                <p className="fc-primary">Italy, Italy</p>
                <p className="fc-secondary">All suburbs covered</p>
              </div>
            </div>
          </div>

          {/* Column 2: Our Links */}
          <div className="footer-col-links">
            <h4 className="footer-heading">Our Links</h4>
            <div className="footer-heading-line"></div>
            <ul className="footer-link-list">
              <li><Link to="/" onClick={scrollToTop}>Home</Link></li>
              <li><Link to="/about" onClick={scrollToTop}>About Us</Link></li>
              <li><Link to="/services" onClick={scrollToTop}>Services</Link></li>
              <li><Link to="/blog" onClick={scrollToTop}>Pages</Link></li>
              <li><Link to="/blog" onClick={scrollToTop}>News</Link></li>
              <li><Link to="/contact" onClick={scrollToTop}>Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="footer-col-services">
            <h4 className="footer-heading">Our Services</h4>
            <div className="footer-heading-line"></div>
            <ul className="footer-link-list">
              <li><Link to="/services/residential" onClick={scrollToTop}>Residential Cleaning</Link></li>
              <li><Link to="/services/commercial" onClick={scrollToTop}>Commercial Cleaning</Link></li>
              <li><Link to="/services/deep-cleaning" onClick={scrollToTop}>Event Cleanup</Link></li>
              <li><Link to="/services/window-cleaning" onClick={scrollToTop}>Window Cleaning</Link></li>
              <li><Link to="/services/pressure-washing" onClick={scrollToTop}>Outdoor Furniture</Link></li>
              <li><Link to="/services/carpet" onClick={scrollToTop}>Laundry Service</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-col-newsletter">
            <h4 className="footer-heading">Subscribe To Our Newsletter</h4>
            <div className="footer-heading-line"></div>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your Email.."
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isSubmitting}
              />
              <button type="submit" className="newsletter-btn" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Now"}
              </button>
            </form>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon"><Facebook className="w-4 h-4 text-white fill-current" /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon"><Instagram className="w-4 h-4 text-white" /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon"><Twitter className="w-4 h-4 text-white fill-current" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="fbb-inner items-center justify-between">
          <div className="flex flex-col gap-1">
            <p className="fbb-copyright m-0">Copyright � 2024 Italia Clean Cleaning All rights reserved.</p>
            <p className="fbb-copyright m-0">Powered by <a href="http://cruxlabs.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFC857]">Crux Labs</a></p>
          </div>
          <div className="fbb-links">
            <Link to="/privacy-policy" onClick={scrollToTop}>� Privacy Policy</Link>
            <Link to="/terms-of-service" onClick={scrollToTop}>� Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterLanding;
