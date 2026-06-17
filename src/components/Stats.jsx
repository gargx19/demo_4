import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { stats } from "../data/siteData";
import ScrollReveal from "./ScrollReveal";

function Counter({ stat }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 44%"] });
  const progress = useTransform(scrollYProgress, [0, 0.78, 1], [0, 1, 1]);

  useMotionValueEvent(progress, "change", (latest) => {
    setValue(stat.value * latest);
  });

  const formatted = stat.decimals ? value.toFixed(stat.decimals) : Math.round(value).toLocaleString("en-IN");

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-5xl font-semibold text-gradient sm:text-6xl">
        {formatted}
        {stat.suffix}
      </p>
      <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-pearl/52">{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative py-20">
      <div className="section-frame">
        <ScrollReveal
          distance={40}
          className="glass-card rounded-lg p-6 sm:p-8"
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat) => (
              <Counter key={stat.label} stat={stat} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
