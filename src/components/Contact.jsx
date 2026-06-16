import { motion } from "framer-motion";
import { contactCards } from "../data/siteData";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <SectionHeading
          eyebrow="Visit"
          title="Visit demo 4"
          copy="A premium demo salon contact section with elegant details, appointment timing, and a map-inspired location card."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {contactCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.label}
                  initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.52, delay: index * 0.06 }}
                  className="glass-card metal-border rounded-lg p-5"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-champagne/12 text-champagne">
                    <Icon aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.22em] text-pearl/42">{card.label}</p>
                  <p className="mt-2 text-base font-semibold leading-7 text-pearl">{card.value}</p>
                </motion.article>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 32, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card metal-border relative min-h-[430px] overflow-hidden rounded-lg"
          >
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,248,239,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,248,239,0.045)_1px,transparent_1px)] bg-[size:44px_44px]" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(241,209,154,0.16),transparent_34%),linear-gradient(260deg,rgba(216,139,145,0.12),transparent_42%)]" />
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/45"
            />
            <div className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-champagne text-night shadow-[0_0_40px_rgba(241,209,154,0.38)]">
              d4
            </div>
            <div className="absolute bottom-6 left-6 right-6 rounded-lg border border-pearl/14 bg-night/70 p-5 backdrop-blur-xl">
              <p className="font-display text-3xl font-semibold text-pearl">Luxury Avenue, Beauty District</p>
              <p className="mt-2 text-sm leading-7 text-pearl/62">
                A map-inspired placeholder for the demo 4 salon concept in India.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
