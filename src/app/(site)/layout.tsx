import type { ReactNode } from "react";
import { Effects } from "@/components/effects";
import { Header } from "@/components/header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <div id="content">{children}</div>
      <Effects />
    </>
  );
}
