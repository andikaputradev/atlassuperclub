"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [isCoarsePointer, setIsCoarsePointer] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.4 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    setIsCoarsePointer(coarsePointerQuery.matches);

    const handlePointerChange = (event: MediaQueryListEvent) => setIsCoarsePointer(event.matches);
    coarsePointerQuery.addEventListener("change", handlePointerChange);

    return () => coarsePointerQuery.removeEventListener("change", handlePointerChange);
  }, []);

  useEffect(() => {
    if (isCoarsePointer) return;

    const handleMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setIsHovering(Boolean(target?.closest("[data-cursor-hover]")));
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);

    const previousCursor = document.body.style.cursor;
    document.body.style.cursor = "none";

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("pointerover", handlePointerOver);
    document.documentElement.addEventListener("mouseleave", handleMouseLeaveWindow);

    return () => {
      document.body.style.cursor = previousCursor;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("pointerover", handlePointerOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeaveWindow);
    };
  }, [isCoarsePointer, cursorX, cursorY]);

  if (isCoarsePointer) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full border border-gold"
      style={{ x: smoothX, y: smoothY, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: isHovering ? 44 : 10,
        height: isHovering ? 44 : 10,
        backgroundColor: isHovering ? "rgba(217,163,95,0.14)" : "rgba(217,163,95,1)",
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: "spring", damping: 26, stiffness: 300 }}
    />
  );
}
