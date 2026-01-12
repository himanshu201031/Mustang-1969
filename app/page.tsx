"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Preloader from "@/components/Preloader";

// Dynamic imports for improved bundle split & performance
const EngineeringSection = dynamic(() => import("@/components/EngineeringSection"), { ssr: false });
const HistorySection = dynamic(() => import("@/components/HistorySection"), { ssr: false });
const ModelShowcase = dynamic(() => import("@/components/ModelShowcase"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const Cursor = dynamic(() => import("@/components/ui/inverted-cursor"), { ssr: false });

export default function Home() {
  return (
    <>
      <Cursor />
      <Preloader />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: typeof window !== "undefined" && sessionStorage.getItem("mustang_preloaded") ? 0 : 3.8
        }}
        className="bg-black min-h-screen" // Main bg change to black
      >
        <Navbar />

        {/* 1. Hero with LOCKED frame-by-frame (600vh height) */}
        <Hero />

        {/* 2. Engineering Schema Section - Background is now Black, Lines removed */}
        <EngineeringSection />

        {/* 3. History Narrative Section - Background is now Black, Lines removed, Text color inverted */}
        <HistorySection />

        {/* 4. Model Grid Showcase - Background is Black */}
        <ModelShowcase />

        <Footer />
      </motion.main>
    </>
  );
}
