"use client";

import { useRef } from "react";
import { ArrowDownRight, Star } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { scrollToHash } from "@/components/Nav";
import { useBooking } from "@/components/providers/Booking";
import Magnetic from "@/components/ui/Magnetic";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const spec = useRef<HTMLDivElement>(null);
  const { open } = useBooking();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Page-load orchestration
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-bg", { scale: 1.14, opacity: 0, duration: 1.6 })
        .from(".hero-rise", { y: 34, opacity: 0, duration: 1.05, stagger: 0.12 }, "-=1.05")
        .from(".hero-line span", { yPercent: 116, duration: 1.15, stagger: 0.09 }, "-=1.25");

      // Scroll parallax
      gsap.to(bg.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        yPercent: -10,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      // Cursor-reactive specular highlight (the inspection light follows the cursor)
      const el = spec.current;
      const rootEl = root.current;
      if (el && rootEl && window.matchMedia("(pointer:fine)").matches) {
        let tx = 50, ty = 35, cx = 50, cy = 35;
        const onMove = (e: PointerEvent) => {
          const r = rootEl.getBoundingClientRect();
          tx = ((e.clientX - r.left) / r.width) * 100;
          ty = ((e.clientY - r.top) / r.height) * 100;
        };
        const tick = () => {
          cx += (tx - cx) * 0.08;
          cy += (ty - cy) * 0.08;
          el.style.setProperty("--mx", cx + "%");
          el.style.setProperty("--my", cy + "%");
        };
        rootEl.addEventListener("pointermove", onMove);
        gsap.ticker.add(tick);
        return () => {
          rootEl.removeEventListener("pointermove", onMove);
          gsap.ticker.remove(tick);
        };
      }
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative flex min-h-[100svh] items-end overflow-hidden">
      {/* Cinematic gloss backdrop */}
      {/* Video backdrop */}
      <div ref={bg} className="hero-bg absolute inset-0 -z-10 scale-110">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/hero.mp4"
          poster="/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
  />
    {/* затемнение, чтобы текст читался */}
      <div className="absolute inset-0 bg-ink/55" />
  {/* блик за курсором — оставляем для фирменного эффекта */}
      <div
        ref={spec}
        className="absolute inset-0 z-[2] mix-blend-screen"
        style={{
        background:
        "radial-gradient(38vw 38vw at var(--mx,60%) var(--my,35%), rgba(255,255,255,0.16), rgba(201,182,140,0.06) 40%, transparent 64%)",
        }}
  />
      <div className="absolute inset-0 animate-drift bg-[radial-gradient(60%_50%_at_72%_28%,rgba(201,182,140,0.08),transparent_60%)]" />
      <div className="vignette absolute inset-0" />
    </div>
      <div className="hero-content edge w-full pb-16 pt-32 md:pb-24">
        <p className="eyebrow hero-rise mb-7">Детейлинг-студия · Астана</p>

        <h1 className="font-display text-[clamp(2.7rem,8.6vw,8rem)] font-bold leading-[0.94] tracking-tightest text-balance">
          <span className="hero-line block overflow-hidden">
            <span className="block">Краска,</span>
          </span>
          <span className="hero-line block overflow-hidden">
            <span className="block">которой не</span>
          </span>
          <span className="hero-line block overflow-hidden">
            <span className="block">страшен <span className="accent">свет</span>.</span>
          </span>
        </h1>

        <div className="mt-9 flex flex-col gap-9 md:flex-row md:items-end md:justify-between">
          <p className="hero-rise max-w-md font-sans text-base leading-relaxed text-bone-dim">
            Коррекция лака, керамическая защита и уход за автомобилями
            премиум-класса. Доводим каждую панель до зеркала — и проверяем
            результат под раскосым светом.
          </p>

          <div className="hero-rise flex flex-wrap items-center gap-3">
            <Magnetic>
              <button onClick={open} className="btn-primary">
                Записаться
              </button>
            </Magnetic>
            <Magnetic strength={0.3}>
              <button onClick={() => scrollToHash("#cases")} className="btn-ghost">
                Смотреть работы
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="hero-rise mt-14 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-hair pt-6 font-sans text-sm text-mute">
          <span className="flex items-center gap-2 text-bone-dim">
            <Star className="h-3.5 w-3.5 fill-sand text-sand" strokeWidth={0} />
            4.9 — средняя оценка студии
          </span>
          <span>Гарантия на покрытия до 7 лет</span>
          <span className="hidden md:inline">Работаем с 2018 года</span>
        </div>
      </div>
    </section>
  );
}
