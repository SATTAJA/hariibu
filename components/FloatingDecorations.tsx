"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  variant?: "hero" | "section" | "final";
  className?: string;
};

const items = [
  { type: "heart", left: "8%", top: "12%", size: 18, delay: 0, dur: 6 },
  { type: "heart", left: "84%", top: "18%", size: 14, delay: 1.2, dur: 7 },
  { type: "heart", left: "16%", top: "72%", size: 12, delay: 0.6, dur: 5.5 },
  { type: "heart", left: "78%", top: "68%", size: 20, delay: 2, dur: 7.5 },
  { type: "flower", left: "12%", top: "28%", size: 22, delay: 0.4, dur: 8 },
  { type: "flower", left: "88%", top: "36%", size: 18, delay: 1.6, dur: 7 },
  { type: "flower", left: "22%", top: "82%", size: 16, delay: 0.9, dur: 6.5 },
  { type: "flower", left: "72%", top: "80%", size: 20, delay: 2.2, dur: 8.5 },
  { type: "sparkle", left: "30%", top: "16%", size: 10, delay: 0.2, dur: 4.5 },
  { type: "sparkle", left: "68%", top: "24%", size: 8, delay: 1.1, dur: 5 },
  { type: "sparkle", left: "38%", top: "78%", size: 9, delay: 1.8, dur: 4.8 },
  { type: "sparkle", left: "60%", top: "70%", size: 10, delay: 0.7, dur: 5.2 },
];

function Heart({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function Flower({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.2" fill="#F2C9A8" />
      <ellipse cx="12" cy="5.5" rx="2.4" ry="3.2" opacity="0.9" />
      <ellipse cx="12" cy="18.5" rx="2.4" ry="3.2" opacity="0.9" />
      <ellipse cx="5.5" cy="12" rx="3.2" ry="2.4" opacity="0.9" />
      <ellipse cx="18.5" cy="12" rx="3.2" ry="2.4" opacity="0.9" />
      <ellipse cx="7.2" cy="7.2" rx="2.6" ry="2" transform="rotate(-45 7.2 7.2)" opacity="0.75" />
      <ellipse cx="16.8" cy="7.2" rx="2.6" ry="2" transform="rotate(45 16.8 7.2)" opacity="0.75" />
      <ellipse cx="7.2" cy="16.8" rx="2.6" ry="2" transform="rotate(45 7.2 16.8)" opacity="0.75" />
      <ellipse cx="16.8" cy="16.8" rx="2.6" ry="2" transform="rotate(-45 16.8 16.8)" opacity="0.75" />
    </svg>
  );
}

function Sparkle({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
    </svg>
  );
}

export function FloatingDecorations({ variant = "section", className = "" }: Props) {
  const reduce = useReducedMotion();
  const visible = variant === "hero" ? items : variant === "final" ? items.slice(0, 10) : items.slice(0, 8);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {visible.map((item, i) => {
        const color =
          item.type === "heart"
            ? "text-[#e8a9bc]"
            : item.type === "flower"
              ? "text-[#f0b9c8]"
              : "text-[#f3cfb8]";

        return (
          <motion.div
            key={`${variant}-${i}`}
            className={`absolute ${color}`}
            style={{ left: item.left, top: item.top, opacity: 0.55 }}
            animate={
              reduce
                ? undefined
                : {
                    y: [0, -14, 0, 8, 0],
                    x: [0, 4, -2, 3, 0],
                    rotate: [0, 6, -4, 3, 0],
                  }
            }
            transition={
              reduce
                ? undefined
                : {
                    duration: item.dur,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            {item.type === "heart" && <Heart size={item.size} />}
            {item.type === "flower" && <Flower size={item.size} />}
            {item.type === "sparkle" && <Sparkle size={item.size} />}
          </motion.div>
        );
      })}
    </div>
  );
}
