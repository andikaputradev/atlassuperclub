"use client";

import { Menu, X } from "lucide-react";
import { useState, type MouseEvent } from "react";

import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS } from "@/lib/data";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    scrollTo(href, { offset: -88 });
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    scrollTo(0);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-void/50 backdrop-blur-md">
        <Container className="flex h-20 items-center justify-between">
          <a
            href="#"
            data-cursor-hover
            onClick={handleLogoClick}
            className="font-serif text-xl tracking-[0.2em] text-white"
          >
            ATLAS
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor-hover
                onClick={(event) => handleNavClick(event, link.href)}
                className="text-sm font-light tracking-wide text-smoke transition-colors duration-300 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#reservations"
              data-cursor-hover
              onClick={(event) => handleNavClick(event, "#reservations")}
              className="hidden rounded-full border border-gold px-5 py-2.5 text-sm font-medium text-gold shadow-[0_0_30px_rgba(217,163,95,0.1)] transition-colors duration-300 hover:bg-gold hover:text-void sm:inline-flex"
            >
              Book VIP Table
            </a>

            <button
              type="button"
              data-cursor-hover
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </div>

      {isMobileMenuOpen ? (
        <div className="border-b border-white/10 bg-void/95 backdrop-blur-md lg:hidden">
          <Container>
            <nav aria-label="Mobile" className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className="rounded-lg px-3 py-3 text-base font-light text-smoke transition-colors hover:bg-white/5 hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reservations"
                onClick={(event) => handleNavClick(event, "#reservations")}
                className="mt-2 rounded-full border border-gold px-5 py-3 text-center text-sm font-medium text-gold"
              >
                Book VIP Table
              </a>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
