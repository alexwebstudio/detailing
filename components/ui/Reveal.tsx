"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** stagger direct children instead of revealing the wrapper as one block */
  stagger?: boolean;
  y?: number;
  delay?: number;
  as?: "div" | "section" | "header" | "ul" | "li" | "span";
};

export default function Reveal({
  children,
  className,
  stagger = false,
  y = 28,
  delay = 0,
  as = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      const targets = stagger
        ? Array.from(ref.current.children)
        : ref.current;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.1,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.09 : 0,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
        },
      });
    },
    { scope: ref },
  );

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
