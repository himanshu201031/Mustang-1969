"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { carData } from "@/data/carData";
import Image from "next/image";

export default function HistorySection() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const isInView = useInView(titleRef, { once: true, amount: 0.3 });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    return (
        <section
            ref={sectionRef}
            className="relative py-20 md:py-32 overflow-hidden bg-black"
        >
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
                {/* Text Side */}
                <div>
                    <h2
                        ref={titleRef}
                        className="text-6xl md:text-8xl font-anton mb-8 text-vintage-white leading-[0.9] overflow-hidden"
                    >
                        {carData.history.title.split(" ").map((word: string, i: number) => (
                            <span key={i} className="inline-block overflow-hidden mr-4">
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={isInView ? { y: 0 } : {}}
                                    transition={{
                                        duration: 0.8,
                                        delay: i * 0.2,
                                        ease: [0.6, 0.05, 0.01, 0.9],
                                    }}
                                    className="inline-block"
                                >
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </h2>

                    <div className="space-y-6 font-roboto-slab text-lg md:text-xl leading-relaxed text-gray-400 pl-8 border-l-2 border-mustang-red/20">
                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="relative"
                        >
                            {carData.history.text1}
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="relative text-vintage-white"
                        >
                            {carData.history.text2}
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="mt-8 p-6 bg-white/[0.03] backdrop-blur-sm border border-white/5"
                    >
                        <p className="text-sm italic text-gray-500 font-roboto-slab leading-relaxed">
                            &quot;The 1969 redesign transformed the Mustang from a sporty compact into a true muscle car icon.&quot;
                        </p>
                    </motion.div>
                </div>

                {/* Image Side - Optimized Next.js Image */}
                <div className="relative h-[400px] md:h-[600px] w-full">
                    {/* Image 1 - Detail Shot */}
                    <motion.div
                        className="absolute top-0 right-0 w-3/4 h-3/5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transform rotate-3 overflow-hidden rounded-sm"
                        style={{
                            y: useTransform(scrollYProgress, [0, 1], [0, -50])
                        }}
                        initial={{ opacity: 0, x: 100, rotate: 10 }}
                        whileInView={{ opacity: 1, x: 0, rotate: 3 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        whileHover={{ scale: 1.05, rotate: 0, transition: { duration: 0.3 } }}
                    >
                        <Image
                            src="/img/2.jpg"
                            alt="Mustang Detail"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </motion.div>

                    {/* Image 2 - Action/Rear Shot */}
                    <motion.div
                        className="absolute bottom-0 left-0 w-3/4 h-3/5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transform -rotate-2 z-10 overflow-hidden rounded-sm"
                        style={{
                            y: useTransform(scrollYProgress, [0, 1], [0, 50])
                        }}
                        initial={{ opacity: 0, x: -100, rotate: -10 }}
                        whileInView={{ opacity: 1, x: 0, rotate: -2 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        whileHover={{ scale: 1.05, rotate: 0, transition: { duration: 0.3 } }}
                    >
                        <Image
                            src="/img/3.jpg"
                            alt="Mustang Performance"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </motion.div>

                    {/* Decorative Year Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-mustang-red flex items-center justify-center shadow-2xl border-4 border-black">
                            <span className="text-4xl md:text-5xl font-anton text-black">69</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
