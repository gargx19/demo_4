import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FaBolt,
  FaCalendarAlt,
  FaCheckCircle,
  FaDesktop,
  FaGraduationCap,
  FaInstagram,
  FaLaptopCode,
  FaMobileAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaRegGem,
  FaRocket,
  FaShieldAlt,
  FaShoppingCart,
  FaUserTie,
  FaUtensils,
  FaWhatsapp,
} from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiCode, FiX } from "react-icons/fi";
import { GiSparkles } from "react-icons/gi";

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

const buildItems = [
  ["Business", FaDesktop],
  ["Portfolio", FaUserTie],
  ["Coaching", FaGraduationCap],
  ["E-Commerce", FaShoppingCart],
  ["Restaurant", FaUtensils],
  ["Booking", FaCalendarAlt],
  ["Custom App", FiCode],
];

const pricingCards = [
  {
    name: "Starter",
    price: "Rs. 9,999",
    features: ["Up to 5 pages", "Mobile responsive", "Contact form", "Basic SEO"],
  },
  {
    name: "Business",
    price: "Rs. 14,999",
    featured: true,
    features: ["Up to 10 pages", "Modern UI/UX", "Basic admin panel", "Advanced SEO"],
  },
  {
    name: "Custom",
    price: "Quote Based",
    features: ["E-commerce", "Booking systems", "Dashboards", "API integrations"],
  },
];

const processSteps = ["Discuss", "Design", "Develop", "Test", "Deliver"];

const whyChoose = ["Modern design", "Mobile responsive", "Fast loading", "SEO-friendly", "Secure code"];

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

function NavButton({ direction, onClick, label, disabled = false }) {
  const Icon = direction === "left" ? FiChevronLeft : FiChevronRight;
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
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
    <div className="demo-dev-showcase">
      <div className="demo-dev-hero-card">
        <div className="demo-dev-code-mark" aria-hidden="true">
          <FiCode />
        </div>
        <p className="demo-dev-kicker">Building websites. Solving problems.</p>
        <h2>
          <span>Krish</span> <span>Garg</span>
        </h2>
        <p className="demo-dev-role">Web Developer</p>
        <h3>Professional Website Development Services</h3>
        <p className="demo-dev-copy">
          Modern, fast and responsive websites that help your business grow online.
        </p>

        <div className="demo-dev-feature-row">
          {[
            ["Fast", FaBolt],
            ["Mobile", FaMobileAlt],
            ["Secure", FaShieldAlt],
          ].map(([label, Icon]) => (
            <span key={label}>
              <Icon aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        <div className="demo-dev-price-card">
          <span>Starting from</span>
          <strong>Rs. 10,000*</strong>
          <small>Final price depends on website type, features and requirements.</small>
        </div>
      </div>

      <div className="demo-dev-board">
        <div className="demo-dev-board-head">
          <div>
            <p>Want a website like this?</p>
            <h3>Let&apos;s create a premium online presence.</h3>
          </div>
          <FaRocket aria-hidden="true" />
        </div>

        <div className="demo-build-grid" aria-label="Website types Krish Garg can build">
          {buildItems.map(([label, Icon]) => (
            <motion.div key={label} whileHover={{ y: -4 }} className="demo-build-tile">
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>

        <div className="demo-pricing-grid">
          {pricingCards.map((plan) => (
            <div key={plan.name} className={`demo-mini-price ${plan.featured ? "is-featured" : ""}`}>
              <p>{plan.name}</p>
              <strong>{plan.price}</strong>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <FaCheckCircle aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="demo-dev-bottom-grid">
          <div className="demo-why-card">
            <p>Why choose me?</p>
            {whyChoose.map((item) => (
              <span key={item}>
                <FaCheckCircle aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          <div className="demo-process-card">
            <p>Development process</p>
            <div>
              {processSteps.map((step, index) => (
                <span key={step}>
                  <b>{index + 1}</b>
                  {step}
                </span>
              ))}
            </div>
          </div>

          <div className="demo-quote-card">
            <FaPaperPlane aria-hidden="true" />
            <div>
              <p>Get a free quote</p>
              <span>Website type, pages, features, style and references.</span>
            </div>
          </div>

          <div className="demo-phone-card">
            <FaPhoneAlt aria-hidden="true" />
            <div>
              <p>Contact me</p>
              <strong>9115116400</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemoIntroPopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const transitionTimer = useRef(null);
  const [[currentSlide, direction], setSlide] = useState([0, 1]);

  const closeAllowed = currentSlide === 2;
  const slideTransition = useMemo(
    () =>
      isMobile
        ? { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
        : { type: "spring", stiffness: 118, damping: 20 },
    [isMobile],
  );

  const changeSlide = (nextSlide, nextDirection) => {
    if (isChanging || nextSlide === currentSlide) return;
    window.clearTimeout(transitionTimer.current);
    setIsChanging(true);
    setSlide([nextSlide, nextDirection]);
    transitionTimer.current = window.setTimeout(() => setIsChanging(false), isMobile ? 560 : 720);
  };

  const goNext = () => {
    changeSlide(Math.min(currentSlide + 1, 2), 1);
  };

  const goPrevious = () => {
    changeSlide(Math.max(currentSlide - 1, 0), -1);
  };

  const closePopup = () => {
    if (closeAllowed && !isChanging) setIsOpen(false);
  };

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const updateMode = () => setIsMobile(media.matches);
    updateMode();
    media.addEventListener("change", updateMode);
    return () => media.removeEventListener("change", updateMode);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (isChanging) return;
      if (event.key === "ArrowRight" && currentSlide < 2) goNext();
      if (event.key === "ArrowLeft" && currentSlide > 0) goPrevious();
      if (event.key === "Escape" && currentSlide === 2) closePopup();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, isChanging, isOpen]);

  useEffect(() => () => window.clearTimeout(transitionTimer.current), []);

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

          <AnimatePresence mode="wait" custom={{ direction, isMobile }}>
            <motion.div
              key={currentSlide}
              custom={{ direction, isMobile }}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              className="demo-popup-slide-frame relative z-10"
            >
              {currentSlide === 0 && <SlideOne />}
              {currentSlide === 1 && <SlideTwo />}
              {currentSlide === 2 && <SlideThree />}
            </motion.div>
          </AnimatePresence>

          <div className="demo-popup-controls z-20 flex items-center justify-between gap-4 border-t border-white/10 bg-[#07142d]/74 px-5 py-4 backdrop-blur-2xl sm:px-8">
            <div className="flex w-20 justify-start">
              {currentSlide > 0 && (
                <NavButton direction="left" label="Previous popup slide" onClick={goPrevious} disabled={isChanging} />
              )}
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
              {currentSlide < 2 && (
                <NavButton direction="right" label="Next popup slide" onClick={goNext} disabled={isChanging} />
              )}
              {currentSlide === 2 && (
                <motion.button
                  type="button"
                  aria-label="Close demo popup"
                  onClick={closePopup}
                  disabled={isChanging}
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
