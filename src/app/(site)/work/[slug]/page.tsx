import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ChallengeFigure, DiscoverFigure } from "@/components/figures";
import { Frame } from "@/components/frame";
import { TextLink } from "@/components/links";
import { getProject, projects } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Work" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const Figure = project.figure === "discover" ? DiscoverFigure : ChallengeFigure;
  const more = projects.find((item) => item.slug !== project.slug);

  return (
    <Frame>
      <main className="wrap interior case">
        <p className="index">
          <span>BP / {project.number}</span>
          <span className="index-gap">{project.date}</span>
        </p>
        <h1 className="display display-page">{project.title}</h1>
        <p className="deck">{project.lede}</p>
        <ul className="disciplines disciplines-case">
          {project.disciplines.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ViewTransition name={`project-${project.slug}`} share="auto" enter="none" exit="none">
          <div className="case-figure">
            <Figure label={`FIG. ${project.number.slice(1)}`} />
            <p className="annotation">{project.annotation}</p>
          </div>
        </ViewTransition>

        <div className="chapters">
          {project.chapters.map((chapter, index) => (
            <article key={chapter.key} className="chapter">
              <h2>
                <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                {chapter.title}
              </h2>
              <div>
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="case-next">
          <TextLink href="/work" variant="back">
            All work
          </TextLink>
          {more ? <TextLink href={`/work/${more.slug}`}>{more.title}</TextLink> : null}
        </div>
      </main>
    </Frame>
  );
}
