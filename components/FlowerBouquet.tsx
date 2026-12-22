"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

type Flower = { id: string; name: string; emoji: string; message: string };

type Props = {
  heading: string;
  subtitle: string;
  closing: string;
  flowers: Flower[];
};

export function FlowerBouquet({ heading, subtitle, closing, flowers }: Props) {
  const [picked, setPicked] = useState<Flower>(flowers[0]);

  return (
    <section className="relative px-5 sm:px-8 py-16 sm:py-24 overflow-hidden" aria-labelledby="bouquet-heading">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-10 left-[10%] h-40 w-40 rounded-full bg-[#f7dce5]/60 blur-3xl" />
        <div className="absolute bottom-10 right-[10%] h-48 w-48 rounded-full bg-[#fbe7d8]/70 blur-3xl" />
      </div>
      <div className="mx-auto max-w-[860px] relative z-10">
        <div className="mb-10 sm:mb-14" id="bouquet-heading">
          <SectionHeading title={heading} subtitle={subtitle} eyebrow="Seikat kecil cinta" />
        </div>

        <div className="mx-auto max-w-[720px] rounded-[30px] bg-[#fffaf8]/85 border border-[#f0dfe3] soft-shadow px-6 py-8 sm:px-10 sm:py-10">
          {/* Bouquet visual */}
          <div className="relative mx-auto mb-8 flex max-w-[420px] flex-col items-center">
            <div className="relative flex items-end justify-center gap-1 sm:gap-2 h-[170px] sm:h-[210px] w-full">
              {flowers.map((flower, i) => {
                const active = picked.id === flower.id;
                const rotations = [-18, -8, 0, 8, 18];
                const lifts = [10, 0, -8, 0, 10];
                return (
                  <motion.button
                    key={flower.id}
                    type="button"
                    onClick={() => setPicked(flower)}
                    className={`relative flex flex-col items-center justify-end origin-bottom transition-filter ${active ? "drop-shadow-[0_10px_14px_rgba(166,93,112,0.25)]" : "opacity-85 hover:opacity-100"}`}
                    style={{ transform: `rotate(${rotations[i]}deg) translateY(${lifts[i]}px)` }}
                    whileHover={{ y: -10, scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    animate={active ? { y: -14, scale: 1.08 } : { y: 0, scale: 1 }}
                    aria-label={`Pilih bunga ${flower.name}`}
                    aria-pressed={active}
                  >
                    <span className={`text-[2.8rem] sm:text-[3.6rem] leading-none transition-transform ${active ? "saturate-110" : "saturate-75"}`}>
                      {flower.emoji}
                    </span>
                    <span className="mt-1 h-16 sm:h-20 w-[3px] rounded-full bg-gradient-to-b from-[#9fbe8e] to-[#7ea16b]" aria-hidden="true" />
                  </motion.button>
                );
              })}
              {/* wrap */}
              <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2" aria-hidden="true">
                <svg width="210" height="100" viewBox="0 0 210 100" className="max-w-[78vw]">
                  <path d="M25 10 L105 95 L185 10" fill="#f3dde3" stroke="#e8c9d3" strokeWidth="1.5" />
                  <path d="M55 10 L105 85 L155 10" fill="#f9eaee" stroke="#e8c9d3" strokeWidth="1" />
                  <path d="M105 72 C90 78, 78 92, 72 100" fill="none" stroke="#d9aeb9" strokeWidth="1.2" />
                  <path d="M105 72 C120 78, 132 92, 138 100" fill="none" stroke="#d9aeb9" strokeWidth="1.2" />
                  <ellipse cx="105" cy="70" rx="16" ry="8" fill="#e8b9c8" />
                  <path d="M95 70 C85 68, 74 72, 66 82" fill="none" stroke="#d9aeb9" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M115 70 C125 68, 136 72, 144 82" fill="none" stroke="#d9aeb9" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <p className="mt-3 font-sans text-[11px] tracking-[0.2em] uppercase text-[#b9929c]">
              pilih bunganya
            </p>
          </div>

          {/* message card */}
          <div className="mx-auto max-w-[520px] min-h-[132px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={picked.id}
                className="rounded-[20px] bg-[#fff6f7] border border-[#f0dde2] px-6 py-6 text-center"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#b58a95] mb-2">
                  {picked.name} untuk Ibu
                </p>
                <p className="font-serif text-[1.35rem] sm:text-[1.65rem] leading-snug text-[#a65d70] text-balance">
                  “{picked.message}”
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-center gap-2 flex-wrap">
            {flowers.map((flower) => (
              <button
                key={flower.id}
                type="button"
                onClick={() => setPicked(flower)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-[11px] transition-all ${
                  picked.id === flower.id
                    ? "bg-[#f0d6de] border-[#e2b9c7] text-[#9a5a6d]"
                    : "bg-white/70 border-[#ecdade] text-[#a98993] hover:bg-[#fbf0f3]"
                }`}
                aria-pressed={picked.id === flower.id}
              >
                <span aria-hidden="true">{flower.emoji}</span>
                <span>{flower.name}</span>
              </button>
            ))}
          </div>

          <p className="mt-8 mx-auto max-w-[480px] text-center font-sans text-[13px] sm:text-[14px] leading-[1.9] text-[#8f7278] text-pretty">
            {closing}
          </p>
        </div>
      </div>
    </section>
  );
}
