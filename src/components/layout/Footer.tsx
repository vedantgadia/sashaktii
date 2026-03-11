import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import logoCombined from "@/assets/logo-combined.png";
import LotusWatermark from "@/components/LotusWatermark";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 opacity-[0.05] pointer-events-none transform translate-x-1/4 translate-y-1/3">
        <LotusWatermark className="w-[400px] h-[400px] text-primary-foreground [&_*]:!text-primary-foreground" />
      </div>
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-3">
              <img src={logoCombined} alt="SaShaktii" className="h-12 w-auto brightness-0 invert opacity-90" />
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Emotional healing support for women, men and couples navigating fertility journeys with safety,
              compassion, and strength.
            </p>
            <p className="mt-4 text-xs italic text-primary-foreground/50">Healing the Energy of Creation.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Archana", path: "/about" },
                { label: "Work With Me", path: "/contact" },
                { label: "Our Framework", path: "/framework" },
                { label: "Community", path: "/community" },
                { label: "Success Stories", path: "/testimonials" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Free Resources", path: "/free-resources" },
                { label: "Webinar", path: "/webinar" },
                { label: "Emotional Mapping Call", path: "/emotional-mapping-call" },
                { label: "Blog", path: "/contact" },
                { label: "FAQ", path: "/faq" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Connect</h4>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-4">
              You don't have to walk this journey alone. Reach out — we're here.
            </p>
            <p className="text-sm text-primary-foreground/70">sashaktii9@gmail.com</p>
            <div className="mt-6">
              <Link
                to="/emotional-mapping-call"
                className="inline-flex items-center gap-2 text-sm font-medium bg-primary-foreground/10 hover:bg-primary-foreground/20 px-4 py-2.5 rounded-lg transition-colors"
              >
                <Heart className="h-4 w-4" />
                Book a Free Call
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} SaShaktii — Fertility Journey with Archana Khemka. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { label: "Privacy Policy", path: "/privacy" },
              { label: "Terms", path: "/terms" },
              { label: "Disclaimer", path: "/disclaimer" },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Ethical note */}
        <p className="mt-6 text-[11px] text-primary-foreground/30 text-center max-w-2xl mx-auto leading-relaxed">
          SaShaktii provides emotional healing support and coaching. It does not offer medical advice, diagnosis, or
          treatment, and does not guarantee pregnancy outcomes. Please consult qualified medical professionals for
          fertility treatment decisions.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
