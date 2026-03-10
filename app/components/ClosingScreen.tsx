"use client";

import { motion } from "framer-motion";

export default function ClosingScreen() {
    return (
        <div className="screen-container" style={{ overflow: "hidden" }}>
            {/* Background sparkles */}
            {[...Array(15)].map((_, i) => (
                <motion.span
                    key={i}
                    style={{
                        position: "fixed",
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        fontSize: `${0.8 + Math.random() * 1}rem`,
                        pointerEvents: "none",
                        zIndex: 0,
                    }}
                    animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1.3, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 2.5 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                    }}
                >
                    {["💖", "✨", "🌸", "💕", "⭐", "🎀"][i % 6]}
                </motion.span>
            ))}

            <motion.div
                className="card"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, type: "spring" }}
                style={{
                    position: "relative",
                    zIndex: 1,
                    background: "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(252,228,236,0.9))",
                }}
            >
                <motion.div
                    style={{ fontSize: "4rem", marginBottom: "1.5rem" }}
                    animate={{
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    💝
                </motion.div>

                <motion.h2
                    className="title-cute"
                    style={{
                        fontSize: "clamp(1.4rem, 4vw, 1.8rem)",
                        marginBottom: "1rem",
                        lineHeight: 1.5,
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    Your Boyfriend
                </motion.h2>

                <motion.h1
                    className="title-cute"
                    style={{
                        fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
                        marginBottom: "1rem",
                        color: "var(--pink-dark)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    Fallahi Bagaskara
                </motion.h1>

                <motion.div
                    style={{
                        width: "60px",
                        height: "3px",
                        background: "linear-gradient(90deg, var(--pink), var(--blue))",
                        borderRadius: "2px",
                        margin: "1.5rem auto",
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                />

                <motion.p
                    style={{
                        fontSize: "clamp(1rem, 3vw, 1.2rem)",
                        color: "var(--text-light)",
                        lineHeight: 1.8,
                        fontStyle: "italic",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                >
                    Love u, Bub!
                </motion.p>

                <motion.div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "0.5rem",
                        marginTop: "2rem",
                        fontSize: "1.5rem",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 }}
                >
                    {["🌹", "💐", "🌷", "🌸", "🌺"].map((emoji, i) => (
                        <motion.span
                            key={i}
                            animate={{
                                y: [0, -8, 0],
                                rotate: [0, 10, -10, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.3,
                            }}
                        >
                            {emoji}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.button
                    className="btn-outline"
                    style={{ marginTop: "3rem", padding: "0.5rem 2rem" }}
                    onClick={() => window.location.reload()}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Restart 💕
                </motion.button>
            </motion.div>
        </div>
    );
}
