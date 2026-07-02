"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-hair py-28 md:py-40">
      <div className="edge grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow mb-5">Вопросы</p>
          <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest">
            Коротко о главном
          </h2>
        </Reveal>

        <Reveal className="md:col-span-8">
          <ul>
            {FAQ.map((item, i) => {
              const on = open === i;
              return (
                <li key={i} className="border-b border-hair">
                  <button
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={`font-display text-lg font-medium tracking-tight transition-colors duration-300 md:text-xl ${
                        on ? "text-bone" : "text-bone-dim"
                      }`}
                    >
                      {item.q}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 transition-transform duration-500 ease-gloss ${
                        on ? "rotate-45 text-sand" : "text-mute"
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-7 font-sans leading-relaxed text-mute">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
