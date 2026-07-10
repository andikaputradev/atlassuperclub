"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef, type MouseEvent } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { Container } from "@/components/ui/Container";
import { HERO_BACKGROUND_IMAGE, HERO_VIDEO_SRC } from "@/lib/data";

const HEADLINE_LINES = [
  { id: "line-1", content: "Redefining Bali's" },
  { id: "line-2", content: "Nightlife" },
  { id: "line-3", content: "Experience" },
];

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const videoCardRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lines = gsap.utils.toArray<HTMLElement>(".hero-line");
      const chrome = gsap.utils.toArray<HTMLElement>(".hero-chrome");

      if (prefersReducedMotion) {
        gsap.set([...lines, ...chrome], { opacity: 1, y: 0 });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

      timeline
        .fromTo(lines, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, stagger: 0.16 })
        .fromTo(chrome, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 }, "-=0.8");

      if (videoCardRef.current) {
        gsap.to(videoCardRef.current, {
          y: 18,
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.6,
        });
      }
    },
    { scope: containerRef },
  );

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    scrollTo(href, { offset: -88 });
  };

  return (
    <section ref={containerRef} className="relative flex min-h-screen items-center overflow-hidden bg-void">
      <div className="absolute inset-0">
        <Image
          src={HERO_BACKGROUND_IMAGE}
          alt="Atlas Super Club mainstage bathed in gold light"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(7,7,7,0.9)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/60 to-transparent" />
      </div>

      <Container className="relative z-10 grid gap-16 py-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10">
        <div>
          <p className="hero-chrome mb-6 text-xs font-light uppercase tracking-[0.4em] text-smoke">
            Canggu &middot; Bali
          </p>

          <h1 className="font-serif text-[38px] leading-[1.05] sm:text-[46px] lg:text-[50px]">
            {HEADLINE_LINES.map((line) => (
              <span key={line.id} className="hero-line block overflow-hidden">
                {line.id === "line-2" ? (
                  <>
                    <span className="bg-gradient-to-r from-gold to-burnt bg-clip-text text-transparent">
                      Ultimate
                    </span>{" "}
                    {line.content}
                  </>
                ) : (
                  line.content
                )}
              </span>
            ))}
          </h1>

          <p className="hero-chrome mt-8 max-w-md text-base font-light leading-relaxed text-smoke">
            Where world-class DJs, panoramic ocean views, and Bali&apos;s most exclusive guest list
            collide until sunrise.
          </p>

          <div className="hero-chrome mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#reservations"
              data-cursor-hover
              onClick={(event) => handleAnchorClick(event, "#reservations")}
              className="rounded-full border border-gold bg-gold px-7 py-3.5 text-sm font-medium text-void transition-colors duration-300 hover:bg-transparent hover:text-gold"
            >
              Book VIP Table
            </a>
            <a
              href="#menu"
              data-cursor-hover
              onClick={(event) => handleAnchorClick(event, "#menu")}
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              Explore The Menu
            </a>
          </div>
        </div>

        <div className="hero-chrome flex justify-center lg:justify-end">
          <div
            ref={videoCardRef}
            className="relative aspect-[4/5] w-full max-w-[450px] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_40px_rgba(217,163,95,0.12)] backdrop-blur-md"
          >
            <video
              className="h-full w-full object-cover"
              src={HERO_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-void/60 px-4 py-3 backdrop-blur-md">
              <p className="font-serif text-sm italic text-gold">
                VVIP Exclusive: Dom Pérignon Luminous Reserve
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
