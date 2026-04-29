import { useAuth } from "@clerk/clerk-react";
import { Link, useLocation } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { isSignedIn } = useAuth();
  const location = useLocation();
  const l = location.pathname;

  return (
    <footer
      className={`${((l === "/" && isSignedIn) || l === "/signin" || l === "/signup") && "hidden"
        } relative w-full border-t border-white/8 bg-[#050505] overflow-hidden`}
    >

      {/* Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#6e5548]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#2d241f]/15 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-18 pb-10">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-14 border-b border-white/8">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link to="/" className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-2xl border border-white/10 bg-white/3 flex items-center justify-center backdrop-blur-xl">
                <img src="/logo.svg" alt="Perspective" className="w-6 h-6 object-contain" />
              </div>

              <span className="text-xl font-semibold tracking-tight text-white">
                Perspective
              </span>

            </Link>

            <p className="mt-5 max-w-md text-white/50 leading-8 text-sm md:text-base">
              See both sides. Think better. Perspective helps people break free
              from echo chambers through balanced AI reasoning and structured analysis.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">

              {[
                Twitter,
                Github,
                Linkedin,
                Mail
              ].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/2 flex items-center justify-center text-white/45 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}

            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-medium mb-5">Product</h3>

            <ul className="space-y-3">
              {[
                ["How it works", "/how-it-works"],
                ["Examples", "/examples"],
                ["Pricing", "/pricing"],
                ["FAQ", "/faq"],
              ].map(([name, link]) => (
                <li key={name}>
                  <a
                    href={link}
                    className="text-white/45 hover:text-white text-sm transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-medium mb-5">Company</h3>

            <ul className="space-y-3">
              {[
                ["About", "/about"],
                ["Careers", "/careers"],
                ["Contact", "/contact"],
                ["Sitemap", "/sitemap"],
              ].map(([name, link]) => (
                <li key={name}>
                  <a
                    href={link}
                    className="text-white/45 hover:text-white text-sm transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-medium mb-5">Legal</h3>

            <ul className="space-y-3">
              {[
                ["Privacy Policy", "/privacy-policy"],
                ["Terms of Use", "/terms-of-service"],
                ["Cookie Policy", "/cookie-policy"],
                ["Disclaimer", "/disclaimer"],
              ].map(([name, link]) => (
                <li key={name}>
                  <a
                    href={link}
                    className="text-white/45 hover:text-white text-sm transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* CTA Strip */}
        <div className={`${isSignedIn && "hidden"} py-10 border-b border-white/8 flex flex-col md:flex-row gap-6 md:items-center md:justify-between`}>

          <div>
            <h3 className="text-2xl md:text-3xl font-semibold text-white">
              Ready to think beyond the algorithm?
            </h3>

            <p className="mt-2 text-white/45">
              Join curious minds choosing nuance over noise.
            </p>
          </div>

          <a
            href="/signup"
            className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition-all duration-300"
          >
            Get Started Free
          </a>

        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

          <p className="text-white/35 text-sm">
            © {currentYear} Perspective. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-white/35">
            <a href="/privacy-policy" className="hover:text-white transition">
              Privacy
            </a>
            <a href="/terms-of-service" className="hover:text-white transition">
              Terms
            </a>
            <a href="/cookie-policy" className="hover:text-white transition">
              Cookies
            </a>
            <a href="/contact" className="hover:text-white transition">
              Contact
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;