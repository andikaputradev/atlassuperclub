import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { GALLERY_IMAGES } from "@/lib/data";

export function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">Visual Story</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Inside Atlas</h2>
        </Reveal>

        <div
          role="list"
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px]"
        >
          {GALLERY_IMAGES.map((image, index) => (
            <Reveal key={image.id} delay={index * 0.07} className={image.className}>
              <div
                role="listitem"
                className="group relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/10"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="absolute bottom-4 left-4 right-4 text-sm font-light text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {image.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
