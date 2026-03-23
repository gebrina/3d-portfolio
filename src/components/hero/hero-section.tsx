"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "./animated-background";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  // Split text animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  // Character-by-character animation for the main headline
  const charVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 z-10">
        <div className="max-w-5xl">
          {/* Character-by-character animation for main headline */}
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight overflow-hidden">
            <motion.div
              className="inline-block"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {Array.from("Creative Developer").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  variants={charVariants}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.div>
          </div>
          
          {/* Animated subheading */}
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.span 
              className="inline-block"
              variants={item}
            >
              Shaping the Digital Future
            </motion.span>
          </motion.h2>
          
          <motion.p
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Crafting immersive digital experiences with cutting-edge technology and artistic vision
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
            
            <motion.button
              className="px-8 py-3 glass border border-white/10 rounded-full font-medium hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="text-sm text-foreground/60 mb-2">Scroll to explore</span>
        <div className="w-2 h-8 border-r-2 border-l-2 border-cyan-400 animate-bounce"></div>
      </motion.div>
    </section>
  );
}