"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FloatingDecorations } from "./FloatingDecorations";

type Props = {
  heading: string;
  message: string;
  footer: string;
};

export function FinalMessage({ heading, message, footer }: Props) {
  const reduce = useReducedMotion();

  return (
    <section className="relative px-5 sm:px-8 py-20 sm:py-28 overflow-hidden" aria-labelledby="final-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,#fff3f5_0%,transparent_75%)]" />
      <FloatingDecorations variant="final" />

      <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center text-center">
        <motion.p
          className="section-kicker font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.32em] text-[#b07a89] uppercase mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
        >
          {footer}
        </motion.p>

        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 scale-150 bg-[#f3c8d5]/40 blur-3xl rounded-full" aria-hidden="true" />
          <motion.div
            className="pulse-soft relative text-[#d98da3]"
            animate={reduce ? undefined : { scale: [1, 1.06, 1, 1.08, 1] }}
            transition={reduce ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              width="140"
              height="140"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="drop-shadow-[0_12px_24px_rgba(217,141,163,0.45)] sm:w-[170px] sm:h-[170px]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e7a8bb" />
                  <stop offset="100%" stopColor="#cf7692" />
                </linearGradient>
              </defs>
              <path
                fill="url(#heartGrad)"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
            <motion.span
              className="absolute -top-2 -right-1 text-[#f0c7a8]"
              animate={reduce ? undefined : { y: [0, -8, 0], opacity: [0.7, 1, 0.7], rotate: [0, 10, 0] }}
              transition={reduce ? undefined : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
              </svg>
            </motion.span>
            <motion.span
              className="absolute bottom-1 -left-4 text-[#f2c4d2]"
              animate={reduce ? undefined : { y: [0, -6, 0], opacity: [0.6, 1, 0.6], rotate: [0, -8, 0] }}
              transition={reduce ? undefined : { duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
              </svg>
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.h2
          id="final-heading"
          className="font-serif text-[2.8rem] leading-[1.05] sm:text-6xl md:text-7xl text-[#a65d70] text-balance mb-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {heading}
        </motion.h2>

        <motion.div
          className="flex items-center gap-3 text-[#e2bec9] mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-[#e6c8d1]" />
          <span className="font-script text-2xl text-[#d98da3]">selamanya</span>
          <span className="h-px w-12 bg-[#e6c8d1]" />
        </motion.div>

        <motion.p
          className="max-w-[560px] font-sans text-[15px] sm:text-[17px] leading-[1.95] text-[#856a70] text-pretty"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          {message}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <div className="flex items-center gap-2 text-[#e3b9c8]" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e3b9c8]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#dba7ba]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#e3b9c8]" />
          </div>
          <p className="font-script text-[2rem] sm:text-[2.4rem] text-[#c97b92]">
            Peluk hangat dari aku
          </p>
        </motion.div>
      </div>
    </section>
  );
}
