"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface GalleryPageProps {
    pageNumber: number;
    totalPages: number;
    photos: string[];
    onNext: () => void;
    onPrev?: () => void;
}

export default function GalleryPage({
    pageNumber,
    totalPages,
    photos,
    onNext,
    onPrev,
}: GalleryPageProps) {
    return (
        <div className="screen-container" style={{ padding: "2rem 1rem" }}>
            <motion.div
                style={{ width: "100%", maxWidth: "900px" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Header */}
                <motion.div
                    style={{ textAlign: "center", marginBottom: "2rem" }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2
                        className="title-cute"
                        style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", marginBottom: "0.25rem" }}
                    >
                        {pageNumber === 3 ? "Beautiful Girl 💕" : pageNumber === 2 ? "Cute Girl 💕" : "Our Memories 💕"}
                    </h2>
                    <p className="subtitle" style={{ fontSize: "0.9rem" }}>
                        Page {pageNumber} of {totalPages}
                    </p>
                </motion.div>

                {/* Photos Grid */}
                <div className="gallery-grid">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={`${pageNumber}-${index}`}
                            className="photo-frame"
                            initial={{
                                opacity: 0,
                                y: 60,
                                rotate: index % 2 === 0 ? -5 : 5,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                rotate: 0,
                                scale: 1,
                            }}
                            transition={{
                                delay: 0.2 + index * 0.2,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100,
                            }}
                            whileHover={{
                                scale: 1.03,
                                rotate: index % 2 === 0 ? 2 : -2,
                            }}
                        >
                            <Image
                                src={photo}
                                alt={`Memory ${(pageNumber - 1) * 3 + index + 1}`}
                                width={400}
                                height={500}
                                unoptimized={true}
                                style={{
                                    width: "100%",
                                    height: "auto",
                                    borderRadius: "8px",
                                    aspectRatio: "4/5",
                                    objectFit: "cover",
                                }}
                            />
                            <motion.div
                                style={{
                                    padding: "0.5rem 0 0.25rem",
                                    textAlign: "center",
                                    fontSize: "0.8rem",
                                    color: "var(--text-light)",
                                    fontStyle: "italic",
                                }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 + index * 0.2 }}
                            >
                                💗
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Page dots */}
                <div className="page-dots">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <div
                            key={i}
                            className={`page-dot ${i + 1 === pageNumber ? "active" : ""}`}
                        />
                    ))}
                </div>

                {/* Navigation */}
                <motion.div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "1rem",
                        marginTop: "1.5rem",
                        flexWrap: "wrap",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    {onPrev && (
                        <motion.button
                            className="btn-outline"
                            onClick={onPrev}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            ← Previous
                        </motion.button>
                    )}
                    <motion.button
                        className="btn-primary"
                        onClick={onNext}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {pageNumber < totalPages ? "Next →" : "Continue 💕"}
                    </motion.button>
                </motion.div>
            </motion.div>
        </div>
    );
}
