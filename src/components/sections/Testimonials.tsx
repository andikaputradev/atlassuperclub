"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/data";

const AUTOPLAY_INTERVAL_MS = 6000;

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % TESTIMONIALS.length);
  }, []);

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const intervalId = setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [isPaused, goToNext]);

  const active = TESTIMONIALS[activeIndex];

  if (!active) {
    return null;
  }

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">In Their Words</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">From The World&apos;s Stages</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="relative mx-auto mt-16 max-w-3xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <Quote className="mx-auto h-8 w-8 text-gold/60" aria-hidden="true" />

            <div
              role="region"
              aria-live="polite"
              aria-label="Guest testimonials"
              className="mt-6 min-h-[220px] sm:min-h-[180px]"
            >
              <AnimatePresence mode="wait">
                <motion.figure
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="text-center"
                >
                  <blockquote className="font-serif text-xl leading-relaxed text-white sm:text-2xl">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-light text-smoke">
                    <span className="text-gold">{active.name}</span> &middot; {active.role}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-center gap-6">
              <button
                type="button"
                data-cursor-hover
                aria-label="Previous testimonial"
                onClick={goToPrevious}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((testimonial, index) => (
                  <button
                    key={testimonial.id}
                    type="button"
                    data-cursor-hover
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === activeIndex ? "w-6 bg-gold" : "w-1.5 bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                data-cursor-hover
                aria-label="Next testimonial"
                onClick={goToNext}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
