"use client";

import React, { useState, useEffect, useRef } from "react";

interface CursorProps {
    size?: number;
}

export const Cursor: React.FC<CursorProps> = ({ size = 60 }) => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const requestRef = useRef<number>(undefined);

    const mousePos = useRef({ x: -size, y: -size });
    const cursorFollowPos = useRef({ x: -size, y: -size });
    const ringFollowPos = useRef({ x: -size, y: -size });

    const [visible, setVisible] = useState(false);
    const [isActive, setIsActive] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const activityTimerRef = useRef<NodeJS.Timeout>(null);

    useEffect(() => {
        // Animation loop for smooth organic follow
        const animate = () => {
            if (!cursorRef.current || !ringRef.current) return;

            // Cursor Physics (Snappy)
            const dX_c = (mousePos.current.x - cursorFollowPos.current.x) * 0.3;
            const dY_c = (mousePos.current.y - cursorFollowPos.current.y) * 0.3;
            cursorFollowPos.current.x += dX_c;
            cursorFollowPos.current.y += dY_c;

            // Ring Physics (Lagging/Fluid)
            const dX_r = (mousePos.current.x - ringFollowPos.current.x) * 0.15;
            const dY_r = (mousePos.current.y - ringFollowPos.current.y) * 0.15;
            ringFollowPos.current.x += dX_r;
            ringFollowPos.current.y += dY_r;

            cursorRef.current.style.transform = `translate(${cursorFollowPos.current.x - size / 2}px, ${cursorFollowPos.current.y - size / 2}px)`;
            ringRef.current.style.transform = `translate(${ringFollowPos.current.x - (size * 1.5) / 2}px, ${ringFollowPos.current.y - (size * 1.5) / 2}px)`;

            requestRef.current = requestAnimationFrame(animate);
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (!visible) setVisible(true);
            mousePos.current = { x: e.clientX, y: e.clientY };

            setIsActive(true);
            if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
            activityTimerRef.current = setTimeout(() => setIsActive(false), 800);
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);
        const handleMouseEnter = () => setVisible(true);
        const handleMouseLeave = () => setVisible(false);

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("mouseup", handleMouseUp);
        document.documentElement.addEventListener("mouseenter", handleMouseEnter);
        document.documentElement.addEventListener("mouseleave", handleMouseLeave);

        document.body.style.cursor = "none";

        requestRef.current = requestAnimationFrame(animate);

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("mouseup", handleMouseUp);
            document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
            document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
            document.body.style.cursor = "auto";
        };
    }, [visible, size]);

    const currentScale = isClicking ? 0.6 : (isActive ? 1 : 0.4);

    return (
        <div className="hidden md:block">
            {/* Primary Inverted Dot */}
            <div
                ref={cursorRef}
                className="fixed pointer-events-none rounded-full bg-white mix-blend-difference z-[9999] transition-opacity duration-300"
                style={{
                    width: size,
                    height: size,
                    opacity: visible ? 1 : 0,
                    scale: currentScale,
                }}
                aria-hidden="true"
            />
            {/* Secondary Lagging Ring */}
            <div
                ref={ringRef}
                className="fixed pointer-events-none rounded-full border border-mustang-red/30 z-[9998] transition-opacity duration-500"
                style={{
                    width: size * 1.5,
                    height: size * 1.5,
                    opacity: visible && isActive ? 1 : 0,
                    scale: isClicking ? 0.8 : 1,
                }}
                aria-hidden="true"
            />
        </div>
    );
};

export default Cursor;
