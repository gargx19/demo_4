import { motion } from "framer-motion";

const sparkles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 8) * 0.42,
  size: index % 5 === 0 ? 3 : 2,
}));

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-12 h-[120vh] w-[42vw] min-w-[360px] rotate-12 bg-[linear-gradient(90deg,transparent,rgba(241,209,154,0.08),rgba(216,139,145,0.07),transparent)] blur-3xl"
        animate={{ x: [0, 30, -12, 0], opacity: [0.42, 0.62, 0.48, 0.42] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-[-18vw] top-[-14vh] h-[110vh] w-[46vw] -rotate-12 bg-[linear-gradient(90deg,transparent,rgba(187,167,255,0.09),rgba(255,248,239,0.05),transparent)] blur-3xl"
        animate={{ y: [0, 36, -14, 0], opacity: [0.34, 0.56, 0.38, 0.34] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,248,239,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,248,239,0.03)_1px,transparent_1px)] bg-[size:86px_86px] opacity-[0.18]" />
      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          aria-hidden="true"
          className="absolute animate-sparkle rounded-full bg-champagne"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: `${sparkle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
