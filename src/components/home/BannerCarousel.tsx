"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";

import { banners } from "@/data/banners";
import { cn } from "@/lib/utils";

export function BannerCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const interactingRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (interactingRef.current) return;
      setIndex((current) => (current + 1) % banners.length);
    }, 4800);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const width = scroller.clientWidth;
    if (!width) return;
    scroller.scrollTo({ left: width * index, behavior: "smooth" });
  }, [index]);

  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const width = scroller.clientWidth;
    if (!width) return;
    const next = Math.round(scroller.scrollLeft / width);
    setIndex((current) => (current === next ? current : next));
  }, []);

  const pause = () => {
    interactingRef.current = true;
  };

  const resume = () => {
    window.setTimeout(() => {
      interactingRef.current = false;
    }, 1200);
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        onPointerDown={pause}
        onPointerUp={resume}
        onTouchStart={pause}
        onTouchEnd={resume}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth"
      >
        {banners.map((banner) => (
          <Link
            key={banner.id}
            href={banner.href}
            className={cn(
              "relative flex h-[172px] w-full shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-5 ring-1 ring-white/10",
              banner.gradient,
            )}
          >
            <span className="pointer-events-none absolute -right-3 -top-6 text-[96px] opacity-25">
              {banner.emoji}
            </span>
            <span className="pointer-events-none absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

            <span className="w-fit rounded-full bg-black/25 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/90 ring-1 ring-white/15">
              {banner.tag}
            </span>

            <div className="relative max-w-[86%]">
              <h2 className="text-balance text-[20px] font-extrabold leading-tight text-white">
                {banner.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-white/75">
                {banner.subtitle}
              </p>
              <span className="mt-2.5 inline-flex items-center gap-0.5 text-[11px] font-semibold text-white">
                {banner.ctaLabel}
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {banners.map((banner, dotIndex) => (
          <button
            key={banner.id}
            type="button"
            aria-label={`Banner ${dotIndex + 1}`}
            onClick={() => setIndex(dotIndex)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              dotIndex === index ? "w-5 bg-primary-soft" : "w-1.5 bg-white/20",
            )}
          />
        ))}
      </div>
    </div>
  );
}
