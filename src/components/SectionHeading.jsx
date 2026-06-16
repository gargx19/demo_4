import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, copy, align = "center" }) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}
    >
      {eyebrow && (
        <span className="premium-kicker rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-champagne">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.98] text-pearl sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {copy && <p className="mt-5 text-base leading-8 text-pearl/68 sm:text-lg">{copy}</p>}
    </motion.div>
  );
}
