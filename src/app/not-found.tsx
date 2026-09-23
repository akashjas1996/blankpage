import type { Metadata } from "next";
import { Missing } from "@/components/missing";

export const metadata: Metadata = {
  title: "This page is blank",
};

export default function NotFound() {
  return <Missing withBrand />;
}
