"use client";

import { motion } from "framer-motion";
import { useState, useCallback, useEffect } from "react";

interface NoButtonProps {
  label: string;
  noCount: number;
  onClick: () => void;
  isLast: boolean;
}

export default function NoButton({ label, noCount, onClick, isLast }: NoButtonProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [dodge, setDodge] = useState({ x: 0, y: 0 }); // desktop only

  useEffect(() => {
    setIsMobile(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  // ─── Mobile shake parameters ─────────────────────────────────────
  // x amplitude: grows with every NO, no hard cap
  const xAmt = 8 + noCount * 3.5;
  // y amplitude: only added after 20 NOs, grows from there
  const yAmt = noCount >= 20 ? (noCount - 19) * 4 : 0;
  // Duration: starts slow (funny wobble), gets faster but never absurd
  const shakeDuration = Math.max(0.35, 1.2 - noCount * 0.04);

  // x keyframes — wider sweep each time
  const xFrames: number[] = [0, -xAmt, xAmt, -xAmt * 0.6, xAmt * 0.6, 0];
  // y keyframes — offset phase so it feels chaotic, not in-sync with x
  const yFrames: number[] = noCount >= 20
    ? [yAmt * 0.4, -yAmt, yAmt * 0.7, -yAmt * 0.5, yAmt, 0]
    : [0];

  // ─── Desktop hover-dodge ─────────────────────────────────────────
  const handleMouseEnter = useCallback(() => {
    if (isMobile || noCount < 4) return;
    setDodge({
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 130,
    });
  }, [isMobile, noCount]);

  const handleClick = () => {
    setDodge({ x: 0, y: 0 });
    onClick();
  };

  const scale = Math.max(0.55, 1 - noCount * 0.05);
  const emoji = noCount >= 7 ? "😭" : noCount >= 3 ? "😞" : "ಠ_ಠ";

  // ─── Animation props ─────────────────────────────────────────────
  const mobileAnimate =
    noCount === 0
      ? {} // no animation before first NO
      : { x: xFrames, y: yFrames };

  const mobileTransition =
    noCount === 0
      ? {}
      : {
          duration: shakeDuration,
          repeat: Infinity,
          repeatDelay: 0.5,
          ease: "easeInOut" as const,
        };

  const desktopAnimate = {
    x: dodge.x,
    y: dodge.y,
    scale,
    opacity: isLast ? 0.45 : 1,
  };

  return (
    <motion.button
      id="no-button"
      key={`no-${noCount >= 20 ? "xy" : "x"}-${noCount}`}
      initial={{ opacity: 1 }}
      animate={isMobile ? mobileAnimate : desktopAnimate}
      transition={
        isMobile
          ? mobileTransition
          : { type: "spring", stiffness: 400, damping: 25 }
      }
      whileHover={!isMobile && noCount < 4 ? { scale: scale * 0.95 } : {}}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      className="no-btn font-montserrat font-semibold tracking-widest uppercase px-6 py-3 rounded-sm cursor-pointer select-none"
      style={{
        fontSize: `clamp(0.55rem, 1.8vw, ${Math.max(0.55, 0.85 - noCount * 0.025)}rem)`,
      }}
      aria-label={`No: ${label}`}
    >
      <span className="flex items-center gap-1">
        <span>{emoji}</span>
        {label}
      </span>
    </motion.button>
  );
}
