"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1600;

type CountUpProps = {
  value: number;
  locale: string;
  fractionDigits?: number;
  suffix?: string;
};

export function CountUp({ value, locale, fractionDigits = 0, suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
        setCurrent(value * (1 - (1 - progress) ** 4));
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        }
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(current);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}
