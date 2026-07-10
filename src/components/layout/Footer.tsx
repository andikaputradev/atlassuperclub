import { Mail, MapPin, Phone } from "lucide-react";
import type { SVGProps } from "react";

import { GuestlistSignupForm } from "@/components/layout/GuestlistSignupForm";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS } from "@/lib/data";

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-void">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p className="font-serif text-2xl tracking-[0.2em] text-white">ATLAS</p>
          <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-smoke">
            A cinematic super club experience on Bali&apos;s southern coast, where world-class
            production meets tropical nightlife.
          </p>
          <div className="mt-6 space-y-3 text-sm font-light text-smoke">
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              Seminyak, Bali, Indonesia
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href="https://wa.me/6285728337030" className="transition-colors hover:text-gold">
                +62 857-2833-7030
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href="mailto:wahyuandikaputra.co.id@gmail.com" className="transition-colors hover:text-gold">
                wahyuandikaputra.co.id@gmail.com
              </a>
            </p>
            <p className="flex items-center gap-3">
              <InstagramIcon className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a
                href="https://www.instagram.com/w.andikaputraa"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold"
              >
                @atlassuperclub
              </a>
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <p className="text-xs font-light uppercase tracking-[0.3em] text-gold">Navigate</p>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-light text-smoke transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div>
          <p className="text-xs font-light uppercase tracking-[0.3em] text-gold">VIP Guestlist</p>
          <p className="mt-3 text-sm font-light leading-relaxed text-smoke">
            Join the guestlist for early access to lineup announcements and priority entry.
          </p>
          <GuestlistSignupForm />
        </div>
      </Container>

      <Container className="border-t border-white/10 py-6">
        <p className="text-xs font-light text-smoke">
          &copy; {currentYear} Atlas Super Club. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
