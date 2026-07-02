"use client";

import { useRef } from "react";
import { MARQUES } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export default function Marquee() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !track.current) return;
      // The track holds two copies; animate by exactly half its width and loop.
      gsap.to(track.current, {
        xPercent: -50,
        ease: "none",
        duration: 26,
        repeat: -1,
      });
    },
    { scope: track },
  );

  const row = [...MARQUES, ...MARQUES];

  return (
    <section className="overflow-hidden border-y border-hair py-8 md:py-10">
      <div ref={track} className="flex w-max items-center gap-12 md:gap-20">
        {row.map((m, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-12 font-display text-2xl font-medium tracking-tightest text-bone-dim md:gap-20 md:text-4xl"
          >
            {m}
            <span className="h-1.5 w-1.5 rounded-full bg-sand/60" />
          </span>
        ))}
      </div>
    </section>
  );
}
