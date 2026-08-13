"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CelebrationScreenProps {
  item: string;
}

const CONFETTI_CHARS = ["💖", "✨", "👑", "🎉", "🌹", "⭐", "💫", "🎊"];

interface ConfettiPiece {
  id: number;
  char: string;
  x: number;
  delay: number;
  duration: number;
  size: number;
}

export default function CelebrationScreen({ item }: CelebrationScreenProps) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    setConfetti(
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        char: CONFETTI_CHARS[i % CONFETTI_CHARS.length],
        x: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 2.5 + Math.random() * 2,
        size: 20 + Math.random() * 24,
      }))
    );
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6"
    >
      {/* Falling confetti */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {confetti.map((p) => (
          <motion.span
            key={p.id}
            initial={{ y: -60, x: `${p.x}vw`, opacity: 1 }}
            animate={{ y: "110vh", opacity: [1, 1, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0"
            style={{ fontSize: p.size, left: 0 }}
          >
            {p.char}
          </motion.span>
        ))}
      </div>

      {/* Glowing card */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 180, damping: 18 }}
        className="celebration-card relative z-10 py-14 px-10 max-w-xl w-full"
      >
        {/* Crown */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="text-7xl mb-6"
        >
          👑
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-gold tracking-[0.3em] text-xs uppercase mb-4 font-montserrat"
        >
          ✦ &nbsp; The Royal Decree &nbsp; ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="font-antic text-crimson leading-tight mb-4"
          style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)" }}
        >
          THE ROYAL DECREE
          <br />
          IS SET!
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="h-px bg-gold/50 mx-auto mb-6 w-40"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="font-montserrat text-charcoal/80 text-base leading-relaxed mb-2"
        >
          Our grand expedition for{" "}
          <span className="text-crimson font-bold">{item}</span> is scheduled
          for <span className="font-bold">Saturday</span>.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="font-montserrat text-charcoal/60 text-sm italic"
        >
          I shall make the preparations, my Princess. 🌹
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="yes-btn font-montserrat font-bold tracking-widest text-white uppercase px-10 py-4 rounded-sm text-sm cursor-default"
            aria-label="See you then!"
          >
            SEE YOU THEN! 💖
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
