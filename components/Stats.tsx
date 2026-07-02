"use client";

import { useRef } from "react";
import { STATS } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export default function Stats() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const nums = gsap.utils.toArray<HTMLElement>(".stat-num");

      if (prefersReducedMotion()) {
        nums.forEach((el) => {
          el.textContent = String(el.dataset.to);
        });
        return;
      }

      nums.forEach((el) => {
        const to = Number(el.dataset.to);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("ru-RU");
          },
        });
      });

      gsap.from(".stat-item", {
        y: 26,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 82%" },
      });
    },
    { scope: root },
  );

  return (
    <section className="border-t border-hair py-24 md:py-32">
      <div ref={root} className="edge grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="stat-item">
            <div className="flex items-baseline font-display text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-none tracking-tightest">
              <span className="stat-num" data-to={s.value}>
                0
              </span>
              <span className="text-sand">{s.suffix}</span>
            </div>
            <div className="mt-4 max-w-[14ch] font-sans text-sm leading-snug text-mute">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
