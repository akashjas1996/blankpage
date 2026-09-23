import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Frame } from "@/components/frame";
import { TextLink } from "@/components/links";
import { getNote, notes } from "@/lib/site";

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return { title: "Thinking" };
  return {
    title: note.title,
    description: note.standfirst,
    alternates: { canonical: `/thinking/${note.slug}` },
  };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const index = notes.findIndex((item) => item.slug === note.slug);
  const next = notes[(index + 1) % notes.length];

  return (
    <Frame>
      <main className="wrap interior">
        <article className="essay">
          <p className="mono essay-meta">
            <span>Note — {note.number}</span>
            <span>{note.date}</span>
          </p>
          <h1>{note.title}</h1>
          <p className="standfirst">{note.standfirst}</p>
          {note.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="essay-next">
            <TextLink href="/thinking" variant="back">
              All notes
            </TextLink>
            {next && next.slug !== note.slug ? (
              <TextLink href={`/thinking/${next.slug}`}>{next.title}</TextLink>
            ) : null}
          </div>
        </article>
      </main>
    </Frame>
  );
}
