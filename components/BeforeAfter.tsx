"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const wrap = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  const onDown = (clientX: number) => {
    dragging.current = true;
    setFromClientX(clientX);
  };

  return (
    <section className="border-t border-hair py-28 md:py-40">
      <div className="edge">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">До / после</p>
            <h2 className="max-w-xl font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest">
              Одна и та же панель. Разный свет.
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-mute">
            Потяните разделитель. Слева — голограммы и затёртость, справа —
            та же поверхность после коррекции.
          </p>
        </Reveal>

        <Reveal>
          <div
            ref={wrap}
            className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-hair md:aspect-[21/9]"
            onMouseDown={(e) => onDown(e.clientX)}
            onMouseMove={(e) => dragging.current && setFromClientX(e.clientX)}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchStart={(e) => onDown(e.touches[0].clientX)}
            onTouchMove={(e) => setFromClientX(e.touches[0].clientX)}
            role="slider"
            aria-label="Сравнение до и после"
            aria-valuenow={Math.round(pos)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
              if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
            }}
          >
            {/* BEFORE — hazy, swirled paint */}
            <div className="gloss gloss--hazy absolute inset-0">
              <img src="/before.jpg" alt="До обработки" className="absolute inset-0 z-[1] h-full w-full object-cover" />

              <div className="absolute inset-0 vignette" />
              <span className="absolute left-5 top-5 z-[4] rounded-full border border-hair bg-ink/40 px-3 py-1 font-sans text-[0.7rem] uppercase tracking-label text-bone-dim backdrop-blur">
                До
              </span>
            </div>

            {/* AFTER — corrected mirror finish, clipped by slider */}
            <div
              className="gloss absolute inset-0"
              style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
            >
              <img src="/after.jpg" alt="После обработки" className="absolute inset-0 z-[1] h-full w-full object-cover" />

              <div className="absolute inset-0 vignette" />
              <span
                className="absolute z-[4] rounded-full border border-sand/40 bg-ink/40 px-3 py-1 font-sans text-[0.7rem] uppercase tracking-label text-sand backdrop-blur"
                style={{ right: "1.25rem", top: "1.25rem" }}
              >
                После
              </span>
            </div>

            {/* Handle */}
            <div
              className="absolute inset-y-0 z-[5] flex w-px items-center justify-center bg-bone/70"
              style={{ left: `${pos}%` }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-hair bg-ink/70 text-bone backdrop-blur-md">
                <MoveHorizontal className="h-4 w-4" strokeWidth={1.6} />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
