"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Services() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];
  const Icon = current.icon;

  return (
    <section id="services" className="scroll-mt-24 border-t border-hair py-28 md:py-40">
      <div className="edge">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">Услуги</p>
            <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest">
              Что мы делаем с поверхностью
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-mute">
            Наведите на услугу, чтобы увидеть, как меняется характер
            покрытия.
          </p>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {/* Preview panel */}
          <div className="order-1 md:sticky md:top-28 md:order-2 md:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-hair md:aspect-[5/6]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="gloss absolute inset-0"
                  style={{ background: current.finish }}
                >
                  {current.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={current.image}
                      alt={current.title}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 vignette" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 z-[3] flex flex-col justify-between p-7 md:p-9">
                <Icon
                  className="h-7 w-7 text-sand"
                  strokeWidth={1.4}
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id + "-txt"}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="font-display text-2xl font-semibold tracking-tightest md:text-3xl">
                      {current.title}
                    </h3>
                    <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-bone-dim">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* List */}
          <ul className="order-2 md:order-1">
            {SERVICES.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-start gap-5 border-b border-hair py-6 text-left transition-colors duration-500 md:py-7"
                  >
                    <span
                      className={`font-sans text-xs tabular-nums transition-colors duration-500 ${
                        on ? "text-sand" : "text-mute"
                      }`}
                    >
                      {s.index}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-display text-xl font-medium tracking-tightest transition-colors duration-500 md:text-2xl ${
                          on ? "text-bone" : "text-bone-dim"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="mt-1.5 block font-sans text-sm text-mute">
                        {s.blurb}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`mt-1 h-5 w-5 transition-all duration-500 ${
                        on
                          ? "translate-x-0 text-sand opacity-100"
                          : "-translate-x-2 text-mute opacity-0"
                      }`}
                      strokeWidth={1.4}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
