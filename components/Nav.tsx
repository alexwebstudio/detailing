"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV, CONTACTS } from "@/lib/content";
import { useBooking } from "@/components/providers/Booking";
import type Lenis from "lenis";

export function scrollToHash(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -10, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(0);
  const { open } = useBooking();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const goItem = (href: string) => {
    setMenu(false);
    setTimeout(() => scrollToHash(href), 520);
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
    exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  };
  const lineUp = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { y: "110%", transition: { duration: 0.45, ease: [0.7, 0, 0.84, 0] } },
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-700 ${
          solid && !menu ? "border-b border-hair bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="edge flex h-16 items-center justify-between md:h-20">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash("#top");
            }}
            className="font-display text-lg font-bold tracking-tightest text-bone"
          >
            OBSIDIAN<span className="text-sand">.</span>
          </a>

          <div className="flex items-center gap-3">
            <button onClick={open} className="btn-primary !px-5 !py-2.5 text-[0.82rem]">
              Записаться
            </button>
            <button
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menu}
              className="group relative z-[95] flex h-11 w-11 items-center justify-center rounded-full border border-hair text-bone transition-colors hover:border-sand/50"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 block h-px w-5 bg-current transition-all duration-500 ease-gloss ${
                    menu ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-px bg-current transition-all duration-500 ease-gloss ${
                    menu ? "w-0 opacity-0" : "w-5 opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-5 bg-current transition-all duration-500 ease-gloss ${
                    menu ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1] }}
            className="fixed inset-0 z-[85] overflow-hidden bg-ink"
          >
            {/* crossfading preview */}
            <AnimatePresence>
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="gloss absolute inset-0"
                style={{ background: NAV[active].preview }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
            <div className="vignette absolute inset-0" />

            <div className="edge relative flex h-full flex-col justify-center pt-20">
              <motion.ul
                variants={container}
                initial="hidden"
                animate="show"
                exit="exit"
                className="space-y-1 md:space-y-2"
                onMouseLeave={() => {}}
              >
                {NAV.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.button
                      variants={lineUp}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => goItem(item.href)}
                      className="group flex w-full items-baseline gap-4 py-1 text-left md:gap-7"
                    >
                      <span
                        className={`font-sans text-xs tabular-nums transition-colors duration-300 md:text-sm ${
                          active === i ? "text-sand" : "text-mute"
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-display text-[clamp(2.6rem,11vw,8rem)] font-bold leading-[0.96] tracking-tightest transition-all duration-500 ease-gloss ${
                          active === i ? "text-bone md:translate-x-3" : "text-bone-dim"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`hidden self-center font-sans text-sm text-mute transition-opacity duration-300 md:block ${
                          active === i ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        — {item.desc}
                      </span>
                    </motion.button>
                  </li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-hair pt-7 font-sans text-sm text-mute"
              >
                <span className="text-bone-dim">{CONTACTS.city}</span>
                <a href="#" className="transition-colors hover:text-bone">
                  Telegram {CONTACTS.telegram}
                </a>
                <a href="#" className="transition-colors hover:text-bone">
                  Instagram {CONTACTS.instagram}
                </a>
                <span>{CONTACTS.phone}</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
