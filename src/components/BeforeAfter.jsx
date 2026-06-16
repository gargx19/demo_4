import { useState } from "react";
import { motion } from "framer-motion";
import { transformations } from "../data/siteData";
import SectionHeading from "./SectionHeading";

function CompareCard({ item, index }) {
  const [position, setPosition] = useState(52);

  return (
    <motion.article
      initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.62, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card metal-border overflow-hidden rounded-lg"
    >
      <div className="relative h-[360px] overflow-hidden">
        <img src={item.before} alt={`${item.title} before styling at demo 4`} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <img src={item.after} alt={`${item.title} after styling at demo 4`} className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-y-0 z-10 w-px bg-champagne shadow-[0_0_18px_rgba(241,209,154,0.8)]" style={{ left: `${position}%` }} />
        <span className="absolute left-4 top-4 rounded-full bg-night/64 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-pearl backdrop-blur-xl">
          Before
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-champagne px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-night">
          After
        </span>
        <input
          aria-label={`Compare ${item.title} before and after`}
          type="range"
          min="12"
          max="88"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-x-4 bottom-5 z-20 h-2 cursor-ew-resize appearance-none rounded-full bg-pearl/20 accent-champagne"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-3xl font-semibold text-pearl">{item.title}</h3>
        <p className="mt-3 text-sm leading-7 text-pearl/66">{item.copy}</p>
      </div>
    </motion.article>
  );
}

export default function BeforeAfter() {
  return (
    <section className="relative py-24 sm:py-28" aria-labelledby="before-after-title">
      <div className="section-frame">
        <SectionHeading
          eyebrow="Transformations"
          title="Everyday elegance, special-day confidence."
          copy="A positive view of styling journeys, skin care rituals, nail details, and bridal artistry at demo 4."
        />
        <h2 id="before-after-title" className="sr-only">
          demo 4 before and after transformations
        </h2>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {transformations.map((item, index) => (
            <CompareCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
