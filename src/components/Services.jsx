import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiClock, FiX } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../data/siteData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

function ServiceCard({ service, index, onSelect }) {
  const Icon = service.icon;

  const handleMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height - 0.5) * -8).toFixed(2);
    const rotateY = ((x / rect.width - 0.5) * 8).toFixed(2);
    card.style.setProperty("--rx", `${rotateX}deg`);
    card.style.setProperty("--ry", `${rotateY}deg`);
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <ScrollReveal
      as="article"
      index={index}
      distance={62}
      rotate={5}
      className="h-full"
    >
      <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card metal-border group flex h-full transform-gpu flex-col overflow-hidden rounded-lg transition duration-300 hover:-translate-y-2"
      style={{ transform: "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
    >
      <div className="image-sheen relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={`${service.title} service at demo 4`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(9,7,7,0.76))]" />
        <div className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full border border-pearl/18 bg-night/55 text-xl text-champagne backdrop-blur-xl">
          <Icon aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold text-pearl">{service.title}</h3>
          <span className="rounded-full border border-champagne/22 bg-champagne/10 px-3 py-1 text-xs font-bold text-champagne">
            {service.price}
          </span>
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-pearl/48">
          <FiClock aria-hidden="true" />
          {service.duration}
        </p>
        <p className="mt-4 flex-1 text-sm leading-7 text-pearl/66">{service.description}</p>
        <button
          type="button"
          onClick={() => onSelect(service)}
          className="mt-6 inline-flex items-center justify-between rounded-full border border-pearl/14 bg-pearl/[0.06] px-4 py-3 text-sm font-bold text-pearl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
        >
          View Details
          <FaArrowRight aria-hidden="true" />
        </button>
      </div>
      </div>
    </ScrollReveal>
  );
}

function ServiceModal({ service, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!service) return null;
  const Icon = service.icon;
  const benefits = ["Personal consultation", "Premium ritual pacing", "Comfort-focused finish"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[115] grid place-items-center bg-night/78 px-4 py-8 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onMouseDown={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.96 }}
        transition={{ duration: 0.28 }}
        className="glass-card metal-border grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg md:grid-cols-[0.95fr_1.05fr]"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="relative min-h-[300px] overflow-hidden">
          <img src={service.image} alt={`${service.title} preview at demo 4`} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(9,7,7,0.7))]" />
        </div>
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-pearl/15 bg-pearl/[0.06] text-pearl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
            aria-label="Close service details"
          >
            <FiX aria-hidden="true" />
          </button>
          <div className="grid h-14 w-14 place-items-center rounded-full bg-champagne/12 text-2xl text-champagne">
            <Icon aria-hidden="true" />
          </div>
          <h3 id="service-modal-title" className="mt-5 font-display text-4xl font-semibold text-pearl">
            {service.title}
          </h3>
          <p className="mt-4 text-base leading-8 text-pearl/70">{service.details}</p>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-pearl/42">Benefits</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {benefits.map((benefit) => (
                <span key={benefit} className="rounded-full border border-pearl/12 bg-pearl/[0.055] px-3 py-1 text-xs font-semibold text-pearl/68">
                  {benefit}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-pearl/12 bg-pearl/[0.055] p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-pearl/42">Starting Price</p>
              <p className="mt-2 text-lg font-bold text-champagne">{service.price}</p>
            </div>
            <div className="rounded-lg border border-pearl/12 bg-pearl/[0.055] p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-pearl/42">Duration</p>
              <p className="mt-2 text-lg font-bold text-champagne">{service.duration}</p>
            </div>
          </div>
          <a
            href="#booking"
            onClick={onClose}
            className="shine-button mt-7 inline-flex rounded-full px-6 py-3 text-sm font-bold"
          >
            Book This Service
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <SectionHeading
          eyebrow="Services"
          title="Signature Beauty Services"
          copy="Every service at demo 4 is designed as a premium ritual — personal, calming, polished, and beautifully detailed."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} onSelect={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ServiceModal service={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
