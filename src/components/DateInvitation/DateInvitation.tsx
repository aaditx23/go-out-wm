"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QUESTIONS } from "@/lib/questions";
import { sendYesNotification } from "@/lib/ntfy";
import QuestionCard from "./QuestionCard";
import YesButton from "./YesButton";
import NoButton from "./NoButton";
import CelebrationScreen from "./CelebrationScreen";
import FloatingParticles from "@/components/ui/FloatingParticles";

export default function DateInvitation() {
  const [index, setIndex] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [shake, setShake] = useState(false);

  // Safety: clamp index so rapid taps never push past the array bounds
  const safeIndex = Math.min(index, QUESTIONS.length - 1);
  const currentQuestion = QUESTIONS[safeIndex];
  const isLast = safeIndex >= QUESTIONS.length - 1;

  const handleNo = useCallback(() => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
    setNoCount((c) => c + 1);
    // Functional updater always reads latest state — clamp so it never goes out of bounds
    setIndex((i) => Math.min(i + 1, QUESTIONS.length - 1));
  }, []);

  const handleYes = useCallback(async () => {
    if (!currentQuestion) return;
    setAnswered(true);
    await sendYesNotification(currentQuestion.item);
  }, [currentQuestion]);

  if (answered) {
    return (
      <>
        <FloatingParticles />
        <CelebrationScreen item={currentQuestion.item} />
      </>
    );
  }

  return (
    <>
      <FloatingParticles />

      {/* Parchment card */}
      <main className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          animate={shake ? { x: [-8, 8, -8, 8, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="invitation-card w-full max-w-2xl py-14 px-8 md:px-14 flex flex-col items-center"
        >
          {/* Top filigree */}
          <div className="text-gold/60 text-sm tracking-[0.4em] mb-8 font-montserrat select-none">
            ✦ &nbsp; ✧ &nbsp; 👑 &nbsp; ✧ &nbsp; ✦
          </div>


          {/* The animated question card */}
          <QuestionCard question={currentQuestion} noCount={noCount} />

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="h-px bg-gold/30 w-40 my-10"
          />

          {/* Buttons — column on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <YesButton
              label={currentQuestion.yesLabel}
              noCount={noCount}
              onClick={handleYes}
            />
            <NoButton
              label={currentQuestion.noLabel}
              noCount={noCount}
              onClick={handleNo}
              isLast={isLast}
            />
          </div>

          {/* Bottom filigree */}
          <div className="text-gold/40 text-xs tracking-[0.3em] mt-10 font-montserrat select-none">
            ✦ &nbsp; ✧ &nbsp; ✦
          </div>
        </motion.div>

        {/* Screen shake overlay on mobile */}
        <AnimatePresence>
          {shake && (
            <motion.div
              key="shake-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.04 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-crimson pointer-events-none z-20"
            />
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
