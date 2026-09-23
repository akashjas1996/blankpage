"use client";

import { useRef } from "react";
import { ViewTransition } from "react";
import { ChallengeFigure, DiscoverFigure } from "@/components/figures";
import { PageLink } from "@/components/page-link";
import type { Project } from "@/lib/site";

export function ProjectSpread({
  project,
  reversed = false,
  quiet = false,
}: {
  project: Project;
  reversed?: boolean;
  quiet?: boolean;
}) {
  const tag = useRef<HTMLSpanElement>(null);

  function move(event: React.MouseEvent<HTMLAnchorElement>) {
    const el = tag.current;
    if (!el) return;
    el.style.transform = `translate3d(${event.clientX + 18}px, ${event.clientY + 18}px, 0)`;
  }

  const Figure = project.figure === "discover" ? DiscoverFigure : ChallengeFigure;

  return (
    <PageLink
      href={`/work/${project.slug}`}
      variant="project"
      className={reversed ? "spread spread-reverse" : "spread"}
      aria-label={`${project.title}. ${project.lede}`}
      onMouseMove={move}
    >
      <ViewTransition name={`project-${project.slug}`} share="auto" enter="none" exit="none">
        <div className="spread-visual">
          <Figure label={`FIG. ${project.number.slice(1)}`} />
          {quiet ? null : <p className="annotation">{project.annotation}</p>}
        </div>
      </ViewTransition>
      <div className="spread-copy">
        <p className="mono spread-kicker">
          <span>BP / {project.number}</span>
          <span>{project.year}</span>
        </p>
        <h3 className="spread-title">{project.title}</h3>
        <p className="spread-lede">{project.lede}</p>
        {quiet ? null : (
          <ul className="disciplines">
            {project.disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {quiet ? null : (
          <p className="spread-go">
            View project <span aria-hidden="true">→</span>
          </p>
        )}
      </div>
      <span ref={tag} className="view-tag">
        View ↗
      </span>
    </PageLink>
  );
}
