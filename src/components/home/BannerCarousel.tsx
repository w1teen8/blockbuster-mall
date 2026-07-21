"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMall } from "@/hooks/useMall";
import type { Promotion } from "@/types";

interface BannerCarouselProps {
  slides: Promotion[];
}

export function BannerCarousel({ slides }: BannerCarouselProps) {
  const { theme } = useMall();
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4800);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slides.length]);

  if (slides.length === 0) return null;
  const slide = slides[index];

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) setIndex((i) => (i + 1) % slides.length);
    else if (info.offset.x > 60) setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  const isSpotlight = theme.bannerStyle === "spotlight";

  return (
    <div className="px-5 pt-4">
      <div
        className="relative overflow-hidden rounded-[var(--radius-card)]"
        style={{
          background: isSpotlight
            ? `radial-gradient(120% 140% at 15% 15%, var(--hero-via) 0%, var(--hero-from) 45%, var(--hero-to) 100%)`
            : `linear-gradient(115deg, var(--hero-from) 0%, var(--hero-via) 55%, var(--hero-to) 100%)`,
          minHeight: 168,
        }}
      >
        {isSpotlight && (
          <div
            className="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full opacity-40 blur-2xl"
            style={{ background: "var(--primary)" }}
          />
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative z-10 flex min-h-[168px] cursor-grab flex-col justify-between p-5 active:cursor-grabbing"
          >
            <div className="flex items-start justify-between gap-3">
              {slide.badge && (
                <span
                  className="font-display rounded-[var(--radius-chip)] px-3 py-1 text-xs font-bold"
                  style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
                >
                  {slide.badge}
                </span>
              )}
            </div>
            <div>
              <h3 className="max-w-[80%] text-lg font-bold leading-snug" style={{ color: "#141414" }}>
                {slide.title}
              </h3>
              <p className="mt-1 max-w-[85%] text-[13px] leading-snug" style={{ color: "rgba(20,20,20,0.72)" }}>
                {slide.description}
              </p>
              <Link
                href="/promotions"
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold"
                style={{ color: "#141414" }}
              >
                Детальніше <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex justify-center gap-1.5 pb-3">
          {slides.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Слайд ${i + 1}`}
              onClick={() => setIndex(i)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === index ? 18 : 6,
                background: i === index ? "#141414" : "rgba(20,20,20,0.25)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
