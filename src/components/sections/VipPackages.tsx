import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Container";
import { VIP_PACKAGES } from "@/lib/data";

export function VipPackages() {
  return (
    <section id="vip" className="py-24 sm:py-32">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">VIP Packages</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Exclusive Table Experiences</h2>
          <p className="mt-4 text-base font-light leading-relaxed text-smoke">
            Three ways to command the room, each engineered around a different vantage point on
            the Atlas mainstage.
          </p>
        </Reveal>

        <div role="list" className="mt-16 grid gap-6 lg:grid-cols-3">
          {VIP_PACKAGES.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 0.15} className="h-full">
              <div
                role="listitem"
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-8 shadow-[0_0_30px_rgba(217,163,95,0.08)] backdrop-blur-md"
              >
                <span className="text-xs font-light uppercase tracking-[0.35em] text-gold">
                  {pkg.tier}
                </span>
                <h3 className="mt-4 font-serif text-2xl">{pkg.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-smoke">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm font-light text-white">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <p className="mt-8 border-t border-white/10 pt-6 text-sm font-medium text-gold">
                  {pkg.price}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
