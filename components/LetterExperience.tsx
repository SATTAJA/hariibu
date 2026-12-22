"use client";

import { useRef, useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { content } from "@/lib/content";
import { EnvelopeOpening } from "./EnvelopeOpening";
import { LetterIntroduction } from "./LetterIntroduction";
import { PersonalLetter } from "./PersonalLetter";
import { MemoryGallery } from "./MemoryGallery";
import { GratitudeCards } from "./GratitudeCards";
import { FlowerBouquet } from "./FlowerBouquet";
import { PromiseSection } from "./PromiseSection";
import { FinalMessage } from "./FinalMessage";

export function LetterExperience() {
  const [opened, setOpened] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const handleOpen = useCallback(() => {
    setOpened(true);
    // scroll to the letter after the envelope animation plays a bit
    window.setTimeout(
      () => {
        letterRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      },
      reduce ? 100 : 950,
    );
  }, [reduce]);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <EnvelopeOpening
        badge={content.opening.badge}
        title={content.opening.title}
        instruction={content.opening.instruction}
        onOpen={handleOpen}
        isOpen={opened}
      />

      <AnimatePresence>
        {opened && (
          <motion.div
            ref={letterRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* decorative divider */}
            <div className="flex items-center justify-center gap-4 py-2 text-[#ddb9c5]" aria-hidden="true">
              <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#e6cbd3]" />
              <span className="font-script text-2xl text-[#d79aaf]">untukmu</span>
              <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#e6cbd3]" />
            </div>

            <LetterIntroduction
              heading={content.intro.heading}
              message={content.intro.message}
              photo={content.intro.photo}
            />

            <PersonalLetter
              heading={content.letter.heading}
              date={content.letter.date}
              greeting={content.letter.greeting}
              paragraphs={content.letter.paragraphs}
              signature={content.letter.signature}
              signatureName={content.letter.signatureName}
            />

            <SectionDivider />

            <MemoryGallery
              eyebrow="Kenangan kita"
              heading={content.memories.heading}
              subtitle={content.memories.subtitle}
              photos={content.memories.photos}
              id="memories-heading"
            />

            <SectionDivider />

            <GratitudeCards
              heading={content.gratitude.heading}
              subtitle={content.gratitude.subtitle}
              items={content.gratitude.items}
            />

            <SectionDivider />

            <FlowerBouquet
              heading={content.bouquet.heading}
              subtitle={content.bouquet.subtitle}
              closing={content.bouquet.closing}
              flowers={content.bouquet.flowers}
            />

            <SectionDivider />

            <PromiseSection
              heading={content.promises.heading}
              subtitle={content.promises.subtitle}
              items={content.promises.items}
            />

            <SectionDivider />

            <FinalMessage
              heading={content.final.heading}
              message={content.final.message}
              footer={content.final.footer}
            />

            <div className="pb-6 sm:pb-10">
              <MemoryGallery
                eyebrow="Satu halaman lagi"
                heading={content.moreMemories.heading}
                subtitle={content.moreMemories.subtitle}
                photos={content.moreMemories.photos}
                id="more-memories-heading"
              />
            </div>

            <footer className="px-6 pb-12 pt-4 text-center">
              <div className="mx-auto flex max-w-[320px] flex-col items-center gap-4">
                <div className="flex items-center gap-3 text-[#ddb9c5]" aria-hidden="true">
                  <span className="h-px w-12 bg-[#e6cbd3]" />
                  <span className="text-sm">♥</span>
                  <span className="h-px w-12 bg-[#e6cbd3]" />
                </div>
                <p className="font-script text-[1.8rem] text-[#c9859b]">Dibuat dengan cinta</p>
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#b9929c]">
                  Spesial untuk Ibu &bull; Mother&apos;s Day
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* gentle hint when not opened yet */}
      {!opened && (
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8dde3]/60 to-transparent pointer-events-none" aria-hidden="true" />
      )}
    </main>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2" aria-hidden="true">
      <span className="h-px w-10 bg-[#e9d2d9]" />
      <span className="text-[#dfb9c6] text-xs">✦</span>
      <span className="h-1 w-1 rounded-full bg-[#e3c2cd]" />
      <span className="text-[#dfb9c6] text-xs">✦</span>
      <span className="h-px w-10 bg-[#e9d2d9]" />
    </div>
  );
}
