import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollReveal({
  as = "div",
  children,
  className = "",
  index = 0,
  distance = 54,
  blur = 14,
  rotate = 0,
  scaleFrom = 0.96,
  offset = ["start 92%", "end 18%"],
  ...props
}) {
  const ref = useRef(null);
  const MotionTag = motion[as] || motion.div;
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const start = Math.min(index * 0.035, 0.24);
  const mid = Math.min(start + 0.42, 0.72);
  const opacity = useTransform(scrollYProgress, [start, mid, 1], [0, 1, 0.92]);
  const y = useTransform(scrollYProgress, [start, mid, 1], [distance, 0, -18]);
  const scale = useTransform(scrollYProgress, [start, mid, 1], [scaleFrom, 1, 0.985]);
  const rotateX = useTransform(scrollYProgress, [start, mid, 1], [rotate, 0, -rotate * 0.35]);
  const filter = useTransform(scrollYProgress, [start, mid, 1], [`blur(${blur}px)`, "blur(0px)", "blur(1px)"]);

  return (
    <MotionTag
      ref={ref}
      className={className}
      {...props}
      style={{
        ...props.style,
        opacity,
        y,
        scale,
        rotateX,
        filter,
        transformPerspective: 1100,
        willChange: "transform, opacity, filter",
      }}
    >
      {children}
    </MotionTag>
  );
}
