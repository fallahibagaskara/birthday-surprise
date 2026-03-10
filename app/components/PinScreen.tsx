"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PinScreenProps {
    onSuccess: () => void;
}

const CORRECT_PIN = "180303";

export default function PinScreen({ onSuccess }: PinScreenProps) {
    const [pin, setPin] = useState<string[]>(["", "", "", "", "", ""]);
    const [error, setError] = useState(false);
    const [shaking, setShaking] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;

        const newPin = [...pin];
        newPin[index] = value.slice(-1);
        setPin(newPin);
        setError(false);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !pin[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
        if (e.key === "Enter") {
            handleSubmit();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        const newPin = [...pin];
        for (let i = 0; i < pasted.length; i++) {
            newPin[i] = pasted[i];
        }
        setPin(newPin);
        if (pasted.length > 0) {
            inputRefs.current[Math.min(pasted.length, 5)]?.focus();
        }
    };

    const handleSubmit = () => {
        const enteredPin = pin.join("");
        if (enteredPin.length < 6) {
            setError(true);
            setShaking(true);
            setTimeout(() => setShaking(false), 500);
            return;
        }
        if (enteredPin === CORRECT_PIN) {
            onSuccess();
        } else {
            setError(true);
            setShaking(true);
            setTimeout(() => setShaking(false), 500);
            setPin(["", "", "", "", "", ""]);
            setTimeout(() => inputRefs.current[0]?.focus(), 600);
        }
    };

    return (
        <div className="screen-container">
            <motion.div
                className="card"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}
                >
                    🔒
                </motion.div>

                <motion.h2
                    className="title-cute"
                    style={{ fontSize: "1.8rem", marginBottom: "0.25rem" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Secret Code
                </motion.h2>

                <motion.p
                    className="subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    Enter the 6-digit PIN to unlock your surprise 💝
                </motion.p>

                <div className={`pin-wrapper ${shaking ? "shake" : ""}`}>
                    {pin.map((digit, index) => (
                        <motion.input
                            key={index}
                            ref={(el) => { inputRefs.current[index] = el; }}
                            type="password"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            onPaste={index === 0 ? handlePaste : undefined}
                            className="pin-input"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + index * 0.08 }}
                        />
                    ))}
                </div>

                <AnimatePresence>
                    {error && (
                        <motion.div
                            className="error-alert"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                        >
                            ❌ Wrong PIN! Try again~
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    className="btn-primary"
                    onClick={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ marginTop: "1.5rem" }}
                >
                    Unlock 💖
                </motion.button>
            </motion.div>

            {/* Floating decorations */}
            {[...Array(6)].map((_, i) => (
                <motion.span
                    key={i}
                    className="floating-heart"
                    style={{
                        left: `${10 + i * 15}%`,
                        bottom: "-20px",
                        animationDuration: `${4 + i * 1.5}s`,
                        animationDelay: `${i * 0.8}s`,
                        fontSize: `${1 + ((i * 29) % 80) / 100}rem`,
                    }}
                >
                    {["💕", "✨", "🌸", "💗", "⭐", "🎀"][i]}
                </motion.span>
            ))}
        </div>
    );
}
