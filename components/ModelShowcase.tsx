"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { carData } from "@/data/carData";
import Link from "next/link";
import { useRef } from "react";
import { MotionValue } from "framer-motion";

import Image from "next/image";

interface Model {
    id: string;
    name: string;
    tagline: string;
    image: string;
    desc: string;
    specs: { horsepower: string; engine: string; zeroSixty: string };
}

export default function ModelShowcase() {

    const sectionRef = useRef<HTMLElement>(null);
    const featuredModels = carData.models.slice(0, 3);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const titleChars = "THE '69 LINEUP".split("");

    return (
        <section ref={sectionRef} className="relative py-32 px-4 bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Title */}
                <div className="text-center mb-20">
                    <motion.h2
                        className="text-5xl md:text-8xl font-anton text-vintage-white mb-6 overflow-hidden"
                    >
                        {titleChars.map((char, i) => (
                            <motion.span
                                key={i}
                                initial={{ y: 100, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.6, 0.05, 0.01, 0.9] }}
                                className="inline-block"
                                style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </motion.span>
                        ))}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="mt-6 text-gray-500 font-roboto-slab text-lg max-w-2xl mx-auto"
                    >
                        Three legends that defined an era. Each built for a different purpose, all built to dominate.
                    </motion.p>
                </div>

                {/* Model Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {featuredModels.map((model, i) => (
                        <ModelCard key={model.id} model={model} i={i} scrollYProgress={scrollYProgress} />
                    ))}
                </div>


                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <Link href="/models" className="group inline-block relative px-16 py-5 text-vintage-white font-anton text-2xl tracking-widest hover:text-black transition-all duration-300 uppercase overflow-hidden border border-mustang-red/30 hover:border-mustang-red">
                        <motion.span
                            className="absolute inset-0 bg-mustang-red"
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            transition={{ duration: 0.3 }}
                            style={{ originX: 0 }}
                        />
                        <span className="relative z-10">View All Models</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

function ModelCard({ model, i, scrollYProgress }: { model: Model, i: number, scrollYProgress: MotionValue<number> }) {
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="group relative h-[500px] md:h-[600px] overflow-hidden hover:border-mustang-red transition-colors duration-500 rounded-sm border border-white/5"
        >
            {/* Background Image with Parallax Optimized */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
            >
                <Image
                    src={model.image}
                    alt={model.name}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

            {/* Number Badge */}
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + (i * 0.2), duration: 0.5 }}
                className="absolute top-4 right-4 w-12 h-12 md:w-16 md:h-16 rounded-full bg-mustang-red flex items-center justify-center shadow-xl z-20 border-2 border-black"
            >
                <span className="text-xl md:text-2xl font-anton text-black">0{i + 1}</span>
            </motion.div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                <motion.h3
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + (i * 0.2) }}
                    className="text-3xl md:text-4xl font-anton text-mustang-red mb-2 uppercase tracking-tighter"
                >
                    {model.name}
                </motion.h3>

                <motion.p
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + (i * 0.2) }}
                    className="text-sm md:text-lg font-roboto-slab text-vintage-white mb-4 uppercase tracking-[0.2em] font-bold"
                >
                    {model.tagline}
                </motion.p>

                {/* Expandable Details */}
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    whileInView={{ height: 'auto', opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + (i * 0.2) }}
                    className="overflow-hidden"
                >
                    <p className="text-xs md:text-sm text-gray-400 mb-4 line-clamp-2 transition-all">
                        {model.desc}
                    </p>

                    {/* Specs Layer */}
                    <div className="grid grid-cols-3 gap-2 mb-6">
                        {[
                            { l: "HP", v: model.specs.horsepower },
                            { l: "ENG", v: model.specs.engine.split(' ')[0] },
                            { l: "0-60", v: model.specs.zeroSixty }
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center p-2 bg-charcoal/80 border border-white/5 backdrop-blur-sm">
                                <div className="text-[8px] text-mustang-red uppercase font-anton tracking-widest">{stat.l}</div>
                                <div className="text-[10px] md:text-xs font-anton text-vintage-white">{stat.v}</div>
                            </div>
                        ))}
                    </div>

                    <Link href="/models" className="inline-flex items-center gap-2 text-mustang-red hover:text-white transition-all font-anton text-xs tracking-widest uppercase group-inner">
                        Full Dossier
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </motion.div>
            </div>
        </motion.div>
    );
}

