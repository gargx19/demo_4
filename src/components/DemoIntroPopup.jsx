import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FaInstagram, FaLaptopCode, FaRegGem, FaWhatsapp } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiCode, FiX } from "react-icons/fi";
import { GiSparkles } from "react-icons/gi";
import pamphletImage from "../assets/krish-garg-web-development-pamphlet.png";

const slideVariants = {
  enter: ({ direction, isMobile }) =>
    isMobile
      ? {
          opacity: 0,
          x: direction > 0 ? 34 : -34,
          scale: 0.985,
        }
      : {
          opacity: 0,
          x: direction > 0 ? 90 : -90,
          rotateY: direction > 0 ? -16 : 16,
          scale: 0.94,
          filter: "blur(12px)",
        },
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: ({ direction, isMobile }) =>
    isMobile
      ? {
          opacity: 0,
          x: direction > 0 ? -34 : 34,
          scale: 0.985,
        }
      : {
          opacity: 0,
          x: direction > 0 ? -90 : 90,
          rotateY: direction > 0 ? 16 : -16,
          scale: 0.94,
          filter: "blur(12px)",
        },
};

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 41) % 100}%`,
  top: `${(index * 29) % 100}%`,
  delay: (index % 7) * 0.28,
  size: index % 4 === 0 ? 4 : 2,
}));

function PopupParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="demo-popup-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function FloatingDecor() {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="demo-popup-ring left-4 top-5 sm:left-8 sm:top-8"
        animate={{ y: [0, -12, 0], rotate: [0, 16, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="demo-popup-ring bottom-8 right-7 h-20 w-20 opacity-60 sm:h-28 sm:w-28"
        animate={{ y: [0, 14, 0], rotate: [0, -24, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="demo-floating-code right-5 top-24 hidden sm:flex"
        animate={{ y: [0, -10, 0], rotate: [8, -6, 8] }}
        transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
      >
        &lt;/&gt;
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="demo-floating-code bottom-24 left-6 hidden sm:flex"
        animate={{ y: [0, 10, 0], rotate: [-10, 7, -10] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
      >
        KG
      </motion.div>
    </>
  );
}

function NavButton({ direction, onClick, label }) {
  const Icon = direction === "left" ? FiChevronLeft : FiChevronRight;
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="demo-popup-nav-button"
    >
      <Icon aria-hidden="true" />
    </motion.button>
  );
}

function SlideOne() {
  return (
    <div className="grid min-h-[520px] place-items-center px-5 py-9 text-center sm:min-h-[420px] sm:px-10 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="mx-auto grid h-20 w-20 place-items-center rounded-3xl border border-white/14 bg-white/10 text-4xl text-sky-200 shadow-[0_0_45px_rgba(59,130,246,0.34)] backdrop-blur-xl"
      >
        <FaLaptopCode aria-hidden="true" />
      </motion.div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.34em] text-sky-200/80">Demo Website Preview</p>
        <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-6xl">
          This website is just for demo purpose.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
          This is a demo website created to showcase design, animation, and development quality.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          ["Design quality", GiSparkles],
          ["Clean code", FiCode],
          ["Premium motion", FaRegGem],
        ].map(([label, Icon]) => (
          <motion.div
            key={label}
            whileHover={{ y: -6, rotateX: 8 }}
            className="rounded-2xl border border-white/12 bg-white/[0.07] px-2 py-3 text-xs font-bold text-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:px-5 sm:py-4 sm:text-sm"
          >
            <Icon aria-hidden="true" className="mx-auto mb-2 text-xl text-sky-200" />
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SlideTwo() {
  return (
    <div className="grid min-h-[420px] content-center px-5 py-12 sm:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.34em] text-sky-200/80">Liked This Website?</p>
        <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-6xl">If you liked the website, contact us</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
          Contact us and let&apos;s build a modern website for your business.
        </p>
      </div>

      <div className="mx-auto mt-9 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
        <motion.a
          href="https://wa.me/919115116400"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -8, rotateX: 7, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="demo-contact-button demo-contact-whatsapp"
        >
          <FaWhatsapp aria-hidden="true" className="text-4xl" />
          <span>WhatsApp</span>
        </motion.a>
        <motion.a
          href="https://instagram.com/gargx_19"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -8, rotateX: 7, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="demo-contact-button demo-contact-instagram"
        >
          <FaInstagram aria-hidden="true" className="text-4xl" />
          <span>Instagram</span>
        </motion.a>
      </div>
    </div>
  );
}

function SlideThree() {
  return (
    <div className="grid gap-7 px-4 py-8 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:px-10">
      <div className="text-center lg:text-left">
        <p className="text-xs font-bold uppercase tracking-[0.32em] text-sky-200/80">Premium Services Preview</p>
        <h2 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl">
          Want a website like this?
        </h2>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          Let&apos;s create a modern, fast, responsive, and customer-engaging website for your business.
        </p>
        <div className="mt-6 rounded-3xl border border-white/12 bg-white/[0.07] p-5 text-sm leading-7 text-white/68 backdrop-blur-xl">
          Professional Website Development Services with premium UI, fast performance, responsive layouts, and conversion-focused presentation.
        </div>
      </div>

      <motion.div
        className="demo-pamphlet-stage"
        whileHover={{ rotateX: 0, rotateY: 0, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        <div className="demo-pamphlet-frame">
          <img
            src={pamphletImage}
            alt="Krish Garg professional website development services pamphlet"
            decoding="async"
            loading="eager"
            className="h-full max-h-[54vh] w-full rounded-[24px] object-contain sm:max-h-[64vh]"
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function DemoIntroPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [[currentSlide, direction], setSlide] = useState([0, 1]);

  const closeAllowed = currentSlide === 2;
  const slideTransition = useMemo(
    () =>
      isMobile
        ? { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        : { type: "spring", stiffness: 118, damping: 20 },
    [isMobile],
  );

  const goNext = () => {
    setSlide(([slide]) => [Math.min(slide + 1, 2), 1]);
  };

  const goPrevious = () => {
    setSlide(([slide]) => [Math.max(slide - 1, 0), -1]);
  };

  const closePopup = () => {
    if (closeAllowed) setIsOpen(false);
  };

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const updateMode = () => setIsMobile(media.matches);
    updateMode();
    media.addEventListener("change", updateMode);
    return () => media.removeEventListener("change", updateMode);
  }, []);

  useEffect(() => {
    const image = new Image();
    image.src = pamphletImage;
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight" && currentSlide < 2) goNext();
      if (event.key === "ArrowLeft" && currentSlide > 0) goPrevious();
      if (event.key === "Escape" && currentSlide === 2) closePopup();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[250] grid place-items-center overflow-y-auto bg-[#020714]/82 px-3 py-5 backdrop-blur-2xl sm:px-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label="Demo website preview popup"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(37,99,235,0.32),transparent_34%),radial-gradient(circle_at_24%_74%,rgba(216,139,145,0.17),transparent_30%)]" />
        <motion.div
          className="demo-popup-shell"
          initial={{ opacity: 0, y: 42, scale: 0.9, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, y: 28, scale: 0.92, filter: "blur(12px)" }}
          transition={{ type: "spring", stiffness: 110, damping: 18 }}
        >
          <PopupParticles />
          <FloatingDecor />

          <AnimatePresence mode={isMobile ? "sync" : "wait"} custom={{ direction, isMobile }}>
            <motion.div
              key={currentSlide}
              custom={{ direction, isMobile }}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="relative z-10"
            >
              {currentSlide === 0 && <SlideOne />}
              {currentSlide === 1 && <SlideTwo />}
              {currentSlide === 2 && <SlideThree />}
            </motion.div>
          </AnimatePresence>

          <div className="sticky bottom-0 z-20 flex items-center justify-between gap-4 border-t border-white/10 bg-[#07142d]/74 px-5 py-4 backdrop-blur-2xl sm:px-8">
            <div className="flex w-20 justify-start">
              {currentSlide > 0 && <NavButton direction="left" label="Previous popup slide" onClick={goPrevious} />}
            </div>

            <div className="flex items-center gap-2" aria-label="Popup slide progress">
              {[0, 1, 2].map((slide) => (
                <span
                  key={slide}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === slide ? "w-9 bg-sky-300 shadow-[0_0_20px_rgba(125,211,252,0.85)]" : "w-2.5 bg-white/24"
                  }`}
                />
              ))}
            </div>

            <div className="flex w-20 justify-end">
              {currentSlide < 2 && <NavButton direction="right" label="Next popup slide" onClick={goNext} />}
              {currentSlide === 2 && (
                <motion.button
                  type="button"
                  aria-label="Close demo popup"
                  onClick={closePopup}
                  whileHover={{ scale: 1.08, rotate: 8 }}
                  whileTap={{ scale: 0.94 }}
                  className="demo-popup-nav-button"
                >
                  <FiX aria-hidden="true" />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
