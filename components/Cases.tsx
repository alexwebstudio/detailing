"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { CASES, type CaseItem } from "@/lib/content";
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import Reveal from "@/components/ui/Reveal";

function PaintPanel({ item, still }: { item: CaseItem; still?: boolean }) {
  return (
    <div className={`gloss absolute inset-0 ${still ? "gloss--still" : ""}`} style={{ background: item.paint }}>
      {item.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={`${item.marque} ${item.model}`}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
          className="absolute inset-0 z-[1] h-full w-full object-cover"
        />
      )}
      {item.flake && !item.image && (
        <div className="absolute inset-0 z-[1] opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.5)_0.5px,transparent_0.6px)] [background-size:7px_7px]" />
      )}
      <div className="vignette absolute inset-0 z-[2]" />
    </div>
  );
}

function Card({ c, onOpen }: { c: CaseItem; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="hcard group relative aspect-[16/11] w-[82vw] max-w-[560px] shrink-0 snap-center overflow-hidden rounded-2xl border border-hair text-left md:w-[46vw]"
    >
      <PaintPanel item={c} still />
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-7 md:p-8">
        <div className="flex items-start justify-between">
          <span className="font-sans text-xs uppercase tracking-label text-bone-dim">{c.finish}</span>
          <ArrowUpRight
            className="h-5 w-5 -translate-y-1 translate-x-1 text-bone opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
            strokeWidth={1.4}
          />
        </div>
        <div>
          <div className="font-sans text-xs uppercase tracking-label text-mute">{c.marque}</div>
          <div className="mt-1 font-display text-2xl font-semibold tracking-tightest md:text-4xl">{c.model}</div>
        </div>
      </div>
    </button>
  );
}

export default function Cases() {
  const [open, setOpen] = useState<CaseItem | null>(null);
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Desktop: pin the section and scroll cards horizontally with vertical scroll.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const t = track.current!;
        const distance = () => t.scrollWidth - window.innerWidth + 64;
        gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => {
        window.removeEventListener("load", onLoad);
        mm.revert();
      };
    },
    { scope: section },
  );

  return (
    <section id="cases" ref={section} className="scroll-mt-24 border-t border-hair py-28 md:py-0">
      <div className="edge md:py-28">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">Работы</p>
            <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-semibold leading-[1.05] tracking-tightest">
              Несколько автомобилей из студии
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-mute">
            На десктопе листайте колесом — карточки едут горизонтально. Нажмите,
            чтобы открыть состав работ.
          </p>
        </Reveal>
      </div>

      {/* Pinned horizontal track (desktop) / swipe row (mobile) */}
      <div ref={pin} className="md:flex md:h-screen md:items-center md:overflow-hidden">
        <div
          ref={track}
          className="flex w-max gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory md:overflow-visible md:px-10 md:pb-0"
        >
          {CASES.map((c) => (
            <Card key={c.id} c={c} onOpen={() => setOpen(c)} />
          ))}
          <div aria-hidden className="hidden w-2 shrink-0 md:block" />
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${open.marque} ${open.model}`}
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-hair bg-ink-800 md:rounded-3xl"
            >
              <div className="relative aspect-[16/9]">
                <PaintPanel item={open} />
                <button
                  onClick={() => setOpen(null)}
                  aria-label="Закрыть"
                  className="absolute right-4 top-4 z-[5] flex h-10 w-10 items-center justify-center rounded-full border border-hair bg-ink/60 text-bone backdrop-blur transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <div className="absolute bottom-6 left-7 z-[4]">
                  <div className="font-sans text-xs uppercase tracking-label text-mute">
                    {open.marque} · {open.finish}
                  </div>
                  <div className="mt-1 font-display text-3xl font-semibold tracking-tightest">
                    {open.model}
                  </div>
                </div>
              </div>

              <div className="p-7 md:p-9">
                <p className="max-w-xl font-sans text-lg leading-relaxed text-bone-dim">{open.work}</p>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-hair pt-7">
                  {open.meta.map((m) => (
                    <div key={m.label}>
                      <div className="font-sans text-xs uppercase tracking-label text-mute">{m.label}</div>
                      <div className="mt-1.5 font-display text-base font-medium tracking-tightest text-bone md:text-lg">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
