import { motion, useScroll, useTransform } from "framer-motion";

const sparkles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 8) * 0.42,
  size: index % 5 === 0 ? 3 : 2,
}));

export default function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const ribbonY = useTransform(scrollYProgress, [0, 1], ["0vh", "26vh"]);
  const ribbonRotate = useTransform(scrollYProgress, [0, 1], [12, -8]);
  const veilY = useTransform(scrollYProgress, [0, 1], ["0vh", "-20vh"]);
  const objectRotate = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const objectX = useTransform(scrollYProgress, [0, 1], ["0vw", "-8vw"]);
  const bottleRotate = useTransform(scrollYProgress, [0, 1], [-16, 34]);
  const bottleY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const polishRotate = useTransform(scrollYProgress, [0, 1], [10, -42]);
  const polishY = useTransform(scrollYProgress, [0, 1], [0, 86]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-12 h-[120vh] w-[42vw] min-w-[360px] rotate-12 bg-[linear-gradient(90deg,transparent,rgba(241,209,154,0.08),rgba(216,139,145,0.07),transparent)] blur-3xl"
        style={{ y: ribbonY, rotate: ribbonRotate }}
        animate={{ x: [0, 30, -12, 0], opacity: [0.42, 0.62, 0.48, 0.42] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-[-18vw] top-[-14vh] h-[110vh] w-[46vw] -rotate-12 bg-[linear-gradient(90deg,transparent,rgba(187,167,255,0.09),rgba(255,248,239,0.05),transparent)] blur-3xl"
        style={{ y: veilY }}
        animate={{ x: [0, -24, 14, 0], opacity: [0.34, 0.56, 0.38, 0.34] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="scene-object glass-ring fixed right-[9vw] top-[18vh] hidden h-32 w-32 md:block"
        style={{ rotate: objectRotate, x: objectX }}
      />
      <motion.div
        aria-hidden="true"
        className="scene-object serum-bottle fixed bottom-[12vh] left-[7vw] hidden h-40 w-16 md:block"
        style={{ rotate: bottleRotate, y: bottleY }}
      />
      <motion.div
        aria-hidden="true"
        className="scene-object polish-bottle fixed bottom-[20vh] right-[12vw] hidden h-28 w-20 lg:block"
        style={{ rotate: polishRotate, y: polishY }}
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
