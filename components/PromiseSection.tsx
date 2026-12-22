"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Props = {
  heading: string;
  subtitle: string;
  items: string[];
};

export function PromiseSection({ heading, subtitle, items }: Props) {
  return (
    <section className="relative px-5 sm:px-8 py-16 sm:py-24" aria-labelledby="promise-heading">
      <div className="mx-auto max-w-[860px]">
        <div className="mb-10 sm:mb-14" id="promise-heading">
          <SectionHeading title={heading} subtitle={subtitle} eyebrow="Janji dari hati" />
        </div>

        <div className="mx-auto flex max-w-[700px] flex-col gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="group flex items-start gap-4 rounded-[18px] bg-[#fffaf8] border border-[#f0dfe3] px-5 py-5 sm:px-6 sm:py-5 soft-shadow"
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[#f9e8ec] text-[#d98da3] border border-[#f1d9df]">
                <Heart className="h-4 w-4 fill-[#eab7c6] text-[#d98da3]" />
              </span>
              <div className="flex-1">
                <p className="font-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#7f676a]">
                  {item}
                </p>
              </div>
              <span className="hidden sm:block font-script text-xl text-[#e3c0ca] pt-1 select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-10 text-center font-script text-[1.9rem] sm:text-[2.2rem] text-[#c9859b]"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Aku akan berusaha, untukmu.
        </motion.p>
      </div>
    </section>
  );
}
