"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import ReactorKnob from "@/components/ui/control-knob";

const statusMessages = [
    "Initializing Ignition Sequence...",
    "Checking Fuel Injection Systems...",
    "Calibrating V8 Displacement...",
    "Syncing 428 Cobra Jet Timing...",
    "Measuring Rear Axle Torque...",
    "Stabilizing Reactor Core...",
    "Ignition Sequence Ready."
];

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(false);
    const [statusIndex, setStatusIndex] = useState(0);
    const [progress, setProgress] = useState(0);


    useEffect(() => {
        // Skip preloader if already seen in this session
        if (sessionStorage.getItem("mustang_preloaded")) {
            return;
        }

        const timer = setTimeout(() => setIsLoading(true), 0);



        const interval = setInterval(() => {
            setStatusIndex((prev) => (prev < statusMessages.length - 1 ? prev + 1 : prev));
        }, 800);

        // Progress simulation
        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    sessionStorage.setItem("mustang_preloaded", "true");
                    setTimeout(() => setIsLoading(false), 800);
                    return 100;
                }
                return prev + 1;
            });
        }, 40);

        return () => {
            clearInterval(interval);
            clearInterval(progressInterval);
            if (timer) clearTimeout(timer);
        };
    }, []);


    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
                    exit={{
                        opacity: 0,
                        transition: { duration: 1, ease: "easeInOut" }
                    }}
                >
                    {/* CENTER: THE CONTROL KNOB */}
                    <div className="flex flex-col items-center z-10">
                        <div className="scale-75 md:scale-110 mb-12">
                            <ReactorKnob isAutoRotating={isLoading} />
                        </div>

                        {/* Status Text Area */}
                        <div className="text-center h-8">
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={statusIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="font-anton text-[10px] md:text-sm text-mustang-red tracking-[0.4em] uppercase"
                                >
                                    {statusMessages[statusIndex]}
                                </motion.p>
                            </AnimatePresence>
                        </div>

                        {/* Minimal Progress Bar */}
                        <div className="w-48 md:w-64 h-[1px] bg-white/10 mt-8 relative overflow-hidden">
                            <motion.div
                                className="absolute inset-0 bg-mustang-red shadow-[0_0_10px_#C51C24]"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: progress / 100 }}
                                style={{ originX: 0 }}
                            />
                        </div>
                        <div className="mt-2 font-mono text-[8px] text-white/40 tracking-widest uppercase">
                            Sequence Progress: {progress}%
                        </div>
                    </div>

                    {/* BACKGROUND TEXT */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 0.03, scale: 1 }}
                            transition={{ duration: 2 }}
                            className="font-anton text-[30vw] text-white select-none whitespace-nowrap"
                        >
                            1969
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );



}
