"use client";

import { motion } from "framer-motion";

interface PromptScreenProps {
    onYes: () => void;
    onNo: () => void;
}

export default function PromptScreen({ onYes, onNo }: PromptScreenProps) {
    return (
        <div className="screen-container">
            <motion.div
                className="card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
            >
                <motion.div
                    style={{ fontSize: "4rem", marginBottom: "1rem" }}
                    animate={{
                        rotate: [0, -10, 10, -10, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                >
                    🤔
                </motion.div>

                <h2
                    className="title-cute"
                    style={{
                        fontSize: "clamp(1.5rem, 4vw, 2rem)",
                        marginBottom: "0.5rem",
                    }}
                >
                    Wait a moment...
                </h2>

                <p className="subtitle" style={{ marginBottom: "2rem" }}>
                    Do you want to continue and see your special surprise? 🎁
                </p>

                <div
                    style={{
                        display: "flex",
                        gap: "1rem",
                        justifyContent: "center",
                        flexWrap: "wrap",
                    }}
                >
                    <motion.button
                        className="btn-primary"
                        onClick={onYes}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Yes, show me! 🥰
                    </motion.button>

                    <motion.button
                        className="btn-outline"
                        onClick={onNo}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        No, maybe later 😢
                    </motion.button>
                </div>
            </motion.div>

            {[...Array(5)].map((_, i) => (
                <motion.span
                    key={i}
                    className="floating-heart"
                    style={{
                        left: `${10 + i * 18}%`,
                        bottom: "-20px",
                        animationDuration: `${5 + i * 1.5}s`,
                        animationDelay: `${i * 1}s`,
                        fontSize: `${1 + Math.random() * 0.5}rem`,
                    }}
                >
                    {["🎁", "💝", "🌸", "✨", "🎀"][i]}
                </motion.span>
            ))}
        </div>
    );
}
