import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "../data/siteData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const renderLink = (link, mobile = false) => {
    const id = link.href.replace("#", "");
    const isActive = active === id;
    return (
      <a
        key={link.href}
        href={link.href}
        onClick={() => setMenuOpen(false)}
        className={`group relative text-sm font-semibold transition ${
          isActive ? "text-champagne" : "text-pearl/68 hover:text-pearl"
        } ${mobile ? "flex w-full items-center justify-between rounded-lg px-4 py-3 text-base" : "rounded-full px-3 py-2"}`}
      >
        <span>{link.label}</span>
        {mobile ? (
          <span
            className={`h-1.5 w-1.5 rounded-full transition ${isActive ? "bg-champagne shadow-[0_0_14px_rgba(241,209,154,0.8)]" : "bg-pearl/18"}`}
          />
        ) : (
          <span
            className={`absolute bottom-1 left-3 right-3 h-px origin-left bg-gradient-to-r from-champagne to-rose transition-transform duration-300 ${
              isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        )}
      </a>
    );
  };

  return (
    <header className="fixed inset-x-0 top-4 z-[100] px-4">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-lg border px-4 py-3 backdrop-blur-2xl transition ${
          scrolled
            ? "border-pearl/15 bg-night/76 shadow-[0_18px_55px_rgba(0,0,0,0.32)]"
            : "border-pearl/10 bg-pearl/[0.055]"
        }`}
      >
        <a href="#home" className="flex items-center gap-3" aria-label="demo 4 home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-champagne via-rose to-lavender text-sm font-black text-night shadow-gold">
            d4
          </span>
          <span className="font-display text-2xl font-semibold tracking-wide text-pearl">demo 4</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">{navLinks.slice(0, -1).map((link) => renderLink(link))}</div>

        <a
          href="#booking"
          className="shine-button hidden rounded-full px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-champagne/60 lg:inline-flex"
        >
          Book Appointment
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-pearl/15 bg-pearl/[0.07] text-pearl transition hover:border-champagne/45 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-x-4 top-[92px] max-h-[calc(100svh-112px)] overflow-y-auto rounded-lg border border-pearl/16 bg-[#0d0a0b]/95 p-4 shadow-glow backdrop-blur-2xl lg:hidden"
          >
            <div className="grid gap-2">{navLinks.map((link) => renderLink(link, true))}</div>
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="shine-button mt-4 flex justify-center rounded-full px-5 py-3 text-sm font-bold"
            >
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
