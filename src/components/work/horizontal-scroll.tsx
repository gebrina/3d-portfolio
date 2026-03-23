"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useTransform, useScroll } from "framer-motion";

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  year: string;
  tech: string[];
}

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Array<{left: number, top: number}>>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Initialize particle positions once to prevent hydration mismatches
  useEffect(() => {
    if (particlesRef.current.length === 0) {
      particlesRef.current = Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100
      }));
    }
  }, []);

  // Transform scroll progress to horizontal movement
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  const projects: Project[] = [
    {
      id: 1,
      title: "Neural Interface",
      description: "Immersive 3D visualization platform for brain-computer interfaces with real-time data processing",
      category: "WebGL Experience",
      year: "2024",
      tech: ["Three.js", "WebGL", "WebSockets"]
    },
    {
      id: 2,
      title: "Quantum Dashboard",
      description: "Real-time analytics dashboard with quantum computing integration and predictive modeling",
      category: "Data Visualization",
      year: "2024",
      tech: ["D3.js", "WebAssembly", "React"]
    },
    {
      id: 3,
      title: "Holographic Commerce",
      description: "AR shopping experience with volumetric video integration and spatial computing",
      category: "E-commerce Innovation",
      year: "2023",
      tech: ["WebXR", "Three.js", "WebRTC"]
    },
    {
      id: 4,
      title: "Synthetic Reality",
      description: "Metaverse prototype with procedural world generation and physics simulation",
      category: "VR/AR Platform",
      year: "2023",
      tech: ["WebXR", "Cannon.js", "GLSL"]
    },
    {
      id: 5,
      title: "Neural Canvas",
      description: "AI-powered generative art platform with collaborative creative tools",
      category: "Generative Art",
      year: "2022",
      tech: ["TensorFlow.js", "p5.js", "WebGPU"]
    }
  ];

  return (
    <section 
      id="work"
      ref={containerRef}
      className="py-32 overflow-hidden relative"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl animate-float"></div>
      </div>
      
      {/* Subtle grain overlay */}
      <div className="grain absolute inset-0 pointer-events-none opacity-10"></div>
      
      <div className="mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block"
        >
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-medium mb-2 block">
            SELECTED WORK
          </span>
          <motion.h2 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: "100% 50%" }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            style={{
              background: "linear-gradient(90deg, #00f0ff, #633cff, #00f0ff)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            Featured Projects
          </motion.h2>
        </motion.div>
        
        <motion.p 
          className="text-foreground/70 max-w-2xl mx-auto text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          A collection of projects that showcase the intersection of technology, creativity, and innovation
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute top-1/2 right-8 md:right-16 z-20 hidden lg:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest text-foreground/60 mb-2 rotate-90 origin-center">Scroll</span>
          <div className="w-0.5 h-16 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></div>
        </div>
      </motion.div>

      <div className="relative h-[600px]">
        <motion.div 
          className="absolute inset-y-0 left-0 flex gap-8 pr-8"
          style={{ x: xTransform }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="w-[320px] md:w-[400px] flex-shrink-0 glass border border-white/10 rounded-3xl overflow-hidden relative group"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              whileHover={{ y: -15 }}
            >
              {/* Animated background layers */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-cyan-500/10 animate-gradient"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]"></div>
              </div>
              
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 border border-white/5 group-hover:border-cyan-400/30 transition-colors duration-500"></div>
              </div>
              
              <div className="relative h-56 overflow-hidden">
                {/* Base gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 to-purple-900/30"></div>
                
                {/* Project title as large text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-5xl md:text-6xl font-bold text-foreground/5">{project.title.split(' ')[0]}</h3>
                </div>
                
                {/* Animated overlay effects */}
                <motion.div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{
                    transition: { duration: 0.3 }
                  }}
                >
                  {/* Radial distortion */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.2)_0%,transparent_70%)]"></div>
                  
                  {/* Conic gradient distortion */}
                  <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(139,92,246,0.2)_0deg,transparent_60deg,rgba(6,182,212,0.2)_120deg,transparent_180deg,rgba(139,92,246,0.2)_240deg,transparent_300deg)]"></div>
                  
                  {/* Wave distortion effect */}
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent_0px,transparent_2px,rgba(6,182,212,0.1)_3px,transparent_4px)]"></div>
                  
                  {/* Particle effect */}
                  <div className="absolute inset-0">
                    {particlesRef.current.map((particle, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-cyan-400"
                        style={{
                          left: `${particle.left}%`,
                          top: `${particle.top}%`,
                        }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0, 1.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
                
                {/* Scanline effect */}
                <motion.div 
                  className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(255,255,255,0.03)_50%)] bg-[length:100%_6px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ 
                    backgroundPosition: "0 100%",
                    transition: { duration: 0.8, repeat: Infinity, repeatType: "loop" }
                  }}
                />
              </div>
              
              <div className="p-6 relative z-10">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs text-cyan-400 font-medium">{project.category}</span>
                  <span className="text-xs text-foreground/50">{project.year}</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                <p className="text-foreground/70 text-sm mb-4">{project.description}</p>
                
                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 glass rounded border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <motion.button
                  className="w-full py-3 rounded-xl glass border border-white/10 text-sm font-medium relative group/button overflow-hidden"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover/button:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center justify-center group-hover/button:text-cyan-400 transition-colors">
                    View Case Study
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-4 w-4 ml-2 group-hover/button:translate-x-1 transition-transform" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
