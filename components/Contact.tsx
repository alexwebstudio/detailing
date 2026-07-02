"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Send, Check, Instagram } from "lucide-react";
import { CONTACTS, SERVICES } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Demo handler. Wire to your backend / Telegram bot in production.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-24 border-t border-hair py-28 md:py-40">
      <div className="edge">
        <Reveal className="mb-14 max-w-2xl">
          <p className="eyebrow mb-5">Контакты</p>
          <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.05] tracking-tightest">
            Запишитесь на осмотр
          </h2>
          <p className="mt-7 font-sans text-lg leading-relaxed text-bone-dim">
            Оставьте заявку — перезвоним в течение часа, обсудим автомобиль и
            подберём решение. Осмотр и расчёт бесплатны.
          </p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Info + stylised map */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col gap-5">
              <div className="relative aspect-[5/3] overflow-hidden rounded-2xl border border-hair">
                {/* Stylised map — no external keys */}
                <div className="absolute inset-0 bg-ink-800" />
                <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(236,232,223,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(236,232,223,0.06)_1px,transparent_1px)] [background-size:34px_34px]" />
                <div className="absolute left-1/2 top-[42%] h-[2px] w-[60%] -translate-x-1/2 rotate-[18deg] bg-sand/25" />
                <div className="absolute left-[30%] top-[20%] h-[70%] w-[2px] bg-bone/10" />
                <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -inset-3 animate-ping rounded-full bg-sand/20" />
                  <MapPin className="relative h-7 w-7 fill-sand/20 text-sand" strokeWidth={1.4} />
                </div>
                <span className="absolute bottom-4 left-5 font-sans text-xs uppercase tracking-label text-mute">
                  {CONTACTS.city}
                </span>
              </div>

              <div className="grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair">
                {[
                  { icon: MapPin, label: "Адрес", value: CONTACTS.address },
                  { icon: Phone, label: "Телефон", value: CONTACTS.phone },
                  { icon: Clock, label: "Часы работы", value: CONTACTS.hours },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center gap-4 bg-ink-800 px-6 py-5"
                  >
                    <row.icon className="h-5 w-5 text-sand" strokeWidth={1.4} />
                    <div>
                      <div className="font-sans text-xs uppercase tracking-label text-mute">
                        {row.label}
                      </div>
                      <div className="mt-0.5 font-sans text-bone">{row.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <a href="#" className="btn-ghost flex-1 !justify-center">
                  <Send className="h-4 w-4" strokeWidth={1.6} />
                  {CONTACTS.telegram}
                </a>
                <a href="#" className="btn-ghost flex-1 !justify-center">
                  <Instagram className="h-4 w-4" strokeWidth={1.6} />
                  Instagram
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="relative h-full rounded-2xl border border-hair bg-ink-800 p-7 md:p-10">
              {sent ? (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                  <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-sand/40 text-sand">
                    <Check className="h-7 w-7" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tightest">
                    Заявка принята
                  </h3>
                  <p className="mt-3 max-w-sm font-sans leading-relaxed text-mute">
                    Спасибо. Свяжемся с вами в ближайшее время, чтобы уточнить
                    детали и подобрать удобное время.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-ghost mt-8"
                  >
                    Отправить ещё одну
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Имя" name="name" placeholder="Как к вам обращаться" required />
                    <Field
                      label="Телефон"
                      name="phone"
                      type="tel"
                      placeholder="+7 ___ ___ __ __"
                      required
                    />
                  </div>
                  <Field label="Автомобиль" name="car" placeholder="Марка и модель" />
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
                      <option value="other">Не уверен — нужна консультация</option>
                    </select>
                  </div>
                  <button type="submit" className="btn-primary mt-1 w-full">
                    Отправить заявку
                  </button>
                  <p className="text-center font-sans text-xs text-mute">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных
                    данных.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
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
        htmlFor={name}
        className="mb-2 block font-sans text-xs uppercase tracking-label text-mute"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-hair bg-ink-900 px-4 py-3.5 font-sans text-bone placeholder:text-mute/60 outline-none transition-colors duration-300 focus:border-sand/50"
      />
    </div>
  );
}
