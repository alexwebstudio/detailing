"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Quote, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const n = TESTIMONIALS.length;
  const next = () => setActive((a) => (a + 1) % n);

  return (
    <section className="border-t border-hair py-28 md:py-40">
      <div className="edge grid gap-14 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-5">
          <p className="eyebrow mb-5">Отзывы</p>
          <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest">
            Что говорят владельцы
          </h2>
          <p className="mt-7 max-w-sm font-sans leading-relaxed text-mute">
            Перетащите карточку в сторону или нажмите «Дальше» — отзывы
            листаются по кругу.
          </p>
          <button
            onClick={next}
            className="btn-ghost mt-9"
          >
            Дальше
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </Reveal>

        <div className="md:col-span-7">
          <div className="relative mx-auto h-[320px] w-full max-w-lg md:h-[300px]">
            {TESTIMONIALS.map((t, i) => {
              const order = (i - active + n) % n;
              const visible = order < 3;
              return (
                <motion.article
                  key={t.id}
                  drag={order === 0 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 110) next();
                  }}
                  animate={{
                    y: order * 18,
                    scale: 1 - order * 0.05,
                    opacity: visible ? 1 - order * 0.18 : 0,
                    zIndex: n - order,
                  }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border border-hair bg-ink-800 p-8 md:p-10 ${
                    order === 0 ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                  }`}
                >
                  <Quote
                    className="h-7 w-7 text-sand"
                    strokeWidth={1.2}
                  />
                  <p className="font-display text-lg font-medium leading-snug tracking-tight text-bone md:text-xl">
                    {t.quote}
                  </p>
                  <div className="flex items-center justify-between border-t border-hair pt-5">
                    <span className="font-sans text-sm text-bone">{t.name}</span>
                    <span className="font-sans text-sm text-mute">{t.car}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
