import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticLink({ href, className = "", children, onClick, ariaLabel }) {
  const xValue = useMotionValue(0);
  const yValue = useMotionValue(0);
  const x = useSpring(xValue, { stiffness: 220, damping: 18, mass: 0.18 });
  const y = useSpring(yValue, { stiffness: 220, damping: 18, mass: 0.18 });

  const handlePointerMove = (event) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    xValue.set((event.clientX - rect.left - rect.width / 2) * 0.16);
    yValue.set((event.clientY - rect.top - rect.height / 2) * 0.16);
  };

  const handlePointerLeave = () => {
    xValue.set(0);
    yValue.set(0);
  };

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={{ scale: 0.98 }}
      className={className}
      style={{ x, y }}
    >
      {children}
    </motion.a>
  );
}
