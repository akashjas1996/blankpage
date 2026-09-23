import type { Metadata } from "next";
import { CapabilityIndex } from "@/components/capabilities";
import { Frame } from "@/components/frame";
import { TextLink } from "@/components/links";

export const metadata: Metadata = {
  title: "What we make",
  description:
    "Think, design, build and evolve. Blankpage turns ambitious ideas into digital products.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  return (
    <Frame>
      <main className="wrap interior">
        <p className="index">
          <span>02</span> / What we do
        </p>
        <h1 className="display display-page">
          What can we
          <br />
          <em>make together?</em>
        </h1>
        <p className="deck">
          Four kinds of work. Most projects need more than one. We stay with the problem across all
          of them.
        </p>
        <CapabilityIndex />
        <p className="section-more">
          <TextLink href="/start">Start with what you have</TextLink>
        </p>
      </main>
    </Frame>
  );
}
