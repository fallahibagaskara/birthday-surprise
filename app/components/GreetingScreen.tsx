"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface GreetingScreenProps {
    onContinue: () => void;
}

const confettiColors = [
    "#f48fb1", "#e91e90", "#90caf9", "#42a5f5",
    "#ffab91", "#ffd54f", "#ce93d8", "#80cbc4",
];

export default function GreetingScreen({ onContinue }: GreetingScreenProps) {
    const [confetti, setConfetti] = useState<Array<{
        id: number;
        x: number;
        color: string;
        size: number;
        delay: number;
        duration: number;
    }>>([]);

    useEffect(() => {
        const particles = Array.from({ length: 40 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            size: 6 + Math.random() * 10,
            delay: Math.random() * 3,
            duration: 3 + Math.random() * 4,
        }));
        setConfetti(particles);
    }, []);

    return (
        <div className="screen-container" style={{ overflow: "hidden" }}>
            {/* Confetti */}
            {confetti.map((c) => (
                <motion.div
                    key={c.id}
                    style={{
                        position: "fixed",
                        left: `${c.x}%`,
                        top: "-20px",
                        width: `${c.size}px`,
                        height: `${c.size}px`,
                        backgroundColor: c.color,
                        borderRadius: c.id % 3 === 0 ? "50%" : "2px",
                        pointerEvents: "none",
                        zIndex: 0,
                    }}
                    animate={{
                        y: [0, typeof window !== "undefined" ? window.innerHeight + 40 : 800],
                        rotate: [0, 720],
                        opacity: [1, 0],
                    }}
                    transition={{
                        duration: c.duration,
                        repeat: Infinity,
                        delay: c.delay,
                        ease: "easeIn",
                    }}
                />
            ))}

            <motion.div
                style={{
                    textAlign: "center",
                    position: "relative",
                    zIndex: 1,
                    padding: "1rem",
                }}
            >
                {/* Cake */}
                <motion.div
                    style={{ fontSize: "clamp(4rem, 12vw, 7rem)", marginBottom: "1rem" }}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 150, damping: 10 }}
                >
                    🎂
                </motion.div>

                {/* Main text */}
                <motion.h1
                    className="title-cute"
                    style={{
                        fontSize: "clamp(2.5rem, 8vw, 5rem)",
                        marginBottom: "0.5rem",
                        textShadow: "0 4px 20px rgba(233, 30, 144, 0.3)",
                    }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Happy 23rd
                </motion.h1>

                <motion.h1
                    className="title-cute"
                    style={{
                        fontSize: "clamp(2.5rem, 8vw, 5rem)",
                        marginBottom: "1rem",
                        textShadow: "0 4px 20px rgba(233, 30, 144, 0.3)",
                    }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    Birthday! 🎉
                </motion.h1>

                <motion.p
                    style={{
                        fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
                        color: "var(--text-light)",
                        marginBottom: "2rem",
                        lineHeight: 1.6,
                        maxWidth: "600px",
                        margin: "0 auto 2rem auto",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                >
                    To my dearest Cindy, Happy 23rd! Looking back at all our photos, I realized that my favorite place in the world isn&apos;t a location—it&apos;s just wherever you are. You make the mundane things feel like an adventure. At 23, the world is yours to take, and I&apos;ll be right behind you (probably holding your snacks) cheering the loudest. You are my home, my heart, and my greatest blessing. Stay wonderful, and let&apos;s create a million more memories together. 💕
                </motion.p>

                {/* Emoji row */}
                <motion.div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "1rem",
                        marginBottom: "2rem",
                        fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                >
                    {["🎈", "🎁", "🥳", "🎊", "🎀"].map((emoji, i) => (
                        <motion.span
                            key={i}
                            animate={{
                                y: [0, -12, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        >
                            {emoji}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.button
                    className="btn-primary"
                    onClick={onContinue}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ fontSize: "1.1rem", padding: "1rem 2.5rem" }}
                >
                    See our memories 📸
                </motion.button>
            </motion.div>
        </div>
    );
}
