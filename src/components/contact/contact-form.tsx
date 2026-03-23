"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
    reset
  } = useForm<FormData>({
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      reset(); // Reset form fields
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Massive Typography CTA */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-6xl md:text-9xl font-bold leading-none overflow-hidden"
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              LET'S
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">
              TALK
            </span>
          </motion.h2>
          
          <motion.p 
            className="mt-8 text-xl text-foreground/70 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Ready to bring your digital vision to life? Let's collaborate.
          </motion.p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {isSubmitted ? (
            <motion.div
              className="glass border border-green-500/30 rounded-2xl p-8 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-foreground/70">
                Thanks for reaching out. I'll get back to you soon.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleFormSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <div className="relative">
                  <input
                    id="name"
                    className={`w-full glass border ${errors.name ? 'border-red-500/50' : 'border-white/10'} rounded-lg py-3 px-4 focus:outline-none transition-colors bg-background/30 backdrop-blur-sm`}
                    placeholder="Your name"
                    {...register("name", { 
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters"
                      }
                    })}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
                  )}
                  <motion.div 
                    className="absolute inset-0 rounded-lg pointer-events-none border border-transparent"
                    initial={{ borderColor: "transparent" }}
                    whileFocus={{ 
                      borderColor: ["transparent", "rgba(6, 182, 212, 0.5)", "rgba(139, 92, 246, 0.5)", "rgba(6, 182, 212, 0.5)"],
                      borderWidth: "1px",
                      transition: { 
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: "loop"
                      }
                    }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    className={`w-full glass border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-lg py-3 px-4 focus:outline-none transition-colors bg-background/30 backdrop-blur-sm`}
                    placeholder="your.email@example.com"
                    {...register("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
                  )}
                  <motion.div 
                    className="absolute inset-0 rounded-lg pointer-events-none border border-transparent"
                    initial={{ borderColor: "transparent" }}
                    whileFocus={{ 
                      borderColor: ["transparent", "rgba(6, 182, 212, 0.5)", "rgba(139, 92, 246, 0.5)", "rgba(6, 182, 212, 0.5)"],
                      borderWidth: "1px",
                      transition: { 
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: "loop"
                      }
                    }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    rows={5}
                    className={`w-full glass border ${errors.message ? 'border-red-500/50' : 'border-white/10'} rounded-lg py-3 px-4 focus:outline-none transition-colors resize-none bg-background/30 backdrop-blur-sm`}
                    placeholder="Tell me about your project..."
                    {...register("message", { 
                      required: "Message is required",
                      minLength: {
                        value: 10,
                        message: "Message must be at least 10 characters"
                      }
                    })}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
                  )}
                  <motion.div 
                    className="absolute inset-0 rounded-lg pointer-events-none border border-transparent"
                    initial={{ borderColor: "transparent" }}
                    whileFocus={{ 
                      borderColor: ["transparent", "rgba(6, 182, 212, 0.5)", "rgba(139, 92, 246, 0.5)", "rgba(6, 182, 212, 0.5)"],
                      borderWidth: "1px",
                      transition: { 
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: "loop"
                      }
                    }}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full glass border border-white/10 rounded-lg py-3 px-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 disabled:opacity-50 relative overflow-hidden"
                whileHover={{ y: -2 }}
                whileTap={{ y: 1 }}
              >
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10">
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </span>
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
