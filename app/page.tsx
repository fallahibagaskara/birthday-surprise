"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PinScreen from "./components/PinScreen";
import TypographyAnimation from "./components/TypographyAnimation";
import PromptScreen from "./components/PromptScreen";
import SadScreen from "./components/SadScreen";
import GreetingScreen from "./components/GreetingScreen";
import GalleryPage from "./components/GalleryPage";
import ClosingScreen from "./components/ClosingScreen";

type Screen =
  | "pin"
  | "typography"
  | "prompt"
  | "sad"
  | "greeting"
  | "gallery-1"
  | "gallery-2"
  | "gallery-3"
  | "closing";

const galleryPhotos = [
  ["/photos/1.jpg", "/photos/2.jpg", "/photos/3.jpg"],
  ["/photos/4.jpg", "/photos/5.jpg", "/photos/6.jpg"],
  ["/photos/7.jpg", "/photos/8.jpg", "/photos/9.jpg"],
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("pin");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio("/music/terbuang-dalam-waktu.mp3");
      audio.loop = true;
      audio.volume = 0.35;
      audioRef.current = audio;
    }
    audioRef.current.play().catch(() => {
      // Browser may block autoplay; music will start on next interaction
    });
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleTypographyComplete = useCallback(() => {
    setScreen("prompt");
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case "pin":
        return <PinScreen onSuccess={() => { startMusic(); setScreen("typography"); }} />;
      case "typography":
        return <TypographyAnimation onComplete={handleTypographyComplete} />;
      case "prompt":
        return (
          <PromptScreen
            onYes={() => setScreen("greeting")}
            onNo={() => setScreen("sad")}
          />
        );
      case "sad":
        return <SadScreen onRepeat={() => setScreen("prompt")} />;
      case "greeting":
        return <GreetingScreen onContinue={() => setScreen("gallery-1")} />;
      case "gallery-1":
        return (
          <GalleryPage
            pageNumber={1}
            totalPages={3}
            photos={galleryPhotos[0]}
            onNext={() => setScreen("gallery-2")}
          />
        );
      case "gallery-2":
        return (
          <GalleryPage
            pageNumber={2}
            totalPages={3}
            photos={galleryPhotos[1]}
            onNext={() => setScreen("gallery-3")}
            onPrev={() => setScreen("gallery-1")}
          />
        );
      case "gallery-3":
        return (
          <GalleryPage
            pageNumber={3}
            totalPages={3}
            photos={galleryPhotos[2]}
            onNext={() => setScreen("closing")}
            onPrev={() => setScreen("gallery-2")}
          />
        );
      case "closing":
        return <ClosingScreen />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-pattern">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
