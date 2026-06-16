import { motion } from "framer-motion";
import { FaArrowRight, FaCalendarCheck, FaChevronDown, FaGem, FaStar } from "react-icons/fa";
import { GiLipstick, GiSparkles } from "react-icons/gi";
import { heroImage, trustBadges } from "../data/siteData";

const accentObjects = [
  { className: "left-[8%] top-[18%] h-16 w-10 rotate-[-18deg]", label: "Cosmetic glass vial", icon: GiLipstick },
  { className: "right-[10%] top-[20%] h-14 w-14 rotate-[18deg]", label: "Rose gold ring", icon: FaGem },
  { className: "bottom-[18%] left-[3%] h-14 w-14 rotate-[12deg]", label: "Sparkle glass", icon: GiSparkles },
  { className: "bottom-[11%] right-[4%] h-12 w-20 rotate-[-10deg]", label: "Metallic mirror", icon: FaStar },
];

function FloatingObject({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      aria-label={item.label}
      className={`absolute hidden place-items-center rounded-lg border border-pearl/16 bg-pearl/[0.075] text-champagne shadow-gold backdrop-blur-xl md:grid ${item.className}`}
      animate={{ y: [0, -16, 0], rotate: [0, index % 2 === 0 ? 6 : -6, 0] }}
      transition={{ duration: 5.8 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
    >
      <Icon aria-hidden="true" className="text-xl" />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-36">
      <div className="section-frame grid items-center gap-12 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="premium-kicker rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]"
          >
            <span className="h-2 w-2 rounded-full bg-champagne shadow-[0_0_18px_rgba(241,209,154,0.8)]" />
            Premium Salon Demo Concept
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 38, filter: "blur(16px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.82, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-5xl font-display text-5xl font-semibold leading-[0.9] text-pearl sm:text-7xl lg:text-8xl"
          >
            Luxury Beauty, <span className="text-gradient animate-gradientMove">Reimagined for the Future</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-lg leading-8 text-pearl/72 sm:text-xl"
          >
            demo 4 blends expert artistry, calming self-care, and futuristic design into a salon experience that feels
            personal, polished, and unforgettable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <motion.a
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              href="#booking"
              className="shine-button inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold"
            >
              <FaCalendarCheck aria-hidden="true" />
              Book Your Glow
            </motion.a>
            <motion.a
              whileHover={{ y: -3, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              href="#services"
              className="ghost-button inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold"
            >
              View Services
              <FaArrowRight aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="rounded-lg border border-pearl/12 bg-pearl/[0.055] px-3 py-3 text-center text-xs font-semibold leading-5 text-pearl/72 backdrop-blur-xl"
              >
                {badge}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 46, filter: "blur(18px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.92, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[520px] lg:min-h-[650px]"
        >
          <div className="absolute inset-0 rounded-lg bg-[linear-gradient(135deg,rgba(241,209,154,0.18),rgba(216,139,145,0.1),rgba(187,167,255,0.12))] blur-2xl" />
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="image-sheen absolute inset-x-6 top-6 overflow-hidden rounded-lg border border-pearl/15 shadow-glow sm:inset-x-12 lg:inset-x-8"
          >
            <img
              src={heroImage}
              alt="Premium salon artist styling a client inside the demo 4 luxury beauty experience"
              className="h-[500px] w-full object-cover sm:h-[590px]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,7,0.04),rgba(9,7,7,0.55))]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.72 }}
            className="glass-card metal-border absolute bottom-2 left-0 max-w-[260px] rounded-lg p-4 sm:left-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">New Client Luxury Welcome Offer</p>
            <p className="mt-2 text-sm leading-6 text-pearl/70">A curated first-visit ritual with consultation-led service guidance.</p>
          </motion.div>

          {accentObjects.map((item, index) => (
            <FloatingObject key={item.label} item={item} index={index} />
          ))}
        </motion.div>
      </div>

      <a
        href="#services"
        className="mx-auto mb-6 hidden w-max items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-pearl/50 transition hover:text-champagne md:flex"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full border border-pearl/14">
          <FaChevronDown aria-hidden="true" className="animate-bounce" />
        </span>
        Scroll
      </a>
      <div className="section-frame">
        <div className="section-divider" />
      </div>
    </section>
  );
}
