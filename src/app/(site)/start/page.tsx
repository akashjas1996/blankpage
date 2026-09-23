import type { Metadata } from "next";
import { Suspense } from "react";
import { Frame } from "@/components/frame";
import { StartForm } from "@/components/start-form";

export const metadata: Metadata = {
  title: "Start something",
  description: "Tell Blankpage what you're thinking. It doesn't need to be figured out yet.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return (
    <Frame>
      <main className="wrap interior start">
        <div className="start-intro">
          <p className="index">
            <span>05</span> / Start something
          </p>
          <h1 className="display display-page">
            What&apos;s on your
            <br />
            <em>blank page?</em>
          </h1>
          <p className="deck">
            Tell us what you&apos;re thinking. It doesn&apos;t need to be figured out yet.
          </p>
        </div>
        <Suspense fallback={<p className="mono">The page is open.</p>}>
          <StartForm />
        </Suspense>
      </main>
    </Frame>
  );
}
