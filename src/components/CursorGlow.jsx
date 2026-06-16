import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const x = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.15 });
  const y = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.15 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer && !reduceMotion);
    if (!finePointer || reduceMotion) return undefined;

    const handlePointerMove = (event) => {
      mouseX.set(event.clientX - 140);
      mouseY.set(event.clientY - 140);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[80] h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(241,209,154,0.18),rgba(216,139,145,0.09)_38%,transparent_68%)] mix-blend-screen blur-2xl"
      style={{ x, y }}
    />
  );
}
