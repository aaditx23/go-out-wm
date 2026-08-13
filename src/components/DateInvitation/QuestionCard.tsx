"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Question } from "@/lib/questions";

interface QuestionCardProps {
  question: Question;
  noCount: number;
}

export default function QuestionCard({ question, noCount }: QuestionCardProps) {
  const dramaticLevel = Math.min(noCount, 5);

  const subtitles = [
    null,
    "My Lady... please reconsider.",
    "I am most desperate, Your Highness.",
    "The royal heart weeps...",
    "I shall not relent!!",
    "This is my final plea... 🥺",
  ];

  const subtitle = subtitles[dramaticLevel];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.item}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-center px-6"
      >
        {/* Emoji badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
          className="text-6xl mb-6 select-none"
          role="img"
          aria-label={question.item}
        >
          {question.emoji}
        </motion.div>

        {/* Decorative header line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-gold tracking-[0.3em] text-xs uppercase mb-4 font-montserrat"
        >
          ✦ &nbsp; A Royal Invitation &nbsp; ✦
        </motion.p>

        {/* Main question */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="font-antic text-charcoal leading-tight mb-4"
          style={{ fontSize: "clamp(1.6rem, 5vw, 3rem)" }}
        >
          {question.prompt.split("\n").map((line, i) => (
            <span key={i}>
              {i === 0 ? (
                line
              ) : (
                <>
                  <br />
                  <span className="text-crimson font-bold">{line}</span>
                </>
              )}
            </span>
          ))}
        </motion.h1>

        {/* Dramatic subtitle */}
        <AnimatePresence mode="wait">
          {subtitle && (
            <motion.p
              key={subtitle}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="text-crimson/70 font-montserrat italic text-sm mt-2"
            >
              {subtitle}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
