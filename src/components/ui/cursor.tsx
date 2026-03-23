"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface CursorProps {
  variant?: "default" | "inverse";
}

export default function CustomCursor({ variant = "default" }: CursorProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClient, setIsClient] = useState(false); // Track if we're in the browser
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on the client side
    if (typeof window === "undefined") return;
    
    setIsClient(true);
    
    const mouseMoveHandler = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const mouseEnterHandler = () => setIsHovering(true);
    const mouseLeaveHandler = () => setIsHovering(false);

    // Add event listeners for interactive elements
    const interactiveElements = document.querySelectorAll(
      "button, a, input, textarea, select, .cursor-hover"
    );

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", mouseEnterHandler);
      el.addEventListener("mouseleave", mouseLeaveHandler);
    });

    window.addEventListener("mousemove", mouseMoveHandler);
    window.addEventListener("mouseout", () => setIsVisible(false));

    return () => {
      window.removeEventListener("mousemove", mouseMoveHandler);
      window.removeEventListener("mouseout", () => setIsVisible(false));
      
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", mouseEnterHandler);
        el.removeEventListener("mouseleave", mouseLeaveHandler);
      });
    };
  }, []);

  const cursorVariants = {
    default: {
      width: isHovering ? "40px" : "8px",
      height: isHovering ? "40px" : "8px",
      backgroundColor: isHovering ? "rgba(0, 240, 255, 0.2)" : "rgba(0, 240, 255, 0.8)",
      mixBlendMode: "difference",
      border: isHovering ? "1px solid rgba(0, 240, 255, 0.8)" : "none",
    },
    inverse: {
      width: isHovering ? "40px" : "8px",
      height: isHovering ? "40px" : "8px",
      backgroundColor: isHovering ? "rgba(10, 10, 10, 0.8)" : "rgba(250, 250, 250, 0.8)",
      border: isHovering ? "1px solid rgba(250, 250, 250, 0.8)" : "none",
    },
  };

  return (
    <>
      {isClient && (
        <motion.div
          ref={cursorRef}
          className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none mix-blend-difference"
          variants={cursorVariants}
          initial="default"
          animate={variant === "inverse" ? "inverse" : "default"}
          style={{
            left: mousePosition.x - (isHovering ? 20 : 4),
            top: mousePosition.y - (isHovering ? 20 : 4),
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.2s ease, width 0.2s ease, height 0.2s ease, background-color 0.2s ease",
          }}
        />
      )}
    </>
  );
}