"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HERO_BACKGROUND_IMAGE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function ImmersiveExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !imageRef.current) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        imageRef.current,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section id="experience" ref={sectionRef} className="relative h-screen overflow-hidden">
      <div ref={imageRef} className="absolute inset-x-0 -top-[15%] h-[130%]">
        <Image
          src={HERO_BACKGROUND_IMAGE}
          alt="Atlas Super Club VVIP balcony overlooking the mainstage"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-void/55" />

      <Container className="relative z-10 flex h-full items-center">
        <Reveal className="max-w-xl">
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">The Experience</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            An Atmosphere Engineered For The Senses
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-smoke">
            A private VVIP balcony floats above the crowd, offering an unobstructed view of the
            mainstage&apos;s state-of-the-art laser and lighting rig. Every element of the room,
            from the sound system tuning to the airflow, is calibrated for a single purpose: total
            immersion, from the first set to sunrise.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
