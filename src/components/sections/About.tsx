import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { ABOUT_IMAGE } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">The Vision</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            Bali&apos;s Epicenter of After-Dark Entertainment
          </h2>
          <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-smoke">
            Atlas Super Club was conceived as more than a nightclub — it is a fully engineered
            sensory production. Every element, from the mainstage lighting rig to the acoustics of
            the sound room, was designed by the same teams behind Ibiza&apos;s and Las Vegas&apos;s most
            celebrated venues, then reimagined for Bali&apos;s tropical skyline.
          </p>
          <p className="mt-4 max-w-lg text-base font-light leading-relaxed text-smoke">
            We built Atlas for guests who expect the same precision in their nightlife as they do
            in every other part of their lives: curated guest lists, uncompromising service, and a
            production calendar built around the world&apos;s most in-demand artists.
          </p>
          <p className="mt-10 font-serif text-4xl italic text-smoke/80">Atlas Management</p>
        </Reveal>

        <Reveal delay={0.15} className="flex justify-center lg:justify-end">
          <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-full border border-white/10 shadow-[0_0_50px_rgba(217,163,95,0.15)]">
            <Image
              src={ABOUT_IMAGE}
              alt="Atlas Super Club VVIP champagne service"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
