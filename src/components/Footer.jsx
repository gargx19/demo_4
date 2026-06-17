import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiSend } from "react-icons/fi";
import { footerServices, navLinks, socialLinks } from "../data/siteData";

export default function Footer() {
  const footerRef = useRef(null);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ["start end", "end end"] });
  const objectY = useTransform(scrollYProgress, [0, 1], [90, -26]);
  const objectRotate = useTransform(scrollYProgress, [0, 1], [-30, 32]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
    window.setTimeout(() => setJoined(false), 3200);
  };

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-pearl/10 py-14">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(241,209,154,0.1),transparent_36%),linear-gradient(260deg,rgba(187,167,255,0.08),transparent_46%)]" />
      <motion.div
        aria-hidden="true"
        className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-champagne/60 to-transparent"
        animate={{ opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="scene-object glass-ring absolute right-[8%] top-12 hidden h-28 w-28 md:block"
        style={{ y: objectY, rotate: objectRotate }}
      />
      <motion.div
        aria-hidden="true"
        className="scene-object serum-bottle absolute bottom-8 left-[6%] hidden h-32 w-12 opacity-70 lg:block"
        style={{ y: objectY, rotate: objectRotate }}
      />

      <div className="section-frame relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.1fr]">
        <div>
          <a href="#home" className="inline-flex items-center gap-3" aria-label="demo 4 home">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-champagne via-rose to-lavender text-sm font-black text-night shadow-gold">
              d4
            </span>
            <span className="font-display text-3xl font-semibold text-pearl">demo 4</span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-7 text-pearl/62">
            demo 4 is a futuristic luxury salon demo concept for polished hair, makeup, skincare, spa, nail, and bridal
            experiences.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-pearl/14 bg-pearl/[0.055] text-pearl transition hover:-translate-y-1 hover:border-champagne/45 hover:text-champagne"
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-champagne">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {navLinks.slice(0, -1).map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-pearl/62 transition hover:text-champagne">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="text-sm text-pearl/62 transition hover:text-champagne">
              Contact
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-champagne">Services</h3>
          <div className="mt-5 grid gap-3">
            {footerServices.map((service) => (
              <a key={service} href="#services" className="text-sm text-pearl/62 transition hover:text-champagne">
                {service}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-champagne">Newsletter</h3>
          <p className="mt-5 text-sm leading-7 text-pearl/62">Join the demo 4 list for appointment notes and luxury beauty ideas.</p>
          <form onSubmit={handleSubmit} className="mt-5 flex gap-2">
            <input
              className="luxury-input min-w-0 rounded-full px-4 py-3 text-sm"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              aria-label="Newsletter email"
            />
            <button
              type="submit"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-champagne text-night transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-champagne/45"
              aria-label="Join newsletter"
            >
              <FiSend aria-hidden="true" />
            </button>
          </form>
          {joined && <p className="mt-3 text-sm font-semibold text-champagne">You are on the demo 4 list.</p>}
        </div>
      </div>

      <div className="section-frame relative mt-12 border-t border-pearl/10 pt-6">
        <p className="text-center text-sm text-pearl/44">&copy; 2026 demo 4. Demo website concept. All rights reserved.</p>
      </div>
    </footer>
  );
}
