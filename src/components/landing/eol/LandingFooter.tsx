import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import logoImage from "/logo.png";

export function LandingFooter() {
  return (
    <footer className="bg-[#0a0f1e] text-white">
      {/* Divider line */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + copyright */}
          <div className="flex items-center gap-4">
            <img src={logoImage} alt="Italia Clean" className="h-9 w-auto opacity-80" />
            <div className="h-5 w-px bg-white/10 hidden sm:block" />
            <div className="flex flex-col gap-1">
              <span className="text-white/40 text-sm font-light">
                &copy; {new Date().getFullYear()} Italia Clean Professional Cleaning Services
              </span>
              <span className="text-white/40 text-xs font-light">
                Powered by <a href="http://cruxlabs.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Crux Labs</a>
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm">
            <Link
              to="/privacy"
              className="text-white/50 hover:text-white/90 transition-colors duration-200 font-medium"
            >
              Privacy Policy
            </Link>
            <div className="h-3.5 w-px bg-white/10" />
            <Link
              to="/terms"
              className="text-white/50 hover:text-white/90 transition-colors duration-200 font-medium"
            >
              Terms of Service
            </Link>
            <div className="h-3.5 w-px bg-white/10" />
            <span className="text-white/30 font-medium">Licensed & Insured</span>
          </div>

          {/* Phone */}
          <a
            href="tel:03148932631"
            className="flex items-center gap-2.5 text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium"
          >
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Phone className="h-3.5 w-3.5" />
            </div>
            03148932631
          </a>
        </div>
      </div>
    </footer>
  );
}
