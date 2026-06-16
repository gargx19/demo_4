import { motion } from "framer-motion";
import { experienceSteps } from "../data/siteData";
import SectionHeading from "./SectionHeading";

function StudioObject({ className, children, delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute hidden rounded-lg border border-pearl/14 bg-pearl/[0.065] shadow-gold backdrop-blur-xl lg:block ${className}`}
      animate={{ y: [0, -18, 0], rotate: [0, 4, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 sm:py-28">
      <StudioObject className="left-[3%] top-24 h-24 w-12 rotate-[-18deg] bg-gradient-to-b from-pearl/14 to-rose/10" delay={0.1} />
      <StudioObject className="right-[4%] top-44 h-20 w-20 rotate-[18deg] rounded-full border-champagne/30 bg-transparent" delay={0.5} />
      <StudioObject className="bottom-36 left-[8%] h-10 w-28 rotate-[10deg] bg-gradient-to-r from-champagne/14 to-lavender/10" delay={0.8} />

      <div className="section-frame">
        <SectionHeading
          eyebrow="The demo 4 Experience"
          title="A beauty journey designed to feel personal from the first hello."
          copy="At demo 4, every appointment is designed to feel personal, relaxing, and unforgettable."
        />

        <div className="relative mt-16">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-champagne/45 to-transparent md:left-1/2 md:block" />
          <div className="grid gap-6">
            {experienceSteps.map((step, index) => {
              const Icon = step.icon;
              const reverse = index % 2 === 1;
              return (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-90px" }}
                  transition={{ duration: 0.66, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative grid gap-5 md:grid-cols-[1fr_96px_1fr] md:items-center ${reverse ? "" : ""}`}
                >
                  <div className={`${reverse ? "md:col-start-3" : "md:col-start-1"} glass-card metal-border rounded-lg p-6`}>
                    <p className="text-sm font-bold uppercase tracking-[0.24em] text-champagne">Step {index + 1}</p>
                    <h3 className="mt-3 font-display text-3xl font-semibold text-pearl">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-pearl/66">{step.description}</p>
                  </div>
                  <div className="relative hidden h-24 place-items-center md:col-start-2 md:grid">
                    <motion.div
                      className="grid h-16 w-16 place-items-center rounded-full border border-champagne/40 bg-night text-2xl text-champagne shadow-[0_0_36px_rgba(241,209,154,0.25)]"
                      whileInView={{ scale: [0.82, 1.08, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.08 }}
                    >
                      <Icon aria-hidden="true" />
                    </motion.div>
                  </div>
                  <div className={`${reverse ? "md:col-start-1 md:row-start-1" : "md:col-start-3"} hidden md:block`}>
                    <div className="h-px bg-gradient-to-r from-transparent via-pearl/16 to-transparent" />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 rounded-lg border border-champagne/18 bg-[linear-gradient(135deg,rgba(241,209,154,0.12),rgba(216,139,145,0.08),rgba(187,167,255,0.08))] p-6 text-center shadow-gold backdrop-blur-xl sm:p-8"
        >
          <p className="font-display text-3xl font-semibold leading-tight text-pearl sm:text-4xl">
            Every detail at demo 4 is tuned for calm timing, attentive artistry, and a final moment that feels beautifully
            yours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
