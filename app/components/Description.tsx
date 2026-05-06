"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { property } from "@/app/config/property";

gsap.registerPlugin(ScrollTrigger);

const ROTATIONS = ["-1.8deg", "2.2deg", "-1.1deg", "2.8deg", "-2.4deg", "1.5deg", "-1.9deg", "2.1deg", "-1.3deg", "2.5deg"];
const N = property.descriptionCards.length;

export function Description() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const previewSlidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const polaroidRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const currentIndexRef = useRef(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    polaroidRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.transform = `rotate(${ROTATIONS[i % ROTATIONS.length]}) scale(${i === 0 ? 1.12 : 1})`;
    });

    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${(track.scrollWidth - window.innerWidth) * 10}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const floatIndex = self.progress * (N - 1);
          previewSlidesRef.current.forEach((slide, i) => {
            if (!slide) return;
            const dist = Math.abs(floatIndex - i);
            slide.style.opacity = String(Math.max(0, 1 - dist));
          });
          polaroidRefs.current.forEach((el, i) => {
            if (!el) return;
            const dist = Math.abs(floatIndex - i);
            const scale = 1 + 0.12 * Math.max(0, 1 - dist);
            el.style.transform = `rotate(${ROTATIONS[i % ROTATIONS.length]}) scale(${scale})`;
          });
          const newIndex = Math.round(floatIndex);
          if (newIndex !== currentIndexRef.current) {
            currentIndexRef.current = newIndex;
            setCurrentIndex(newIndex);
          }
        },
      },
    });

    stRef.current = tween.scrollTrigger ?? null;
  }, { scope: sectionRef });

  function goToIndex(index: number) {
    const st = stRef.current;
    if (!st) return;
    const clamped = Math.max(0, Math.min(N - 1, index));
    const targetScroll = st.start + (clamped / (N - 1)) * (st.end - st.start);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  }

  return (
    <>
      <section ref={sectionRef} className="overflow-hidden">
        <div className="flex flex-col justify-center min-h-svh py-10 md:py-14">

          {/* Text */}
          <div className="px-6 md:px-16 lg:px-24 mb-4 md:mb-5 flex-none">
            <div className="max-w-2xl">
              <h2
                className="text-cream font-bold leading-[1.05] tracking-tight mb-3 md:mb-4"
                style={{ fontSize: "clamp(1.9rem, 3.8vw, 5rem)" }}
              >
                Miejsce, gdzie{" "}
                <span
                  className="inline-block w-20 h-9 md:w-24 md:h-10 rounded-full align-middle mx-2 bg-cover bg-center relative -top-1 opacity-90"
                  style={{ backgroundImage: "url(/images/rzepak-zoom.jpg)" }}
                  aria-hidden="true"
                />
                {" "}czas zwalnia.
              </h2>
              <p className="text-sage text-base md:text-lg leading-relaxed">
                {property.description}
              </p>
              <a
                href="#booking"
                className="inline-block mt-6 px-7 py-3 bg-amber text-forest font-semibold text-sm rounded-full hover:opacity-90 transition-opacity"
              >
                Rezerwuj
              </a>
            </div>
          </div>

          {/* Large preview */}
          <div
            className="px-6 md:px-16 lg:px-24 mb-4 md:mb-5 flex-none relative overflow-hidden"
            style={{ height: "clamp(220px, 36vh, 440px)" }}
          >
            {property.descriptionCards.map((card, i) => (
              <div
                key={i}
                ref={(el) => { previewSlidesRef.current[i] = el; }}
                className="absolute inset-x-6 md:inset-x-16 lg:inset-x-24 inset-y-0"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <img
                  src={card.image}
                  alt={card.caption}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-black/65 to-transparent">
                  <p className="text-white font-semibold text-sm leading-snug">{card.caption}</p>
                  <p className="text-white/55 text-xs mt-0.5">{card.note}</p>
                </div>
              </div>
            ))}

            {/* Navigation arrows */}
            <button
              onClick={() => goToIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="absolute left-9 md:left-20 lg:left-28 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/55 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
              aria-label="Poprzednie zdjęcie"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => goToIndex(currentIndex + 1)}
              disabled={currentIndex === N - 1}
              className="absolute right-9 md:right-20 lg:right-28 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/55 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
              aria-label="Następne zdjęcie"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Dot counter */}
            <div className="absolute bottom-4 right-9 md:right-20 lg:right-28 z-10 flex gap-1.5">
              {property.descriptionCards.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentIndex ? "bg-white scale-125" : "bg-white/40 hover:bg-white/70"}`}
                  aria-label={`Zdjęcie ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Polaroid strip */}
          <div
            ref={trackRef}
            className="flex gap-3 md:gap-4 px-6 md:px-16 lg:px-24 pb-4 will-change-transform"
            style={{ width: "max-content" }}
          >
            {property.descriptionCards.map((card, i) => (
              <div
                key={i}
                ref={(el) => { polaroidRefs.current[i] = el; }}
                className="flex-none"
                style={{ transform: `rotate(${ROTATIONS[i % ROTATIONS.length]})` }}
              >
                <div
                  className="bg-white shadow-[0_4px_24px_rgba(0,0,0,0.13),0_1px_4px_rgba(0,0,0,0.08)] flex flex-col"
                  style={{ width: "clamp(110px, 13vw, 160px)" }}
                >
                  <div
                    className="overflow-hidden bg-card"
                    style={{ height: "clamp(75px, 11vh, 140px)" }}
                  >
                    <img
                      src={card.image}
                      alt={card.caption}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-2 pt-1.5 pb-2">
                    <p className="text-[#1b1e18] font-semibold text-[10px] leading-snug">
                      {card.caption}
                    </p>
                    <p className="text-[#6b7c63] text-[9px] mt-0.5 leading-snug">
                      {card.note}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Stats — poza sekcją pinowaną przez GSAP */}
      <div className="px-6 md:px-16 lg:px-24 py-10 md:py-14">
        <div className="flex flex-wrap gap-6 md:gap-10 text-sm border-t border-cream/15 pt-5 md:pt-8">
          {property.stats.map((stat) => (
            <div key={stat.label}>
              <p
                className="text-amber font-bold"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.8rem)" }}
              >
                {stat.value}
              </p>
              <p className="text-sage mt-1 text-xs md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
