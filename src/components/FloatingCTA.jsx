import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarCheck, FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

export default function FloatingCTA() {
  const [showTop, setShowTop] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 680);
      setShowMobileBar(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 22 }}
            className="fixed bottom-5 left-4 right-4 z-[95] flex items-center gap-3 md:hidden"
          >
            <a
              href="#booking"
              className="shine-button inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-bold"
            >
              <FaCalendarCheck aria-hidden="true" />
              Book Now
            </a>
            <a
              href="https://wa.me/910000000000"
              aria-label="Chat on WhatsApp"
              className="grid h-14 w-14 place-items-center rounded-full border border-pearl/15 bg-night/75 text-xl text-champagne shadow-gold backdrop-blur-xl"
            >
              <FaWhatsapp aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 22 }}
            className="fixed bottom-7 right-7 z-[95] hidden items-center gap-3 md:flex"
          >
            <a
              href="#booking"
              className="shine-button inline-flex items-center gap-2 rounded-full px-5 py-4 text-sm font-bold transition hover:-translate-y-1"
            >
              <FaCalendarCheck aria-hidden="true" />
              Book Now
            </a>
            <a
              href="https://wa.me/910000000000"
              aria-label="Chat on WhatsApp"
              className="grid h-14 w-14 place-items-center rounded-full border border-pearl/15 bg-night/75 text-2xl text-champagne shadow-gold backdrop-blur-xl transition hover:-translate-y-1 hover:border-champagne/45"
            >
              <FaWhatsapp aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-28 right-7 z-[96] hidden h-12 w-12 place-items-center rounded-full border border-pearl/15 bg-night/75 text-pearl shadow-glow backdrop-blur-xl transition hover:border-champagne/45 hover:text-champagne md:grid"
            aria-label="Back to top"
          >
            <FiArrowUp aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
