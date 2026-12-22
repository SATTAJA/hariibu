"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

type Props = {
  heading: string;
  date: string;
  greeting: string;
  paragraphs: string[];
  signature: string;
  signatureName: string;
};

export function PersonalLetter({
  heading,
  date,
  greeting,
  paragraphs,
  signature,
  signatureName,
}: Props) {
  return (
    <section className="relative px-5 sm:px-8 py-10 sm:py-20" aria-labelledby="letter-heading">
      <div className="mx-auto max-w-[820px]">
        <div className="mb-10 sm:mb-14" id="letter-heading">
          <SectionHeading title={heading} eyebrow="Dari lubuk hati" />
        </div>

        <motion.article
          className="relative mx-auto max-w-[720px] rounded-[6px] paper-texture soft-shadow border border-[#ecdade] px-7 py-10 sm:px-14 sm:py-14 md:px-16 md:py-16"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* paper corner details */}
          <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#f9eff1] rotate-45 translate-x-10 -translate-y-10 border-b border-[#ecdade]" />
          </div>
          <div className="absolute top-5 left-6 sm:left-10 text-[#e8c9d2] opacity-70" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M12 3c-4.5 0-8 3-8 7 0 3 2 5.5 5 6.5V20l3-2 3 2v-3.5c3-1 5-3.5 5-6.5 0-4-3.5-7-8-7z" />
              <path d="M9 10c.5-1 1.5-1.8 3-1.8s2.5.8 3 1.8" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
              <span className="inline-block rounded-full bg-[#fbf0f2] border border-[#efd9de] px-4 py-1.5 font-sans text-[10px] sm:text-[11px] tracking-[0.18em] text-[#b07a89] uppercase">
                {date}
              </span>
              <span className="hidden sm:block h-px flex-1 bg-gradient-to-r from-[#ecd7dc] to-transparent" />
              <span className="text-[#deb8c5]" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
            </div>

            <p className="font-script text-[2.2rem] sm:text-[2.8rem] text-[#c06f89] leading-none mb-7 sm:mb-8">
              {greeting}
            </p>

            <div className="space-y-5 sm:space-y-6">
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  className="font-sans text-[14px] sm:text-[16px] leading-[2] text-[#7f676a] text-pretty"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <div className="mt-10 sm:mt-12 pt-6 border-t border-[#ecdade] flex flex-col items-end gap-1">
              <p className="font-sans text-[13px] sm:text-sm text-[#9c7f84] italic">{signature}</p>
              <p className="font-script text-[2.4rem] sm:text-[3rem] text-[#c06f89] leading-none mt-1 pr-1">
                {signatureName}
              </p>
            </div>
          </div>

          {/* subtle bottom decoration */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#ead3da]" aria-hidden="true">
            <span className="h-px w-8 bg-[#ead3da]" />
            <span className="text-[10px]">✦</span>
            <span className="h-px w-8 bg-[#ead3da]" />
          </div>
        </motion.article>
      </div>
    </section>
  );
}
