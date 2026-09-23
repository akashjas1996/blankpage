import type { Metadata } from "next";
import { BlankReveal } from "@/components/blank-reveal";

export const metadata: Metadata = {
  title: "blank",
  robots: { index: false, follow: false },
};

export default function BlankPage() {
  return <BlankReveal />;
}
