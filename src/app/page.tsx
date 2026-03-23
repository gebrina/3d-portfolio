"use client";

import HeroSection from "../components/hero/hero-section";
import BentoGrid from "../components/about/bento-grid";
import HorizontalScroll from "../components/work/horizontal-scroll";
import ContactForm from "../components/contact/contact-form";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Hero Section */}
      <HeroSection />
      
      {/* About Section */}
      <BentoGrid />
      
      {/* Work Section */}
      <HorizontalScroll />
      
      {/* Contact Section */}
      <ContactForm />
      
      {/* Page Transition Container */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
    </main>
  );
}
