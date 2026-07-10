import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MenuModal } from "@/components/sections/MenuModal";
import type { MenuCategory } from "@/types";

const categories: MenuCategory[] = [
  {
    id: "signature-cocktails",
    title: "Signature Cocktails",
    items: [{ name: "Atlas Old Fashioned", price: "Rp 185.000" }],
  },
];

describe("MenuModal", () => {
  it("renders nothing when closed", () => {
    render(<MenuModal open={false} onClose={vi.fn()} categories={categories} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders menu categories and items when open", () => {
    render(<MenuModal open onClose={vi.fn()} categories={categories} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Signature Cocktails")).toBeInTheDocument();
    expect(screen.getByText("Atlas Old Fashioned")).toBeInTheDocument();
    expect(screen.getByText("Rp 185.000")).toBeInTheDocument();
  });

  it("calls onClose when the Escape key is pressed", () => {
    const onClose = vi.fn();
    render(<MenuModal open onClose={onClose} categories={categories} />);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when a close control is clicked", () => {
    const onClose = vi.fn();
    render(<MenuModal open onClose={onClose} categories={categories} />);

    const [firstCloseButton] = screen.getAllByRole("button", { name: "Close menu" });
    if (!firstCloseButton) {
      throw new Error("Expected at least one 'Close menu' control to be rendered.");
    }
    fireEvent.click(firstCloseButton);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("locks body scroll while open and restores it on close", () => {
    const { unmount } = render(<MenuModal open onClose={vi.fn()} categories={categories} />);
    expect(document.body.style.overflow).toBe("hidden");

    unmount();
    expect(document.body.style.overflow).toBe("");
  });
});
