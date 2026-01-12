"use client";

import { motion } from "framer-motion";
import { carData } from "@/data/carData";
import { useRef } from "react";

export default function EngineeringSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="py-32 bg-black relative overflow-hidden">
            {/* Removed background decoration line */}

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

                    {/* Engineering Schematic / Visual Decoration */}
                    <div className="relative order-2 lg:order-1">
                        <div className="aspect-square w-full max-w-md mx-auto relative flex items-center justify-center">
                            {/* Rotating Rings */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 border border-dashed border-mustang-red/10 rounded-full"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-8 rounded-full"
                            />

                            {/* Central Icon / Title */}
                            <div className="text-center">
                                <h4 className="font-anton text-mustang-red text-6xl leading-none">Mach 1</h4>
                                <p className="font-anton text-vintage-white text-xl tracking-[0.2em] mt-2">1969</p>
                            </div>

                            {/* Feature Callouts - Responsive Positioning */}
                            {[
                                { x: -70, y: -70, text: "Ram Air", mobile: true },
                                { x: 90, y: -30, text: "Traction-Lok", mobile: true },
                                { x: -40, y: 120, text: "Comp. Susp.", mobile: true },
                                { x: 100, y: 80, text: "Shaker Hood", mobile: true }
                            ].map((callout, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5 + (i * 0.2) }}
                                    viewport={{ once: true }}
                                    className="absolute p-1.5 bg-charcoal/80 backdrop-blur-sm border border-mustang-red/20 text-[8px] md:text-[10px] font-anton text-mustang-red whitespace-nowrap z-20"
                                    style={{
                                        left: `50%`,
                                        top: `50%`,
                                        transform: `translate(${callout.x}px, ${callout.y}px)`
                                    }}
                                >
                                    {callout.text}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Engineering Text */}
                    <div className="order-1 lg:order-2">
                        <motion.h2
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-8xl font-anton text-vintage-white mb-8"
                        >
                            {carData.engineering.title}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-xl text-mustang-red font-anton tracking-[0.4em] uppercase mb-12 animate-pulse"
                        >
                            Status: Breathing.
                        </motion.p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { label: "Displacement", value: "7.0 Liters (428 CID)" },
                                { label: "Compression", value: "10.6 : 1 Ratio" },
                                { label: "Horsepower", value: "335 HP @ 5200 RPM" },
                                { label: "Max Torque", value: "440 lb-ft @ 3400 RPM" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    viewport={{ once: true }}
                                    className="p-6 bg-white/[0.02] border border-white/5 hover:border-mustang-red/30 group transition-all"
                                >
                                    <span className="block text-[10px] font-anton text-mustang-red group-hover:text-white transition-colors mb-2 uppercase tracking-widest">{stat.label}</span>
                                    <span className="block text-xl font-anton text-vintage-white transition-colors uppercase leading-none">{stat.value}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
