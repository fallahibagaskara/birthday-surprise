"use client";

import { motion } from "framer-motion";

interface SadScreenProps {
    onRepeat: () => void;
}

export default function SadScreen({ onRepeat }: SadScreenProps) {
    return (
        <div className="screen-container">
            {/* Tear drops */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={`tear-${i}`}
                    style={{
                        position: "fixed",
                        left: `${Math.random() * 100}%`,
                        top: "-20px",
                        fontSize: "1.2rem",
                        pointerEvents: "none",
                        zIndex: 0,
                    }}
                    animate={{
                        y: [0, typeof window !== "undefined" ? window.innerHeight + 40 : 800],
                        opacity: [1, 0.3],
                    }}
                    transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                        ease: "easeIn",
                    }}
                >
                    💧
                </motion.div>
            ))}

            <motion.div
                className="card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{ position: "relative", zIndex: 1 }}
            >
                <motion.div
                    className="cry-anim"
                    style={{ fontSize: "5rem", marginBottom: "1rem" }}
                >
                    😭
                </motion.div>

                <h2
                    className="title-cute"
                    style={{
                        fontSize: "clamp(1.5rem, 4vw, 2rem)",
                        marginBottom: "0.5rem",
                        color: "#42a5f5",
                    }}
                >
                    Oh no...
                </h2>

                <motion.p
                    className="subtitle"
                    style={{ marginBottom: "0.5rem" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Are you sure you don&apos;t want to see it? 🥺
                </motion.p>

                <motion.p
                    className="subtitle"
                    style={{ marginBottom: "2rem", fontStyle: "italic" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    I prepared it with lots of love...
                </motion.p>

                <motion.button
                    className="btn-secondary"
                    onClick={onRepeat}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    Okay, let me reconsider
                </motion.button>
            </motion.div>
        </div>
    );
}
