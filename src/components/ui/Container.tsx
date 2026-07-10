import type { ReactNode } from "react";

import { cx } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}

export function Container({ children, className, as = "div" }: ContainerProps) {
  const Component = as;

  return (
    <Component className={cx("mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-10", className)}>
      {children}
    </Component>
  );
}
