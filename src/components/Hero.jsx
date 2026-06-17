import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaArrowRight, FaCalendarCheck, FaChevronDown, FaGem, FaRegClock, FaStar } from "react-icons/fa";
import { GiLipstick, GiSparkles } from "react-icons/gi";
import { heroImage, trustBadges } from "../data/siteData";
import MagneticLink from "./MagneticLink";

const accentObjects = [
  { className: "left-[8%] top-[18%] h-16 w-10 rotate-[-18deg]", label: "Cosmetic glass vial", icon: GiLipstick },
  { className: "right-[10%] top-[20%] h-14 w-14 rotate-[18deg]", label: "Rose gold ring", icon: FaGem },
  { className: "bottom-[18%] left-[3%] h-14 w-14 rotate-[12deg]", label: "Sparkle glass", icon: GiSparkles },
  { className: "bottom-[11%] right-[4%] h-12 w-20 rotate-[-10deg]", label: "Metallic mirror", icon: FaStar },
];

function FloatingObject({ item, index, progress }) {
  const Icon = item.icon;
  const y = useTransform(progress, [0, 1], [0, index % 2 === 0 ? -112 : 92]);
  const rotate = useTransform(progress, [0, 1], [index % 2 === 0 ? -10 : 10, index % 2 === 0 ? 88 : -72]);
  const scale = useTransform(progress, [0, 0.5, 1], [1, 1.08, 0.9]);

  return (
    <motion.div
      aria-label={item.label}
      className={`absolute hidden place-items-center rounded-lg border border-pearl/16 bg-pearl/[0.075] text-champagne shadow-gold backdrop-blur-xl md:grid ${item.className}`}
      style={{ y, rotate, scale }}
      animate={{ opacity: [0.72, 1, 0.72] }}
      transition={{ duration: 5.8 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
    >
      <Icon aria-hidden="true" className="text-xl" />
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, -4]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 130]);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-[calc(100svh-24px)] overflow-hidden pt-32 sm:pt-36">
      <motion.div
        aria-hidden="true"
        className="absolute left-[48%] top-[13%] hidden h-72 w-72 -translate-x-1/2 rounded-full border border-champagne/16 md:block"
        style={{ rotate: ringRotate }}
      >
        <span className="absolute inset-8 rounded-full border border-rose/12" />
        <span className="absolute left-1/2 top-[-6px] h-3 w-3 rounded-full bg-champagne shadow-[0_0_22px_rgba(241,209,154,0.75)]" />
      </motion.div>

      <div className="section-frame grid items-center gap-12 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24">
        <motion.div className="relative z-10" style={{ y: copyY }}>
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
            Step into demo 4 — a premium beauty experience where expert artistry, calming self-care, and futuristic luxury
            come together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticLink
              href="#booking"
              className="shine-button inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold"
            >
              <FaCalendarCheck aria-hidden="true" />
              Book Your Glow
            </MagneticLink>
            <MagneticLink
              href="#services"
              className="ghost-button inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold"
            >
              Explore Services
              <FaArrowRight aria-hidden="true" />
            </MagneticLink>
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 46, filter: "blur(18px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.92, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[520px] lg:min-h-[650px]"
        >
          <div className="absolute inset-0 rounded-lg bg-[linear-gradient(135deg,rgba(241,209,154,0.18),rgba(216,139,145,0.1),rgba(187,167,255,0.12))] blur-2xl" />
          <motion.div
            animate={{ filter: ["saturate(1)", "saturate(1.08)", "saturate(1)"] }}
            style={{ y: imageY, scale: imageScale, rotate: imageRotate }}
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

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.84 }}
            className="glass-card absolute right-0 top-20 max-w-[210px] rounded-lg p-4 sm:right-4"
          >
            <div className="flex gap-1 text-champagne" aria-label="4.9 star rating">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar key={index} aria-hidden="true" className={index === 4 ? "opacity-70" : ""} />
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold text-pearl">4.9 average rating</p>
            <p className="mt-1 text-xs leading-5 text-pearl/58">Calm, polished appointments for modern beauty moments.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.92 }}
            className="glass-card absolute bottom-14 right-0 hidden max-w-[235px] rounded-lg p-4 sm:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pearl/48">Next available preview</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-champagne/12 text-champagne">
                <FaRegClock aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-pearl">Bridal glow consult</p>
                <p className="text-xs text-pearl/58">Today, 6:30 PM</p>
              </div>
            </div>
          </motion.div>

          {accentObjects.map((item, index) => (
            <FloatingObject key={item.label} item={item} index={index} progress={scrollYProgress} />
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
