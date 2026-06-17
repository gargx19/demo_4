import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { testimonials } from "../data/siteData";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visible = useMemo(
    () => [0, 1, 2].map((offset) => testimonials[(active + offset) % testimonials.length]),
    [active],
  );

  const move = (direction) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Reviews"
            title="Client Love for demo 4"
            copy="Calm appointments, thoughtful artists, and polished results shared through grounded client stories."
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              className="grid h-12 w-12 place-items-center rounded-full border border-pearl/14 bg-pearl/[0.055] text-pearl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              className="grid h-12 w-12 place-items-center rounded-full border border-pearl/14 bg-pearl/[0.055] text-pearl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
              aria-label="Next testimonial"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mt-12 grid gap-5 lg:grid-cols-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((review, index) => (
              <motion.article
                layout
                key={`${review.name}-${active}`}
                initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                transition={{ duration: 0.48, delay: index * 0.06 }}
                className="glass-card metal-border rounded-lg p-6"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={review.avatar}
                    alt={`${review.name} demo 4 review avatar`}
                    className="h-14 w-14 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-pearl">{review.name}</h3>
                    <p className="text-sm font-semibold text-champagne">{review.service}</p>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 text-champagne" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <FaStar key={starIndex} aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-pearl/70">"{review.text}"</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
