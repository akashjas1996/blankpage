import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "turn" | "back" | "project";

const types: Record<Variant, string[]> = {
  turn: ["page-turn"],
  back: ["page-back"],
  project: ["project"],
};

export function PageLink({
  variant = "turn",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} transitionTypes={types[variant]} />;
}
