import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: keyof HTMLElementTagNameMap;
}) {
  const Tag = As as "div";
  return <Tag className={cn("mx-auto w-full max-w-6xl px-6 lg:px-8", className)}>{children}</Tag>;
}
