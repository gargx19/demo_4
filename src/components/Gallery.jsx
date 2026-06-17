import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { categories, galleryItems } from "../data/siteData";
import SectionHeading from "./SectionHeading";

function GalleryCard({ item, index, onSelect }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 94%", "end 12%"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [34, 0, -34]);
  const opacity = useTransform(scrollYProgress, [0, 0.34, 1], [0, 1, 0.92]);
  const clipPath = useTransform(scrollYProgress, [0, 0.42, 1], ["inset(12% 0% 12% 0%)", "inset(0% 0% 0% 0%)", "inset(4% 0% 4% 0%)"]);

  return (
    <motion.button
      ref={ref}
      layout
      type="button"
      initial={false}
      animate={{ filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      transition={{ duration: 0.45, delay: index * 0.025 }}
      onClick={() => onSelect(index)}
      className="group image-sheen relative mb-5 w-full break-inside-avoid overflow-hidden rounded-lg border border-pearl/13 bg-pearl/[0.055] text-left shadow-[0_18px_60px_rgba(0,0,0,0.28)] focus:outline-none focus:ring-2 focus:ring-champagne/45"
      style={{ opacity, clipPath }}
    >
      <motion.img
        src={item.image}
        alt={`${item.title} in the demo 4 signature looks gallery`}
        loading="lazy"
        style={{ y }}
        className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
          index % 4 === 0 ? "h-[420px]" : index % 3 === 0 ? "h-[330px]" : "h-[270px]"
        }`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(9,7,7,0.86))]" />
      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-90 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">{item.category}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-pearl">{item.title}</h3>
      </div>
    </motion.button>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedItem = selectedIndex === null ? null : filteredItems[selectedIndex];

  const goTo = (direction) => {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return (current + direction + filteredItems.length) % filteredItems.length;
    });
  };

  useEffect(() => {
    if (!selectedItem) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") goTo(-1);
      if (event.key === "ArrowRight") goTo(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, filteredItems.length]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  return (
    <section id="gallery" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <SectionHeading
          eyebrow="Portfolio"
          title="Signature Looks Gallery"
          copy="A curated glimpse of hair, makeup, nail, bridal, skincare, and spa moments shaped for a premium demo 4 mood."
        />

        <div className="mt-10 flex gap-3 overflow-x-auto pb-3 no-scrollbar sm:flex-wrap sm:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-champagne/40 ${
                activeCategory === category
                  ? "border-champagne/55 bg-champagne text-night shadow-gold"
                  : "border-pearl/14 bg-pearl/[0.055] text-pearl/68 hover:border-champagne/40 hover:text-champagne"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <GalleryCard
                key={item.title}
                item={item}
                index={index}
                onSelect={setSelectedIndex}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[115] grid place-items-center bg-night/84 px-4 py-8 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.title} lightbox`}
            onMouseDown={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ duration: 0.28 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-pearl/16 bg-night shadow-glow"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <img src={selectedItem.image} alt={`${selectedItem.title} enlarged gallery view`} className="max-h-[78vh] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent p-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">{selectedItem.category}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-pearl">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-pearl/16 bg-night/60 text-pearl backdrop-blur-xl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
                aria-label="Close gallery lightbox"
              >
                <FiX aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(-1)}
                className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-pearl/16 bg-night/60 text-pearl backdrop-blur-xl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
                aria-label="Previous gallery image"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(1)}
                className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-pearl/16 bg-night/60 text-pearl backdrop-blur-xl transition hover:border-champagne/45 hover:text-champagne focus:outline-none focus:ring-2 focus:ring-champagne/40"
                aria-label="Next gallery image"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
