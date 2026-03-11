import { Link } from "react-router-dom";
import { Heart, Instagram, Youtube, Linkedin } from "lucide-react";
import logoFull from "@/assets/logo-full.png";
import LotusWatermark from "@/components/LotusWatermark";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/fertilityjourney.archanakhemka", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@fertilityjourney.archanakhemka", label: "YouTube" },
  { icon: XIcon, href: "https://x.com/archanakhemka99", label: "X" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/archana-khemka-b82b5a137", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 opacity-[0.05] pointer-events-none transform translate-x-1/4 translate-y-1/3">
        <LotusWatermark className="w-[400px] h-[400px] text-primary-foreground [&_*]:!text-primary-foreground" />
      </div>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-3">
              <img src={logoFull} alt="SaShaktii" className="h-14 w-auto brightness-0 invert opacity-90" />
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Emotional healing support for women, men and couples navigating fertility journeys with safety,
              compassion, and strength.
            </p>
            <p className="mt-3 text-xs italic text-primary-foreground/50">Healing the Energy of Creation.</p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Archana", path: "/about" },
                { label: "Free Resources", path: "/free-resources" },
                { label: "Testimonials", path: "/testimonials" },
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
            <div className="mt-5">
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
        <div className="mt-10 pt-6 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-3">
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
        <p className="mt-4 text-[11px] text-primary-foreground/30 text-center max-w-2xl mx-auto leading-relaxed">
          SaShaktii provides emotional healing support and coaching. It does not offer medical advice, diagnosis, or
          treatment, and does not guarantee pregnancy outcomes. Please consult qualified medical professionals for
          fertility treatment decisions.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
