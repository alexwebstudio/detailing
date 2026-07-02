"use client";

import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(".about-panel-inner", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="edge scroll-mt-24 py-28 md:py-40">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <Reveal stagger>
            <p className="eyebrow mb-8">О студии</p>
            <h2 className="max-w-2xl font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest text-balance">
              Мы относимся к чужому автомобилю строже, чем к своему.
            </h2>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-bone-dim">
              OBSIDIAN — это не конвейер. Каждую машину ведёт один мастер: от
              замера толщины лака до финальной проверки под лампой. Мы не
              торопимся и не добиваем кромки ради сроков — поверхность должна
              жить годами, а не до первой мойки.
            </p>
            <p className="mt-5 max-w-xl font-sans leading-relaxed text-mute">
              Работаем только с проверенными составами и плёнками, фиксируем
              каждый этап и честно говорим, что автомобилю нужно, а что — нет.
            </p>

            <div className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-hair pt-8">
              {[
                { k: "1 мастер", v: "на один автомобиль" },
                { k: "Замер ЛКП", v: "перед каждой работой" },
                { k: "Договор", v: "и гарантия на покрытия" },
              ].map((it) => (
                <div key={it.k}>
                  <div className="font-display text-xl font-semibold tracking-tightest">
                    {it.k}
                  </div>
                  <div className="mt-1 font-sans text-sm text-mute">{it.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Reveal className="about-panel h-[360px] overflow-hidden rounded-2xl border border-hair md:h-[560px]">\
            <img
              src="/about.jpg"
              alt="Студия OBSIDIAN"
              className="absolute inset-0 z-[1] h-full w-full object-cover"
            />
            <div className="about-panel-inner gloss h-[125%] w-full">
              <div className="absolute inset-0 vignette" />
              <span className="absolute bottom-6 left-6 z-[3] font-sans text-[0.7rem] uppercase tracking-label text-sand">
                под светом видно всё
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
