"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, UtensilsCrossed, HeartHandshake, Flower2, Sun, X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type GratitudeItem = {
  id: string;
  title: string;
  icon: string;
  color: string;
  message: string;
};

type Props = {
  heading: string;
  subtitle: string;
  items: GratitudeItem[];
};

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  sparkles: Sparkles,
  utensils: UtensilsCrossed,
  "heart-handshake": HeartHandshake,
  "flower-2": Flower2,
  heart: Heart,
  sun: Sun,
};

export function GratitudeCards({ heading, subtitle, items }: Props) {
  const [selected, setSelected] = useState<GratitudeItem | null>(null);

  return (
    <section className="relative px-5 sm:px-8 py-16 sm:py-24" aria-labelledby="gratitude-heading">
      <div className="mx-auto max-w-[920px]">
        <div className="mb-10 sm:mb-14" id="gratitude-heading">
          <SectionHeading title={heading} subtitle={subtitle} eyebrow="Hal-hal kecil yang berarti" />
        </div>

        <div className="mx-auto grid max-w-[760px] grid-cols-2 gap-4 sm:gap-6">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] || Heart;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group relative flex min-h-[150px] sm:min-h-[180px] flex-col items-center justify-center gap-3 rounded-[22px] border border-[#efdce1] px-4 py-6 text-center soft-shadow transition-shadow hover:shadow-[0_16px_34px_rgba(166,93,112,0.16)] focus:outline-none"
                style={{ backgroundColor: item.color }}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                aria-label={`Buka pesan: ${item.title}`}
                aria-haspopup="dialog"
              >
                <span className="absolute top-3 right-3 text-[#d9aeb9] opacity-70 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </span>
                <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/70 text-[#c87f96] border border-white/80 shadow-[inset_0_1px_4px_rgba(255,255,255,0.9)]">
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.6} />
                </span>
                <span className="font-serif text-[1.35rem] sm:text-[1.7rem] leading-tight text-[#a65d70]">
                  {item.title}
                </span>
                <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#b58a95]">
                  ketuk untuk membuka
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-modal="true"
            role="dialog"
            aria-label={selected.title}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#6f4653]/25 backdrop-blur-[3px]"
              onClick={() => setSelected(null)}
              aria-label="Tutup pesan"
            />
            <motion.div
              className="relative z-10 w-full max-w-[520px] rounded-[28px] bg-[#fffaf8] border border-[#efdce1] p-7 sm:p-9 soft-shadow"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fbf0f3] text-[#b07a89] border border-[#f0dde2] hover:bg-[#f7e6ea] transition-colors"
                aria-label="Tutup"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center text-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[#f0dde2] text-[#c87f96]"
                  style={{ backgroundColor: selected.color }}
                >
                  {(() => {
                    const Icon = iconMap[selected.icon] || Heart;
                    return <Icon className="h-8 w-8" strokeWidth={1.6} />;
                  })()}
                </div>
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#b58a95]">
                  Untuk Ibu
                </p>
                <h3 className="font-serif text-[2rem] sm:text-[2.4rem] leading-none text-[#a65d70]">
                  {selected.title}
                </h3>
                <div className="flex items-center gap-3 text-[#e2bec9]" aria-hidden="true">
                  <span className="h-px w-10 bg-[#ecd7dc]" />
                  <span className="text-sm">♥</span>
                  <span className="h-px w-10 bg-[#ecd7dc]" />
                </div>
                <p className="font-sans text-[14px] sm:text-[16px] leading-[1.9] text-[#856a70] text-pretty mt-1">
                  {selected.message}
                </p>
                <p className="mt-4 font-script text-[1.8rem] text-[#cf86a0]">Terima kasih, Ibu</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
