"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

type Photo = {
  src: string;
  alt: string;
  caption: string;
  rotate: number;
};

function isVideo(src: string) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(src);
}

type Props = {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  photos: Photo[];
  id?: string;
};

export function MemoryGallery({ eyebrow, heading, subtitle, photos, id }: Props) {
  return (
    <section className="relative px-5 sm:px-8 py-16 sm:py-24" aria-labelledby={id || "memories-heading"}>
      <div className="mx-auto max-w-[920px]">
        <div className="mb-12 sm:mb-16" id={id || "memories-heading"}>
          <SectionHeading eyebrow={eyebrow} title={heading} subtitle={subtitle} />
        </div>

        <div className="mx-auto grid max-w-[860px] grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 md:gap-12 place-items-center">
          {photos.map((photo, i) => (
            <motion.figure
              key={`${photo.src}-${i}`}
              className="group relative w-full max-w-[320px] sm:max-w-[340px]"
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotate: 0, scale: 1.015, zIndex: 10 }}
              style={{ transformOrigin: "center top" }}
            >
              {/* tape */}
              <div
                className="absolute -top-3 left-1/2 z-20 h-7 w-20 -translate-x-1/2 rounded-[2px] bg-[#f6e7d8]/85 border border-[#efdcc9]/80 shadow-sm backdrop-blur-[1px]"
                style={{ transform: `translateX(-50%) rotate(${photo.rotate > 0 ? -6 : 5}deg)` }}
                aria-hidden="true"
              />
              <div className="polaroid-shadow bg-[#fffdfb] p-3 pb-5 sm:p-4 sm:pb-6 rounded-[3px] border border-[#f2e8e6]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#f7eeef]">
                  {isVideo(photo.src) ? (
                    <video
                      src={photo.src}
                      className="absolute inset-0 h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                      aria-label={photo.alt}
                    />
                  ) : (
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 340px"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#8a4f62]/10 via-transparent to-[#fff8f5]/10 pointer-events-none" />
                </div>
                <figcaption className="mt-4 px-1 text-center font-script text-[1.55rem] sm:text-[1.8rem] leading-[1.2] text-[#b06a7e]">
                  {photo.caption}
                </figcaption>
              </div>
              {/* tiny decorative corner */}
              <span
                className="absolute -bottom-2 -right-2 text-[#e8baca] opacity-80 pointer-events-none"
                aria-hidden="true"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
            </motion.figure>
          ))}
        </div>

        <motion.p
          className="mt-10 sm:mt-14 text-center font-sans text-[11px] tracking-[0.2em] uppercase text-[#b9929c]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          setiap foto menyimpan cerita tentangmu
        </motion.p>
      </div>
    </section>
  );
}
