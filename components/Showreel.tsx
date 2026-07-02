"use client";

import { useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useBooking } from "@/components/providers/Booking";

const SCENES = [
  {
    tag: "01 — Подготовка",
    title: "Сначала — честная оценка.",
    text: "Замеряем толщину лака, моем по технологии, фиксируем каждый дефект под лампой. Только потом беремся за работу.",
    image: "/111.jpg",
  },
  {
    tag: "02 — Коррекция",
    title: "Каждая панель — до зеркала.",
    text: "Многоступенчатая полировка снимает голограммы и риски. Свет перестает находить, к чему придраться.",
    image: "/222.jpg",
  },
  {
    tag: "03 — Защита",
    title: "Результат, который держится годами.",
    text: "Керамика и плёнка запечатывают глубину цвета. Вы видите каждый слой — и за что платите.",
    image: "/333.jpg",
  },
];

export default function Showreel() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const { open } = useBooking();

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set([".scene-0", ".bg-0"], { opacity: 1 });
        return;
      }

      // Стартовые состояния: видна только первая сцена и первый фон
      gsap.set([".scene-1", ".scene-2"], { opacity: 0, yPercent: 6 });
      gsap.set([".bg-1", ".bg-2"], { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=260%",
          pin: pin.current,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      tl
        // прогресс-линия на всю длину
        .fromTo(".reel-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 3 }, 0)

        // ── фон 0: медленный зум, пока активна первая сцена
        .fromTo(".bg-0", { scale: 1.18 }, { scale: 1, ease: "none", duration: 1.5 }, 0)

        // ── переход 0 → 1
        .to(".scene-0", { opacity: 0, yPercent: -6, duration: 0.6 }, 0.7)
        .to(".bg-0", { opacity: 0, duration: 0.6 }, 0.7)
        .fromTo(".bg-1", { scale: 1.18, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", duration: 1.4 }, 0.7)
        .to(".scene-1", { opacity: 1, yPercent: 0, duration: 0.6 }, 0.9)

        // ── переход 1 → 2
        .to(".scene-1", { opacity: 0, yPercent: -6, duration: 0.6 }, 1.7)
        .to(".bg-1", { opacity: 0, duration: 0.6 }, 1.7)
        .fromTo(".bg-2", { scale: 1.18, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", duration: 1.4 }, 1.7)
        .to(".scene-2", { opacity: 1, yPercent: 0, duration: 0.6 }, 1.9);
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative border-t border-hair">
      <div ref={pin} className="relative flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Фоны (стопкой, крестфейд по скроллу) */}
        <div className="absolute inset-0 -z-10">
          {SCENES.map((s, i) => (
            <div key={i} className={`bg-${i} absolute inset-0 will-change-transform`}>
              <Image
                src={s.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
          <div className="vignette absolute inset-0" />
        </div>

        {/* прогресс-линия */}
        <div className="absolute left-0 top-0 h-px w-full bg-hair">
          <div className="reel-progress h-full w-full origin-left bg-sand" />
        </div>

        {/* сцены с текстом (стопкой, крестфейд по скроллу) */}
        {SCENES.map((s, i) => (
          <div
            key={i}
            className={`scene-${i} pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center`}
          >
            {i === 0 && (
              <button
                onClick={open}
                aria-label="Смотреть процесс"
                className="group pointer-events-auto relative mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-hair bg-ink/40 backdrop-blur transition-transform duration-500 hover:scale-105"
              >
                <span className="absolute h-20 w-20 animate-ping rounded-full border border-sand/30" />
                <Play className="ml-1 h-6 w-6 fill-bone text-bone" strokeWidth={0} />
              </button>
            )}
            <p className="eyebrow mb-5">{s.tag}</p>
            <h2 className="mx-auto max-w-3xl font-display text-[clamp(2rem,6vw,4.6rem)] font-semibold leading-[1.0] tracking-tightest">
              {s.title}
            </h2>
            <p className="mx-auto mt-6 max-w-md font-sans text-base leading-relaxed text-bone-dim">
              {s.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}