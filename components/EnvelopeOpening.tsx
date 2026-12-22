"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { FloatingDecorations } from "./FloatingDecorations";

type Props = {
  badge: string;
  title: string;
  instruction: string;
  onOpen: () => void;
  isOpen: boolean;
};

export function EnvelopeOpening({ badge, title, instruction, onOpen, isOpen }: Props) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const handleOpen = () => {
    if (!isOpen) onOpen();
  };

  return (
    <section
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-6 py-16"
      aria-label="Pembuka surat"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,#fff5f6_0%,transparent_70%)]" />
      <FloatingDecorations variant="hero" />

      <div className="relative z-10 mx-auto flex w-full max-w-[680px] flex-col items-center text-center">
        <motion.p
          className="section-kicker mb-6 font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] text-[#b07a89] uppercase"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-3">
            <span className="hidden sm:inline-block h-px w-8 bg-[#d9b8c2]" />
            {badge}
            <span className="hidden sm:inline-block h-px w-8 bg-[#d9b8c2]" />
          </span>
        </motion.p>

        <motion.h1
          className="font-serif text-[2.8rem] leading-[1.05] sm:text-6xl md:text-7xl text-[#a65d70] text-balance mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>

        {/* Envelope */}
        <motion.button
          type="button"
          onClick={handleOpen}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group relative mx-auto block cursor-pointer select-none bg-transparent border-0 p-0 outline-none"
          aria-label={isOpen ? "Amplop terbuka" : "Buka amplop"}
          aria-expanded={isOpen}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduce || isOpen ? undefined : { scale: 1.02, y: -4 }}
          whileTap={reduce || isOpen ? undefined : { scale: 0.99 }}
        >
          <div className="relative w-[min(340px,82vw)] sm:w-[420px] aspect-[4/3]">
            {/* soft glow behind */}
            <div className="absolute -inset-6 rounded-[40px] bg-[#f6d9e2]/50 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-70" />

            {/* Envelope body */}
            <div className="absolute inset-0">
              {/* back panel */}
              <div className="absolute inset-x-[6%] top-[18%] bottom-[8%] rounded-[6px] bg-[#f2d7de] shadow-[0_18px_40px_rgba(166,93,112,0.22)]" />

              {/* letter peeking */}
              <motion.div
                className="absolute left-[12%] right-[12%] top-[10%] h-[70%] rounded-[4px] bg-[#fffaf7] border border-[#f0dde2] paper-texture flex flex-col items-center justify-start pt-6 sm:pt-8 px-4"
                initial={false}
                animate={
                  isOpen
                    ? { y: reduce ? -40 : "-38%", rotate: -1.5, scale: 1.01 }
                    : { y: 0, rotate: 0, scale: 1 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: isOpen ? 0.25 : 0 }}
                style={{ zIndex: 2 }}
              >
                <p className="font-script text-[1.6rem] sm:text-[2rem] text-[#c97b92] leading-none">Dear Ibu Titik,</p>
                <div className="mt-3 sm:mt-4 space-y-2 w-full max-w-[75%]">
                  <div className="h-px bg-[#ecd7dc] w-full" />
                  <div className="h-px bg-[#ecd7dc] w-[92%]" />
                  <div className="h-px bg-[#ecd7dc] w-[84%]" />
                  <div className="h-px bg-[#ecd7dc] w-[70%]" />
                </div>
                <div className="mt-auto mb-5 sm:mb-6 text-[#e4b7c5]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </motion.div>

              {/* envelope inner pocket */}
              <div
                className="absolute inset-x-[6%] top-[34%] bottom-[8%] bg-[#f7e6ea] rounded-b-[6px]"
                style={{ zIndex: 3 }}
              />
              {/* left fold */}
              <div
                className="absolute left-[6%] top-[34%] bottom-[8%] w-[44%]"
                style={{
                  zIndex: 4,
                  background: "linear-gradient(135deg, #f3d9df 0%, #efd0d9 100%)",
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                }}
              />
              {/* right fold */}
              <div
                className="absolute right-[6%] top-[34%] bottom-[8%] w-[44%]"
                style={{
                  zIndex: 4,
                  background: "linear-gradient(225deg, #f3d9df 0%, #efced8 100%)",
                  clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
                }}
              />
              {/* bottom fold */}
              <div
                className="absolute left-[6%] right-[6%] bottom-[8%] h-[46%]"
                style={{
                  zIndex: 5,
                  background: "linear-gradient(180deg, #f6dde3 0%, #efcfd8 100%)",
                  clipPath: "polygon(0 100%, 50% 18%, 100% 100%)",
                }}
              />
              {/* top flap */}
              <motion.div
                className="absolute left-[6%] right-[6%] top-[18%] h-[48%] origin-top"
                style={{
                  zIndex: isOpen ? 1 : 6,
                  transformStyle: "preserve-3d",
                }}
                initial={false}
                animate={
                  isOpen
                    ? { rotateX: 170, y: 2 }
                    : { rotateX: hovered && !reduce ? 18 : 0, y: 0 }
                }
                transition={{ duration: 0.85, ease: [0.32, 0.72, 0, 1] }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(180deg, #eec9d4 0%, #f3d7de 100%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    backfaceVisibility: "hidden",
                    filter: "drop-shadow(0 2px 3px rgba(166,93,112,0.12))",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(180deg, #f7e8ec 0%, #f2dbe2 100%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    transform: "rotateX(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                />
              </motion.div>

              {/* wax seal */}
              <motion.div
                className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2"
                style={{ zIndex: 7 }}
                initial={false}
                animate={
                  isOpen
                    ? { scale: 0.6, opacity: 0, y: 20 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#d98da3] text-[#fff7f9] shadow-[0_6px_14px_rgba(166,93,112,0.35),inset_0_2px_4px_rgba(255,255,255,0.35)]">
                  <div className="absolute inset-[4px] rounded-full border border-[#eab7c6]/70" />
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="drop-shadow-sm">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.button>

        <motion.div
          className="mt-10 sm:mt-12 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.p
                key="instruction"
                className="font-sans text-[13px] sm:text-sm text-[#b07a89] flex items-center gap-2"
                exit={{ opacity: 0, y: -8 }}
                animate={reduce ? undefined : { y: [0, -3, 0] }}
                transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="inline-block text-[#d98da3]">♡</span>
                {instruction}
                <span className="inline-block text-[#d98da3]">♡</span>
              </motion.p>
            ) : (
              <motion.div
                key="opened"
                className="flex flex-col items-center gap-2 text-[#b07a89]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-script text-2xl sm:text-3xl text-[#c97b92]">Suratmu terbuka</p>
                <p className="font-sans text-[12px] tracking-wide text-[#a98993]">Gulir ke bawah untuk membaca</p>
                <motion.span
                  aria-hidden="true"
                  animate={reduce ? undefined : { y: [0, 6, 0] }}
                  transition={reduce ? undefined : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  className="mt-1 text-[#d98da3]"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
