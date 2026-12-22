"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: Props) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <motion.div
      className={`flex flex-col gap-3 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <p className="section-kicker font-sans text-[10px] sm:text-[11px] font-medium tracking-[0.28em] text-[#b07a89] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-[2.1rem] leading-[1.1] sm:text-5xl md:text-[3.4rem] text-[#a65d70] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-[32rem] font-sans text-[13px] sm:text-[15px] leading-relaxed text-[#9c7777] text-pretty">
          {subtitle}
        </p>
      )}
      <div className="mt-1 flex items-center gap-3 text-[#d9a8b7]">
        <span className="h-px w-10 bg-[#e6c8d1]" />
        <span className="font-script text-2xl leading-none text-[#d98da3]">❦</span>
        <span className="h-px w-10 bg-[#e6c8d1]" />
      </div>
    </motion.div>
  );
}
