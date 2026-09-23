import type { Metadata } from "next";
import { Frame } from "@/components/frame";
import { TextLink } from "@/components/links";

export const metadata: Metadata = {
  title: "Selected work",
  description: "Selected work from Blankpage. Nothing here yet.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <Frame>
      <main className="wrap interior">
        <p className="index">
          <span>01</span> / Work
        </p>
        <h1 className="display display-page">Selected work</h1>
        <p className="deck">Nothing here yet. The page is open.</p>
        <p className="section-more">
          <TextLink href="/start">Start something</TextLink>
        </p>
      </main>
    </Frame>
  );
}
