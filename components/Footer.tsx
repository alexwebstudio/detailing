"use client";

import { NAV } from "@/lib/content";
import { scrollToHash } from "@/components/Nav";

export default function Footer() {
  return (
    <footer className="border-t border-hair pb-10 pt-20">
      <div className="edge">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash("#top");
              }}
              className="font-display text-[clamp(2.5rem,9vw,7rem)] font-semibold leading-none tracking-tightest text-bone"
            >
              OBSIDIAN<span className="text-sand">.</span>
            </a>
            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-mute">
              Детейлинг-студия премиум-класса. Коррекция, защита и уход за
              автомобилями, к которым относятся как к произведению.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(item.href);
                  }}
                  className="font-sans text-sm text-bone-dim transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-hair pt-6 font-sans text-xs text-mute md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} OBSIDIAN Detailing. Все права защищены.</span>
          <span>
            Демонстрационный проект · дизайн и разработка —{" "}
            <a
              href="https://alexwebstudio.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone-dim underline decoration-hair underline-offset-4 transition-colors hover:text-sand hover:decoration-sand/50"
            >
              AlexWebStudio
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
