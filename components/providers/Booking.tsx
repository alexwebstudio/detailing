"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";
import { SERVICES, CONTACTS } from "@/lib/content";

type Ctx = { open: () => void; close: () => void; isOpen: boolean };
const BookingCtx = createContext<Ctx | null>(null);

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <BookingCtx.Provider value={{ open, close, isOpen }}>
      {children}
      <BookingModal isOpen={isOpen} onClose={close} />
    </BookingCtx.Provider>
  );
}

function BookingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: wire to /api/lead → Telegram in production (see README).
    setSent(true);
  };

  return (
    <AnimatePresence onExitComplete={() => setSent(false)}>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Запись в студию"
            initial={{ y: "12%", opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: "10%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-hair bg-ink-800 p-7 sm:rounded-3xl sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-hair text-bone transition-colors hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            {/* mobile drag affordance */}
            <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-bone/15 sm:hidden" />

            {sent ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center py-6 text-center">
                <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-sand/40 text-sand">
                  <Check className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-tightest">
                  Заявка принята
                </h3>
                <p className="mt-3 max-w-sm font-sans leading-relaxed text-mute">
                  Перезвоним в течение часа, чтобы уточнить детали и подобрать
                  удобное время.
                </p>
                <button onClick={onClose} className="btn-primary mt-8">
                  Готово
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow mb-4">Запись · {CONTACTS.city}</p>
                <h3 className="font-display text-[clamp(1.6rem,7vw,2.2rem)] font-semibold leading-[1.02] tracking-tightest">
                  Запишитесь на осмотр
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-mute">
                  Осмотр и расчёт бесплатны. Ни к чему не обязывает.
                </p>

                <form onSubmit={submit} className="mt-7 grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <BField label="Имя" name="name" placeholder="Ваше имя" required />
                    <BField
                      label="Телефон"
                      name="phone"
                      type="tel"
                      placeholder="+7 ___ ___ __ __"
                      required
                    />
                  </div>
                  <BField label="Автомобиль" name="car" placeholder="Марка и модель" />
                  <div>
                    <label className="mb-2 block font-sans text-xs uppercase tracking-label text-mute">
                      Услуга
                    </label>
                    <select
                      name="service"
                      defaultValue=""
                      className="w-full rounded-xl border border-hair bg-ink-900 px-4 py-3.5 font-sans text-bone outline-none transition-colors duration-300 focus:border-sand/50"
                    >
                      <option value="" disabled>
                        Выберите услугу
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="other">Нужна консультация</option>
                    </select>
                  </div>
                  <button type="submit" className="btn-primary mt-1 w-full">
                    Отправить заявку
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                  <p className="text-center font-sans text-xs text-mute">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных
                    данных.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BField({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={`b-${name}`}
        className="mb-2 block font-sans text-xs uppercase tracking-label text-mute"
      >
        {label}
      </label>
      <input
        id={`b-${name}`}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-hair bg-ink-900 px-4 py-3.5 font-sans text-bone placeholder:text-mute/60 outline-none transition-colors duration-300 focus:border-sand/50"
      />
    </div>
  );
}
