import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import type { FeaturedItem } from "@/types";

interface FeaturedOfferingsProps {
  items: FeaturedItem[];
  onOpenMenu: () => void;
}

export function FeaturedOfferings({ items, onOpenMenu }: FeaturedOfferingsProps) {
  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">Featured Offerings</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Signature Pours &amp; Bottle Service</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <button
            type="button"
            data-cursor-hover
            onClick={onOpenMenu}
            className="rounded-full border border-gold px-6 py-3 text-sm font-medium text-gold transition-colors duration-300 hover:bg-gold hover:text-void"
          >
            View Full Menu
          </button>
        </Reveal>
      </div>

      <div role="list" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.08} className="h-full">
            <div
              role="listitem"
              className="group h-full rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(217,163,95,0.06)] backdrop-blur-md"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-lg">{item.name}</h3>
                  <span className="whitespace-nowrap text-sm font-medium text-gold">{item.price}</span>
                </div>
                <p className="mt-2 text-sm font-light leading-relaxed text-smoke">{item.description}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
