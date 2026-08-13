"use client";

import { motion } from "framer-motion";

interface YesButtonProps {
  label: string;
  noCount: number;
  onClick: () => void;
}

export default function YesButton({ label, noCount, onClick }: YesButtonProps) {
  // YES button grows slightly then stops — glow keeps escalating instead
  const scale = Math.min(1 + noCount * 0.06, 1.22);
  const glowIntensity = Math.min(noCount * 8, 52);

  return (
    <motion.button
      id="yes-button"
      onClick={onClick}
      initial={{ scale: 1 }}
      animate={{
        scale,
        boxShadow: `0 0 ${glowIntensity}px ${glowIntensity / 2}px rgba(139, 0, 0, 0.45)`,
      }}
      whileHover={{ scale: scale * 1.06, y: -3 }}
      whileTap={{ scale: scale * 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative yes-btn font-montserrat font-bold tracking-widest text-white uppercase px-8 py-4 rounded-sm cursor-pointer select-none"
      style={{ fontSize: "clamp(0.75rem, 2vw, 0.9rem)" }}
      aria-label={`Yes: ${label}`}
    >
      {/* Gold border shimmer */}
      <span
        className="absolute inset-0 rounded-sm pointer-events-none"
        style={{
          border: "1px solid #D4AF37",
          opacity: 0.7,
        }}
      />
      <span className="relative z-10 flex items-center gap-2">
        <span>👑</span>
        {label}
      </span>
    </motion.button>
  );
}
