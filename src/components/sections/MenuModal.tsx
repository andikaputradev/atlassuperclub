"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import type { MenuCategory } from "@/types";

interface MenuModalProps {
  open: boolean;
  onClose: () => void;
  categories: MenuCategory[];
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function MenuModal({ open, onClose, categories }: MenuModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previouslyFocusedElement.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusableElements.length === 0) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedElement.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Atlas Super Club full menu"
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-void/80 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0d0d0d]/90 p-6 shadow-[0_0_60px_rgba(217,163,95,0.15)] backdrop-blur-xl sm:p-10"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">Atlas Super Club</p>
            <h2 className="mt-3 font-serif text-3xl">Full Menu</h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            data-cursor-hover
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 space-y-10">
          {categories.map((category) => (
            <section key={category.id} aria-labelledby={`${category.id}-heading`}>
              <h3 id={`${category.id}-heading`} className="font-serif text-xl text-gold">
                {category.title}
              </h3>
              <ul className="mt-5 space-y-4">
                {category.items.map((item) => (
                  <li key={item.name} className="flex items-baseline gap-3">
                    <span className="whitespace-nowrap text-sm font-light text-white">{item.name}</span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 border-b border-dashed border-white/20"
                    />
                    <span className="whitespace-nowrap text-sm font-medium text-smoke">{item.price}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
