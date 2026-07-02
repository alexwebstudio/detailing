"use client";

import { TEAM } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 border-t border-hair py-28 md:py-40">
      <div className="edge">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow mb-5">Команда</p>
          <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest">
            Те, кто прикасается к вашему автомобилю
          </h2>
        </Reveal>

        <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <article
              key={m.id}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-hair"
            >
              <div
                className="gloss gloss--still absolute inset-0 transition-transform duration-700 ease-gloss group-hover:scale-105"
                style={{ background: m.tone }}
              >
                {m.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                    className="absolute inset-0 z-[1] h-full w-full object-cover"
                  />
                )}
                <div className="vignette absolute inset-0 z-[2]" />
              </div>

              <div className="absolute inset-0 z-[3] flex flex-col justify-end p-6">
                <h3 className="font-display text-xl font-semibold tracking-tightest">
                  {m.name}
                </h3>
                <p className="mt-1 font-sans text-sm text-sand">{m.role}</p>
                <p className="mt-3 max-h-0 overflow-hidden font-sans text-sm leading-relaxed text-bone-dim opacity-0 transition-all duration-500 ease-gloss group-hover:max-h-32 group-hover:opacity-100">
                  {m.note}
                </p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
