"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-4 md:py-6 flex justify-between items-center mix-blend-difference transition-all duration-300"
        >
            <Link
                href="/"
                onClick={(e) => {
                    if (window.location.pathname === "/") {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                }}
                className="text-2xl md:text-3xl font-anton tracking-widest text-vintage-white uppercase drop-shadow-md"
            >
                MUSTANG <span className="text-mustang-red">1969</span>
            </Link>

            <div className="flex gap-2 md:gap-6 items-center">
                <Link href="/models" className="px-1 md:px-2 py-2 font-roboto-slab text-vintage-white hover:text-mustang-red transition-colors font-bold uppercase tracking-wider text-[10px] md:text-sm">
                    MODELS
                </Link>
                <Link href="/heritage" className="px-1 md:px-2 py-2 font-roboto-slab text-vintage-white hover:text-mustang-red transition-colors font-bold uppercase tracking-wider text-[10px] md:text-sm">
                    HERITAGE
                </Link>
                <button className="group relative px-6 py-2 overflow-hidden flex items-center gap-3 hover:text-white transition-colors duration-300">
                    <div className="absolute inset-0 w-0 bg-mustang-red transition-all duration-[250ms] ease-out group-hover:w-full"></div>

                    {/* Animated Pulse Dot */}
                    <div className="relative">
                        <div className="w-2 h-2 rounded-full bg-mustang-red" />
                        <div className="absolute inset-0 w-2 h-2 rounded-full bg-mustang-red animate-ping" />
                    </div>

                    <span className="relative font-roboto-slab font-bold tracking-widest text-[8px] md:text-xs uppercase z-10">
                        Drive History
                    </span>

                    {/* Key Icon SVG */}
                    <svg className="relative z-10 w-3 h-3 md:w-4 md:h-4 fill-current transform group-hover:rotate-12 transition-transform" viewBox="0 0 24 24">
                        <path d="M7 10C5.9 10 5 10.9 5 12S5.9 14 7 14 9 13.1 9 12 8.1 10 7 10M19 12C19 12.6 18.6 13 18 13H15V15H13V13H11.2C10.6 14.2 9.4 15 8 15C6.3 15 5 13.7 5 12S6.3 9 8 9C9.4 9 10.6 9.8 11.2 11H18C18.6 11 19 11.4 19 12M18 11H11.2C10.8 10.1 10.1 9.4 9.1 9.1C8.8 8.4 8.2 7.8 7.5 7.4C7.1 7.1 6.6 7 6 7C4.3 7 3 8.3 3 10V14C3 15.7 4.3 17 6 17C6.6 17 7.1 16.9 7.5 16.6C8.2 16.2 8.8 15.6 9.1 14.9C10.1 14.6 10.8 13.9 11.2 13H13V15H15V13H18C19.1 13 20 12.1 20 11S19.1 9 18 9V11Z" />
                    </svg>
                </button>
            </div>
        </motion.nav>
    );
}
