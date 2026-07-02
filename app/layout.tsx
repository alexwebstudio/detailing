import type { Metadata } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { BookingProvider } from "@/components/providers/Booking";
import "./globals.css";

const display = localFont({
  src: "./fonts/Unbounded.ttf",
  variable: "--font-display",
  display: "swap",
  weight: "300 800",
});

const sans = localFont({
  src: "./fonts/Inter.ttf",
  variable: "--font-sans",
  display: "swap",
  weight: "300 700",
});

export const metadata: Metadata = {
  title: "OBSIDIAN — детейлинг-студия премиум-класса",
  description:
    "Коррекция лака, керамическая защита и уход за автомобилями премиум-класса. Доводим каждую панель до зеркала и проверяем под раскосым светом.",
  metadataBase: new URL("https://obsidian-detailing.vercel.app"),
  openGraph: {
    title: "OBSIDIAN — детейлинг-студия премиум-класса",
    description:
      "Коррекция, защита и уход за автомобилями премиум-класса.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${sans.variable}`}
    >
      <body>
        <div className="grain" aria-hidden />
        <BookingProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </BookingProvider>
      </body>
    </html>
  );
}
