"use client";

import Navbar from "@/components/Navbar";
import { carData } from "@/data/carData";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import Cursor from "@/components/ui/inverted-cursor";

import Image from "next/image";

export default function ModelsPage() {
    return (
        <>
            <Cursor />
            <main className="bg-black min-h-screen pt-32 pb-24 overflow-hidden">
                <Navbar />

                <div className="max-w-7xl mx-auto px-4">

                    {/* Header with Fade In */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="mb-24 text-center"
                    >
                        <h1 className="text-6xl md:text-9xl font-anton text-vintage-white mb-6 uppercase">
                            The 1969 <span className="text-mustang-red">Stable</span>
                        </h1>
                        <p className="text-xl text-gray-400 font-roboto-slab max-w-2xl mx-auto italic">
                            &quot;A unique combination of raw aggression and refined performance.&quot;
                        </p>
                    </motion.div>

                    {/* Model List with Bidirectional Transitions */}
                    <div className="space-y-48">
                        {carData.models.map((model, i) => (
                            <motion.div
                                key={model.id}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -150 : 150 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: i % 2 === 0 ? -150 : 150 }}
                                transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
                                viewport={{ once: false, amount: 0.2 }} // amount: 0.2 ensures it triggers as soon as 20% is visible/invisible
                                className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}
                            >

                                {/* Image Side with Hover Scale */}
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-full md:w-3/5 relative group"
                                >
                                    <div className="relative aspect-[16/10] rounded-sm shadow-[0_30px_60px_rgba(0,0,0,0.8)] overflow-hidden">
                                        <Image
                                            src={model.image}
                                            alt={model.name}
                                            fill
                                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                            sizes="(max-width: 1024px) 100vw, 60vw"
                                        />
                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-mustang-red/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                                    </div>

                                    {/* Large Index Number behind text/image area */}
                                    <div className={`absolute -top-24 ${i % 2 === 0 ? '-left-16' : '-right-16'} text-[20rem] font-anton text-white/[0.03] select-none pointer-events-none`}>
                                        0{i + 1}
                                    </div>
                                </motion.div>

                                {/* Text Side with Content reveal */}
                                <div className="w-full md:w-2/5 relative z-10">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false }}
                                        transition={{ delay: 0.2, duration: 0.6 }}
                                    >
                                        <h2 className="text-5xl md:text-8xl font-anton text-vintage-white mb-2 tracking-tight group-hover:text-mustang-red transition-colors leading-none">
                                            {model.name}
                                        </h2>
                                        <h3 className="text-xl text-mustang-red font-anton uppercase tracking-[0.3em] mb-10 font-bold flex items-center gap-4">
                                            <span className="w-12 h-[2px] bg-mustang-red animate-pulse" />
                                            {model.tagline}
                                        </h3>
                                        <p className="text-gray-400 font-roboto-slab leading-relaxed mb-12 text-lg pl-8">
                                            {model.desc}
                                        </p>
                                    </motion.div>

                                    {/* Stats Grid with individual reveals */}
                                    <div className="grid grid-cols-3 gap-6">
                                        {[
                                            { label: "ENGINE", val: model.specs.engine },
                                            { label: "POWER", val: model.specs.horsepower },
                                            { label: "0-60", val: model.specs.zeroSixty }
                                        ].map((stat, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: false }}
                                                transition={{ delay: 0.4 + (idx * 0.1) }}
                                                className="text-center md:text-left"
                                            >
                                                <span className="block text-[10px] uppercase text-mustang-red font-anton tracking-widest mb-2 opacity-60">{stat.label}</span>
                                                <span className="block font-anton text-xl md:text-3xl text-vintage-white whitespace-nowrap">{stat.val}</span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <motion.button
                                        whileHover={{
                                            backgroundColor: "rgba(197, 28, 36, 1)",
                                            borderColor: "rgba(197, 28, 36, 1)",
                                            color: "white"
                                        }}
                                        className="mt-16 px-10 py-4 bg-transparent text-vintage-white font-anton text-sm tracking-[0.3em] transition-all uppercase w-full md:w-auto"
                                    >
                                        Inquire Specification
                                    </motion.button>
                                </div>

                            </motion.div>
                        ))}
                    </div>

                </div>

                <Footer />
            </main>
        </>
    );
}
