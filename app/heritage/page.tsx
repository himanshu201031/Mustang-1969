"use client";

import Navbar from "@/components/Navbar";
import { motion, useScroll, useTransform } from "framer-motion";
import Footer from "@/components/Footer";
import Cursor from "@/components/ui/inverted-cursor";
import { useRef } from "react";
import Image from "next/image";

export default function HeritagePage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();

    const timeline = [
        {
            year: "1964",
            title: "The Birth of a Pony",
            event: "The world's first 'Pony Car' is introduced at the NYC World's Fair, selling 22,000 units on the first day.",
            img: "/img/1.jpg"
        },
        {
            year: "1967",
            title: "The Aggressive Shift",
            event: "Redesign adds more length and aggressive wide-mouth grille, making room for big-block V8 power.",
            img: "/img/2.jpg"
        },
        {
            year: "1969",
            title: "The Golden Era",
            event: "The pinnacle year for performance. Introduction of the Boss 302, Mach 1, and the massive Boss 429.",
            img: "/img/4.jpg"
        },
        {
            year: "1971",
            title: "Maximum Muscle",
            event: "Mustang grows to its largest size ever. The last year of the high-compression muscle engines.",
            img: "/img/3.jpg"
        },
        {
            year: "2024",
            title: "Legacy Continued",
            event: "The S650 generation is born. Dark Horse continues the V8 naturally aspirated legacy.",
            img: "/img/5.jpg"
        }
    ];

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    return (
        <>
            <Cursor />
            <main className="bg-black min-h-screen text-vintage-white overflow-hidden" ref={containerRef}>
                <Navbar />

                {/* Enhanced Hero Section */}
                <section className="h-screen flex items-center justify-center relative overflow-hidden">
                    <motion.div
                        style={{ y: backgroundY }}
                        className="absolute inset-0 z-0"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />
                        <div className="w-full h-full relative opacity-40 grayscale scale-110">
                            <Image
                                src="/img/6.jpg"
                                alt="Heritage Background"
                                fill
                                priority
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    <div className="relative z-20 text-center px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                        >
                            <h1 className="text-7xl md:text-[15rem] font-anton text-mustang-red leading-none drop-shadow-[0_10px_30px_rgba(197,28,36,0.5)]">
                                HERITAGE
                            </h1>
                            <p className="font-anton tracking-[1em] text-xl md:text-3xl mt-4 text-vintage-white opacity-80">STAINLESS LEGACY</p>
                        </motion.div>
                    </div>

                    {/* Floating background text */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02]">
                        <h2 className="text-[40vw] font-anton select-none">1969</h2>
                    </div>
                </section>

                {/* Enhanced Timeline Section */}
                <section className="py-48 max-w-7xl mx-auto px-4 relative">
                    <div className="space-y-64 relative">
                        {/* Animated Center Line with Gradient */}
                        <motion.div
                            style={{ scaleY: scrollYProgress }}
                            className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-mustang-red via-vintage-white to-mustang-red -translate-x-1/2 hidden md:block origin-top z-0"
                        />

                        {timeline.map((item, i) => (
                            <div key={i} className="relative z-10">
                                <motion.div
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
                                    className={`flex flex-col md:flex-row items-center gap-16 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                                >
                                    {/* Content Side */}
                                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                        <motion.span
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            className="inline-block px-4 py-1 bg-mustang-red text-black font-anton text-xl mb-4"
                                        >
                                            {item.year}
                                        </motion.span>
                                        <h2 className="text-4xl md:text-6xl font-anton text-vintage-white mb-6 uppercase leading-tight">
                                            {item.title}
                                        </h2>
                                        <p className="text-xl font-roboto-slab text-gray-500 max-w-xl inline-block">
                                            {item.event}
                                        </p>
                                    </div>

                                    {/* Central Pulse Point */}
                                    <div className="relative hidden md:flex items-center justify-center shrink-0">
                                        <motion.div
                                            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                                            transition={{ repeat: Infinity, duration: 3 }}
                                            className="absolute w-12 h-12 rounded-full bg-mustang-red blur-xl"
                                        />
                                        <div className="w-4 h-4 rounded-full bg-mustang-red shadow-[0_0_20px_#C51C24] z-10" />
                                    </div>

                                    {/* Image Side */}
                                    <div className="flex-1 w-full relative">
                                        <motion.div
                                            whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                                            className="aspect-video w-full relative group rounded-sm shadow-2xl overflow-hidden"
                                        >
                                            <Image
                                                src={item.img}
                                                alt={item.title}
                                                fill
                                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                            />
                                        </motion.div>
                                        <div className={`absolute -bottom-8 ${i % 2 === 0 ? '-right-8' : '-left-8'} text-7xl font-anton text-white/[0.05] italic`}>
                                            PHASE {i + 1}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* End Quote with animated stroke */}
                <section className="py-48 text-center bg-gradient-to-t from-mustang-red/10 to-transparent">
                    <motion.h3
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-4xl md:text-7xl font-anton italic text-vintage-white tracking-widest max-w-5xl mx-auto px-4"
                    >
                        &quot;YOU DON&apos;T JUST DRIVE A MUSTANG. YOU INHERIT A LEGEND.&quot;
                    </motion.h3>

                </section>

                <Footer />
            </main>
        </>
    );
}
