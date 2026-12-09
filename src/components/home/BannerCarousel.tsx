"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";

import { banners } from "@/data/banners";
import { cn } from "@/lib/utils";

export function BannerCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const interactingRef = useRef(false);
  const programmaticUntilRef = useRef(0);

  const scrollToIndex = useCallback((target: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const first = scroller.children[0] as HTMLElement | undefined;
    const child = scroller.children[target] as HTMLElement | undefined;
    if (!first || !child) return;
    // Tahan pembacaan index dari scroll event selama animasi programatik
    programmaticUntilRef.current = Date.now() + 600;
    scroller.scrollTo({ left: child.offsetLeft - first.offsetLeft, behavior: "auto" });
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (interactingRef.current) return;
      setIndex((current) => (current + 1) % banners.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToIndex(index);
  }, [index, scrollToIndex]);

  const handleScroll = useCallback(() => {
    if (Date.now() < programmaticUntilRef.current) return;

    const scroller = scrollerRef.current;
    if (!scroller) return;
    const first = scroller.children[0] as HTMLElement | undefined;
    if (!first) return;

    let nearest = 0;
    let smallest = Number.POSITIVE_INFINITY;
    for (let i = 0; i < scroller.children.length; i += 1) {
      const child = scroller.children[i] as HTMLElement;
      const distance = Math.abs(child.offsetLeft - first.offsetLeft - scroller.scrollLeft);
      if (distance < smallest) {
        smallest = distance;
        nearest = i;
      }
    }

    setIndex((current) => (current === nearest ? current : nearest));
  }, []);

  const pause = () => {
    interactingRef.current = true;
  };

  const resume = () => {
    window.setTimeout(() => {
      interactingRef.current = false;
    }, 1400);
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
        className="no-scrollbar flex gap-3 overflow-x-auto"
      >
        {banners.map((banner, bannerIndex) => {
          const hasImage = Boolean(banner.image);

          return (
            <Link
              key={banner.id}
              href={banner.href}
              className={cn(
                "relative flex h-[256px] w-full shrink-0 flex-col overflow-hidden rounded-3xl bg-gradient-to-br ring-1 ring-white/10",
                banner.gradient,
              )}
            >
              {hasImage ? (
                <>
                  {/* Isi ruang sisi dengan versi blur dari poster */}
                  <Image
                    src={banner.image as string}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(max-width: 430px) 90vw, 390px"
                    className="scale-110 object-cover object-center opacity-55 blur-2xl"
                  />
                  <div className="absolute inset-0 bg-[#120105]/55" />

                  {/* Poster utuh, tidak terpotong */}
                  <Image
                    src={banner.image as string}
                    alt={banner.imageAlt ?? banner.title}
                    fill
                    sizes="(max-width: 430px) 90vw, 390px"
                    priority={bannerIndex === 0}
                    className="object-contain object-center drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
                  />

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-0.5 rounded-full brand-cta px-3 py-1.5 text-[10px] font-bold text-[#2a0a05] shadow-lg">
                    {banner.ctaLabel}
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </>
              ) : (
                <div className="relative flex h-full flex-col justify-between p-5">
                  <span className="pointer-events-none absolute -right-3 -top-6 text-[92px] opacity-25">
                    {banner.emoji}
                  </span>
                  <span className="pointer-events-none absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

                  <span className="w-fit rounded-full bg-black/30 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/90 ring-1 ring-white/15">
                    {banner.tag}
                  </span>

                  <div className="relative max-w-[88%]">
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
                </div>
              )}
            </Link>
          );
        })}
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
