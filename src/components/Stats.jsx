import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { stats } from "../data/siteData";

function Counter({ stat }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const start = performance.now();
        const duration = 1450;

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(stat.value * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [stat.value]);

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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card rounded-lg p-6 sm:p-8"
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat) => (
              <Counter key={stat.label} stat={stat} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
