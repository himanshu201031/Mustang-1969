"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { carData } from "@/data/carData";
import { useRef, useState, useEffect } from "react";
import { useLoading } from "./LoadingProvider";


export default function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Making container longer to lock the user in the frame-by-frame for longer
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const { setProgress, setLoaded } = useLoading();

    // Preload images
    useEffect(() => {
        const frameCount = 240;
        const galleryImages = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"];
        const totalToLoad = frameCount + galleryImages.length;
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        const handleImageLoad = () => {
            loadedCount++;
            const currentProgress = Math.round((loadedCount / totalToLoad) * 100);
            setProgress(currentProgress);

            if (loadedCount === totalToLoad) {
                setImagesLoaded(true);
                setLoaded(true);
            }
        };

        // Preload frames
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            const frameNumber = i.toString().padStart(3, "0");
            img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
            img.onload = handleImageLoad;
            img.onerror = handleImageLoad;
            loadedImages.push(img);
        }

        // Preload gallery images
        galleryImages.forEach(src => {
            const img = new Image();
            img.src = `/img/${src}`;
            img.onload = handleImageLoad;
            img.onerror = handleImageLoad;
        });

        setImages(loadedImages);
    }, [setProgress, setLoaded]);


    const [isScrolling, setIsScrolling] = useState(false);
    const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

    // Sync canvas to scrollYProgress and detect scrolling
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = (progress: number) => {
            const frameIndex = Math.min(
                images.length - 1,
                Math.floor(progress * (images.length - 0.01))
            );

            const img = images[frameIndex];
            if (!img) return;

            const dpr = window.devicePixelRatio || 1;
            const w = window.innerWidth;
            const h = window.innerHeight;

            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.scale(dpr, dpr);

            const iw = img.width;
            const ih = img.height;
            const scale = Math.max(w / iw, h / ih);

            const dx = (w - iw * scale) / 2;
            const dy = (h - ih * scale) / 2;

            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, dx, dy, iw * scale, ih * scale);
        };

        // Initial render
        render(scrollYProgress.get());

        const unsubscribe = scrollYProgress.on("change", () => {
            requestAnimationFrame(() => render(scrollYProgress.get()));

            // Detect scrolling activity
            setIsScrolling(true);
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
            scrollTimeout.current = setTimeout(() => {
                setIsScrolling(false);
            }, 150);
        });

        return () => {
            unsubscribe();
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        };
    }, [imagesLoaded, images, scrollYProgress]);

    // CONTENT ANIMATIONS
    // Combined opacity with scroll detection
    const baseTitleOpacity = useTransform(scrollYProgress, [0, 0.7, 0.9], [1, 1, 0]);
    const titleOpacity = useTransform(baseTitleOpacity, (o) => isScrolling ? 0 : o);
    const titleY = useTransform(scrollYProgress, [0, 0.9], [0, -100]);

    // Hero subtitle fade earlier and also hide on scroll
    const baseSubOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const subOpacity = useTransform(baseSubOpacity, (o) => isScrolling ? 0 : o);

    // Metrics panel opacity
    const metricsOpacity = useTransform(scrollYProgress, () => isScrolling ? 0 : 1);

    // Frame counter / progress bar logic
    const frameTranslate = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="relative h-[600vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* FILM GRAIN / NOISE OVERLAY */}
                <div className="absolute inset-0 z-40 pointer-events-none opacity-[0.03] mix-blend-overlay">
                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <filter id="noiseFilter">
                            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                        </filter>
                        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                    </svg>
                </div>

                {/* PROGRESS BAR */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5 z-50">
                    <motion.div
                        className="h-full bg-mustang-red shadow-[0_0_10px_#C51C24]"
                        style={{ width: frameTranslate }}
                    />
                </div>

                {/* CANVAS LAYER */}
                <motion.div
                    style={{
                        scale: useTransform(scrollYProgress, [0, 1], [1, 1.05]),
                    }}
                    className="absolute inset-0"
                >
                    <canvas
                        ref={canvasRef}
                        className="w-full h-full object-cover pointer-events-none"
                    />
                </motion.div>

                {/* CORNER HUD DATA */}
                <div className="absolute inset-0 z-30 pointer-events-none p-6 flex flex-col justify-between overflow-hidden">
                    <div className="flex justify-between items-start">
                        <motion.div style={{ opacity: metricsOpacity }} className="font-mono text-[8px] text-mustang-red uppercase space-y-1">
                            <div>LOC: 34.0522° N, 118.2437° W</div>
                            <div>SYS: COBRA-JET_v8.init</div>
                        </motion.div>
                        <motion.div style={{ opacity: metricsOpacity }} className="font-mono text-[8px] text-vintage-white/30 text-right uppercase space-y-1">
                            <div>FRM_SEQ: {imagesLoaded ? "240/240" : "LOADING"}</div>
                            <div>DPR: {typeof window !== 'undefined' ? window.devicePixelRatio : 1}</div>
                        </motion.div>
                    </div>
                </div>

                {/* FALLBACK/PRELOAD LAYER */}
                {!imagesLoaded && (
                    <div className="absolute inset-0 bg-black flex items-center justify-center">
                        <div className="text-mustang-red font-anton animate-pulse">LOADING SEQUENCES...</div>
                    </div>
                )}

                {/* LEFT SIDE: PERFORMANCE METRICS */}
                <motion.div
                    style={{ opacity: metricsOpacity }}
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 4.2 }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-12 p-8 z-20 hidden lg:flex"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-8 h-px bg-mustang-red" />
                        <span className="text-mustang-red font-anton text-[10px] tracking-[0.4em] uppercase">Dominance</span>
                    </div>

                    {/* SCANLINE EFFECT FOR STATS */}
                    <motion.div
                        animate={{ y: [0, 400, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 w-full h-24 bg-gradient-to-b from-transparent via-mustang-red/20 to-transparent pointer-events-none"
                    />

                    {/* WHEEL ROTATION CONCEPT INDICATOR */}
                    <div className="absolute -left-16 bottom-0 w-32 h-32 opacity-10 pointer-events-none">
                        <WheelRotation scrollYProgress={scrollYProgress} />
                    </div>

                    {[
                        { label: "HP", value: "335", sub: "COBRA JET" },
                        { label: "LB-FT", value: "440", sub: "TORQUE" },
                        { label: "SEC", value: "5.7", sub: "0-60 MPH" }
                    ].map((stat, i) => (
                        <StatItem key={i} stat={stat} i={i} scrollYProgress={scrollYProgress} />
                    ))}


                    <div className="h-24 w-px bg-gradient-to-b from-mustang-red/40 to-transparent self-center mt-4" />
                </motion.div>

                {/* LEFT MARGIN: CHASSIS IDENTIFIER */}
                <motion.div
                    style={{
                        opacity: useTransform(metricsOpacity, (o) => o * 0.2),
                        y: useTransform(scrollYProgress, [0, 1], ["-40%", "-60%"])
                    }}
                    initial={{ x: -50 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 5 }}
                    className="absolute left-4 top-1/2 hidden xl:block z-0"
                >
                    <span className="[writing-mode:vertical-lr] font-anton text-vintage-white tracking-[1em] text-[10px] uppercase rotate-180">
                        Chassis Spec // 428-CJ-1969
                    </span>
                </motion.div>

                {/* OVERLAY CONTENT */}
                <div className="relative z-10 w-full h-full flex items-center justify-center p-8">
                    <motion.div
                        style={{ opacity: titleOpacity, y: titleY }}
                        className="flex flex-col items-center text-center max-w-4xl"
                    >
                        <motion.span
                            style={{ opacity: subOpacity }}
                            className="text-mustang-red font-anton tracking-[0.4em] mb-4 text-sm md:text-xl"
                        >
                            {carData.hero.subtitle}
                        </motion.span>

                        <h1 className="text-6xl md:text-[10rem] font-anton text-vintage-white leading-none drop-shadow-2xl relative">
                            {carData.hero.title}
                            {/* Sub-label for Title */}
                            <motion.span
                                style={{ opacity: subOpacity }}
                                className="absolute -bottom-12 right-0 font-mono text-[10px] text-mustang-red/40 tracking-[0.5em] hidden md:block"
                            >
                                SPEC: 428 COBRA JET // 7.0L V8
                            </motion.span>
                        </h1>

                        <motion.p
                            style={{ opacity: subOpacity }}
                            className="mt-8 font-roboto-slab text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed italic"
                        >
                            &quot;{carData.hero.description}&quot;
                        </motion.p>
                    </motion.div>
                </div>

                {/* BADGE SIDEWAYS */}
                <motion.div
                    style={{ opacity: metricsOpacity }}
                    initial={{ x: 100 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 4 }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 py-8 px-4 bg-mustang-red/10 backdrop-blur-md"
                >
                    <span className="[writing-mode:vertical-lr] font-anton text-mustang-red tracking-[0.5em] text-xs uppercase">
                        Mach 1 Series
                    </span>
                    <div className="w-px h-16 opacity-0" />
                    <span className="font-anton text-vintage-white text-lg">69</span>
                </motion.div>

                {/* INSTRUCTIONS */}
                <motion.div
                    style={{ opacity: subOpacity }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
                >
                    <div className="text-[10px] uppercase font-anton tracking-widest text-vintage-white/50">Keep Scrolling to Rotate</div>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-[1px] h-10 opacity-0"
                    />
                </motion.div>
            </div>
        </section>
    );
}

function WheelRotation({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 720]);
    return (
        <motion.div
            style={{ rotate }}
            className="w-full h-full border border-dashed border-white rounded-full flex items-center justify-center"
        >
            <div className="w-px h-full bg-white/50" />
            <div className="w-full h-px bg-white/50" />
        </motion.div>
    );
}

function StatItem({ stat, i, scrollYProgress }: { stat: { value: string, label: string, sub: string }, i: number, scrollYProgress: MotionValue<number> }) {
    const opacity = useTransform(scrollYProgress, [0, 0.2 + (i * 0.1)], [1, 0.2]);
    return (
        <div className="flex flex-col">
            <motion.span
                style={{ opacity }}
                className="text-mustang-red font-anton text-4xl leading-none"
            >
                {stat.value}
            </motion.span>
            <span className="text-vintage-white/40 font-anton text-[10px] tracking-[0.3em] uppercase mt-1">
                {stat.label}
            </span>
            <span className="text-vintage-white/20 font-mono text-[8px] uppercase mt-1">
                {stat.sub}
            </span>
        </div>
    );
}

