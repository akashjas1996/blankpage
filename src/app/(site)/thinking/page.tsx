import type { Metadata } from "next";
import { Frame } from "@/components/frame";
import { PageLink } from "@/components/page-link";
import { notes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thinking",
  description: "Notes from Blankpage. Observations, not a content strategy.",
  alternates: { canonical: "/thinking" },
};

export default function ThinkingPage() {
  return (
    <Frame>
      <main className="wrap interior">
        <p className="index">
          <span>Thinking</span>
        </p>
        <h1 className="display display-page">
          Notes, not a
          <br />
          <em>content strategy.</em>
        </h1>
        <ol className="contents">
          {notes.map((note) => (
            <li key={note.slug}>
              <PageLink href={`/thinking/${note.slug}`}>
                <span className="mono">{note.number}</span>
                <span className="contents-title">{note.title}</span>
                <span className="mono contents-date">{note.date}</span>
              </PageLink>
            </li>
          ))}
        </ol>
      </main>
    </Frame>
  );
}
