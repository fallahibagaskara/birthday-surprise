"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TypographyAnimationProps {
    onComplete: () => void;
}

const words = ["Happy", "Birthday", "To", "Cindy❤️"];

export default function TypographyAnimation({ onComplete }: TypographyAnimationProps) {
    const [currentWord, setCurrentWord] = useState(0);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        if (currentWord < words.length) {
            const timer = setTimeout(() => {
                setCurrentWord((prev) => prev + 1);
            }, 2500);
            return () => clearTimeout(timer);
        } else {
            const timer = setTimeout(() => {
                setShowAll(true);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [currentWord]);

    useEffect(() => {
        if (showAll) {
            const timer = setTimeout(() => {
                onComplete();
            }, 2500);
            return () => clearTimeout(timer);
        }
    }, [showAll, onComplete]);

    return (
        <div className="screen-container" style={{ overflow: "hidden" }}>
            {/* Sparkle background */}
            {[...Array(20)].map((_, i) => (
                <motion.span
                    key={`sparkle-${i}`}
                    style={{
                        position: "fixed",
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        fontSize: `${0.6 + Math.random() * 1}rem`,
                        pointerEvents: "none",
                    }}
                    animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1.2, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                    }}
                >
                    {["✨", "💖", "⭐", "🌸", "💕", "🎀"][i % 6]}
                </motion.span>
            ))}

            <AnimatePresence mode="wait">
                {!showAll && currentWord < words.length && (
                    <motion.h1
                        key={currentWord}
                        className="title-cute"
                        style={{
                            fontSize: "clamp(3rem, 10vw, 6rem)",
                            margin: 0,
                            textShadow: "0 4px 20px rgba(233, 30, 144, 0.3)",
                        }}
                        initial={{ opacity: 0, scale: 0.3, rotate: -10, y: 50 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 1.5, y: -80 }}
                        transition={{
                            duration: 0.7,
                            type: "spring",
                            stiffness: 150,
                            damping: 12,
                        }}
                    >
                        {words[currentWord]}
                    </motion.h1>
                )}
            </AnimatePresence>

            {showAll && (
                <motion.div
                    style={{ textAlign: "center" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {words.map((word, i) => (
                        <motion.div
                            key={word}
                            className="title-cute"
                            style={{
                                fontSize: i === 3 ? "clamp(2.5rem, 8vw, 5rem)" : "clamp(1.8rem, 5vw, 3.5rem)",
                                lineHeight: 1.3,
                                textShadow: "0 2px 15px rgba(233, 30, 144, 0.2)",
                            }}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.2, duration: 0.5 }}
                        >
                            {word}
                        </motion.div>
                    ))}
                </motion.div>
            )}

            {/* Floating hearts from bottom */}
            {[...Array(8)].map((_, i) => (
                <motion.span
                    key={`heart-${i}`}
                    className="floating-heart"
                    style={{
                        left: `${5 + i * 12}%`,
                        bottom: "-30px",
                        animationDuration: `${3 + i * 1.2}s`,
                        animationDelay: `${i * 0.5}s`,
                        fontSize: `${1 + Math.random()}rem`,
                    }}
                >
                    {["💗", "💕", "🌸", "💖", "✨", "🎀", "💝", "💞"][i]}
                </motion.span>
            ))}
        </div>
    );
}
