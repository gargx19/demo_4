import { motion } from "framer-motion";
import { FaCheck, FaGem } from "react-icons/fa";
import { packages } from "../data/siteData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function Packages() {
  return (
    <section id="packages" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <SectionHeading
          eyebrow="Luxury Packages"
          title="Luxury Packages for Every Moment"
          copy="Choose a polished demo 4 package for everyday rituals, special evenings, bridal plans, or a full beauty reset."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((item, index) => (
            <ScrollReveal
              as="article"
              key={item.name}
              index={index}
              distance={58}
              rotate={4}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -8 }}
                className={`glass-card metal-border package-shine relative flex min-h-[420px] h-full flex-col overflow-hidden rounded-lg p-6 ${
                  item.loved ? "border-champagne/28 shadow-gold" : ""
                }`}
              >
                {item.loved && (
                  <motion.span
                    animate={{ boxShadow: ["0 0 0 rgba(241,209,154,0)", "0 0 34px rgba(241,209,154,0.32)", "0 0 0 rgba(241,209,154,0)"] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute right-4 top-4 rounded-full bg-champagne px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-night"
                  >
                    Most Loved
                  </motion.span>
                )}

                <div className="grid h-12 w-12 place-items-center rounded-full bg-champagne/12 text-champagne">
                  <FaGem aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-pearl">{item.name}</h3>
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-pearl/42">{item.bestFor}</p>
                <div className="mt-6 flex items-end gap-3">
                  <p className="font-display text-5xl font-semibold text-gradient">{item.price}</p>
                </div>
                <p className="mt-2 text-sm font-semibold text-pearl/56">{item.duration}</p>

                <ul className="mt-7 grid flex-1 gap-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-pearl/72">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-champagne/12 text-[10px] text-champagne">
                        <FaCheck aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#booking"
                  className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-champagne/40 ${
                    item.loved ? "shine-button" : "ghost-button hover:border-champagne/45 hover:text-champagne"
                  }`}
                >
                  Reserve Package
                </a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
