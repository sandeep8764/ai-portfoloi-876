"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 360, damping: 28 });
  const springY = useSpring(y, { stiffness: 360, damping: 28 });

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      x.set(event.clientX - 14);
      y.set(event.clientY - 14);
    };

    window.addEventListener("pointermove", handlePointer);

    return () => {
      window.removeEventListener("pointermove", handlePointer);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-7 w-7 rounded-full border border-cyan-300/70 bg-cyan-300/10 mix-blend-screen [@media(pointer:fine)]:block"
      style={{ x: springX, y: springY }}
    />
  );
}
