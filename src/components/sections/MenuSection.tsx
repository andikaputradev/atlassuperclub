"use client";

import { useState } from "react";

import { FeaturedOfferings } from "@/components/sections/FeaturedOfferings";
import { MenuModal } from "@/components/sections/MenuModal";
import { Container } from "@/components/ui/Container";
import { FEATURED_ITEMS, MENU_CATEGORIES } from "@/lib/data";

export function MenuSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section id="menu" className="py-24 sm:py-32">
      <Container>
        <FeaturedOfferings items={FEATURED_ITEMS} onOpenMenu={() => setIsMenuOpen(true)} />
      </Container>

      <MenuModal open={isMenuOpen} onClose={() => setIsMenuOpen(false)} categories={MENU_CATEGORIES} />
    </section>
  );
}
