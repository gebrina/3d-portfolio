"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface BentoItem {
  id: number;
  title: string;
  description: string;
  icon?: string;
  className?: string;
  type?: "default" | "tech" | "bio" | "highlight";
}

export default function BentoGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  
  const bentoItems: BentoItem[] = [
    {
      id: 1,
      title: "Creative Development",
      description: "Building immersive digital experiences with cutting-edge technologies and innovative approaches.",
      className: "md:col-span-2 md:row-span-3",
      type: "bio"
    },
    {
      id: 2,
      title: "3D & Animation",
      description: "Creating stunning 3D visualizations and fluid animations that captivate audiences.",
      className: "md:col-span-1 md:row-span-2",
      type: "default"
    },
    {
      id: 3,
      title: "Frontend Architecture",
      description: "Designing scalable, performant frontend systems with modern frameworks.",
      className: "md:col-span-1 md:row-span-2",
      type: "default"
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Crafting intuitive interfaces with a focus on user experience and accessibility.",
      className: "md:col-span-2",
      type: "default"
    },
    {
      id: 5,
      title: "Technologies",
      description: "",
      className: "md:col-span-3",
      type: "tech"
    },
    {
      id: 6,
      title: "Achievements",
      description: "Award-winning projects featured in leading design publications and recognized by industry experts.",
      className: "md:col-span-1 md:row-span-2",
      type: "highlight"
    }
  ];

  // Tech stack items
  const techStack = [
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Framework" },
    { name: "TypeScript", category: "Language" },
    { name: "Three.js", category: "3D" },
    { name: "Framer Motion", category: "Animation" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "WebGL", category: "Graphics" },
    { name: "Node.js", category: "Backend" }
  ];

  return (
    <section id="about" className="py-20 px-4 md:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl animate-pulse"></div>
      </div>
      
      {/* Subtle grain overlay */}
      <div className="grain absolute inset-0 pointer-events-none opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.h2 
            className="text-3xl md:text-5xl font-bold mb-4"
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
            About & Expertise
          </motion.h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            I blend technical expertise with creative vision to build extraordinary digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {bentoItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`rounded-3xl p-6 overflow-hidden relative group ${
                item.type === "bio" ? "md:col-span-2 md:row-span-3 glass border border-white/10" :
                item.type === "tech" ? "md:col-span-4 glass border border-white/10" :
                item.type === "highlight" ? "md:col-span-1 md:row-span-2 glass border border-cyan-400/30" :
                "glass border border-white/10"
              } ${item.className || ""}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.1,
                ease: "easeOut" 
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
            >
              {/* Animated background layers */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]"></div>
              </div>
              
              {/* Glowing border effect for highlight cards */}
              {item.type === "highlight" && (
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 border border-cyan-400/30 rounded-3xl animate-pulse-glow"></div>
                </div>
              )}
              
              {/* Content */}
              <motion.div
                className="h-full flex flex-col relative z-10"
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className={`text-xl md:text-2xl font-bold ${
                    item.type === "highlight" ? "text-cyan-400" : ""
                  }`}>
                    {item.title}
                  </h3>
                  {hoveredId === item.id && item.type !== "tech" && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-5 w-5 text-cyan-400" 
                        viewBox="0 0 20 20" 
                        fill="currentColor"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                      </svg>
                    </motion.div>
                  )}
                </div>
                
                {item.type === "bio" ? (
                  <>
                    <p className="text-foreground/80 mb-6 flex-grow">{item.description}</p>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {[
                        { label: "Projects", value: "50+" },
                        { label: "Clients", value: "30+" },
                        { label: "Years", value: "5+" }
                      ].map((stat, i) => (
                        <motion.div 
                          key={stat.label}
                          className="text-center glass rounded-xl p-3 border border-white/5"
                          whileHover={{ scale: 1.05 }}
                        >
                          <div className="text-xl font-bold text-cyan-400">{stat.value}</div>
                          <div className="text-xs text-foreground/60">{stat.label}</div>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Skills visualization */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground/90">Core Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Creative Coding', '3D Graphics', 'UI/UX', 'Performance', 'Architecture'].map((skill, i) => (
                          <motion.span
                            key={skill}
                            className="text-xs px-3 py-1 glass rounded-full border border-white/10"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + i * 0.1 }}
                            whileHover={{ scale: 1.1, backgroundColor: "rgba(6, 182, 212, 0.2)" }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : item.type === "tech" ? (
                  <>
                    <h4 className="font-semibold mb-4 text-foreground/90">Technologies & Tools</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {techStack.map((tech, i) => (
                        <motion.div
                          key={tech.name}
                          className="glass rounded-xl p-3 border border-white/10 text-center relative overflow-hidden"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 * i }}
                          whileHover={{ 
                            y: -5,
                            borderColor: "#00f0ff"
                          }}
                        >
                          {/* Animated background on hover */}
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <div className="relative z-10">
                            <div className="font-medium text-foreground">{tech.name}</div>
                            <div className="text-xs text-foreground/60 mt-1">{tech.category}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                ) : item.type === "highlight" ? (
                  <>
                    <div className="mb-3">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full glass border border-cyan-400/30 mb-3">
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-6 w-6 text-cyan-400" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438c.229-.409.565-.75.946-.996a3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-foreground/80 mb-4">{item.description}</p>
                    <div className="flex items-center text-cyan-400 text-sm font-medium">
                      View Awards
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-4 w-4 ml-1" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </>
                ) : (
                  <p className="text-foreground/70 flex-grow">{item.description}</p>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
