"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

type Props = {
  heading: string;
  message: string;
  photo: { src: string; alt: string; caption: string };
};

export function LetterIntroduction({ heading, message, photo }: Props) {
  return (
    <section className="relative px-5 sm:px-8 py-16 sm:py-24" aria-labelledby="intro-heading">
      <div className="mx-auto max-w-[760px]">
        <div className="relative mx-auto max-w-[680px] rounded-[28px] bg-[#fffaf7]/90 soft-shadow border border-[#f1dfe3] px-6 py-10 sm:px-12 sm:py-14 overflow-hidden">
          <div className="absolute -top-6 -right-4 text-[#f0c8d4] opacity-70 rotate-12 pointer-events-none" aria-hidden="true">
            <FlowerDecor size={120} />
          </div>
          <div className="absolute -bottom-8 -left-6 text-[#f3d6c9] opacity-70 -rotate-12 pointer-events-none" aria-hidden="true">
            <FlowerDecor size={130} />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10">
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 30, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -2 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 h-7 w-20 rounded-[2px] bg-[#f6e7d8]/80 border border-[#efdcc9]/80 rotate-[-2deg] shadow-sm backdrop-blur-[1px]" />
              <div className="polaroid-shadow bg-white p-3 pb-5 sm:p-4 sm:pb-6 rounded-[4px] border border-[#f3e8e8] w-[240px] sm:w-[300px]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#f7ecee]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 240px, 300px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#a65d70]/10 to-transparent" />
                </div>
                <p className="mt-4 text-center font-script text-[1.6rem] sm:text-[1.9rem] text-[#b06a7e] leading-none">
                  {photo.caption}
                </p>
              </div>
              <div className="absolute -right-5 -bottom-2 text-[#e8b7c7]" aria-hidden="true">
                <TinyHeart />
              </div>
              <div className="absolute -left-4 top-8 text-[#f0cda9]" aria-hidden="true">
                <TinySparkle />
              </div>
            </motion.div>

            <div className="flex flex-col items-center text-center gap-5 max-w-[520px]">
              <div id="intro-heading">
                <SectionHeading title={heading} eyebrow="Sebuah catatan kecil" />
              </div>
              <motion.p
                className="font-sans text-[14px] sm:text-[16px] leading-[1.9] text-[#8f6f74] text-pretty"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.15 }}
              >
                {message}
              </motion.p>
              <motion.div
                className="mt-2 flex items-center gap-2 font-script text-2xl text-[#d08aa0]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <span className="text-[#e7b9c8] text-base">♥</span>
                <span>dengan cinta</span>
                <span className="text-[#e7b9c8] text-base">♥</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowerDecor({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M60 95 C58 75, 52 60, 45 45" />
        <path d="M60 95 C62 78, 70 62, 78 48" />
        <path d="M52 70 C42 68, 34 62, 28 55" />
        <path d="M68 68 C78 64, 86 58, 92 50" />
        <circle cx="45" cy="40" r="7" />
        <circle cx="45" cy="40" r="2.5" fill="currentColor" stroke="none" opacity="0.5" />
        <circle cx="78" cy="43" r="6" />
        <circle cx="78" cy="43" r="2.2" fill="currentColor" stroke="none" opacity="0.5" />
        <circle cx="60" cy="28" r="5.5" />
        <circle cx="60" cy="28" r="2" fill="currentColor" stroke="none" opacity="0.5" />
        <path d="M30 58 C24 56, 20 52, 18 48 C22 48, 28 50, 32 55" fill="currentColor" fillOpacity="0.12" />
        <path d="M90 52 C96 50, 100 46, 102 42 C98 42, 92 45, 88 50" fill="currentColor" fillOpacity="0.12" />
      </g>
    </svg>
  );
}

function TinyHeart() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}
function TinySparkle() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
    </svg>
  );
}
