"use client";

import { useEffect, useState } from "react";
import { Caret } from "@/components/icons";
import { stages } from "@/lib/site";

export function Process() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number((visible.target as HTMLElement).dataset.stage);
        if (!Number.isNaN(index)) setActive(index);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0.2, 0.5, 0.8] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="process" aria-labelledby="process-title">
      <div className="wrap process-grid">
        <div className="process-sticky">
          <p className="index">
            <span>03</span> / How we work
          </p>
          <h2 id="process-title" className="section-title">
            How we work
            <Caret />
          </h2>
          <p className="process-lead">Five marks on an empty page. Each one adds something.</p>
          <Canvas stage={active} />
        </div>
        <ol className="stages">
          {stages.map((stage, index) => (
            <li
              key={stage.number}
              className={index === active ? "stage is-active" : "stage"}
              data-stage={index}
            >
              <p className="mono">
                {stage.number} — {stage.title}
              </p>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Canvas({ stage }: { stage: number }) {
  return (
    <div className="canvas" data-stage={stage} aria-hidden="true">
      <div className="canvas-sheet">
        <span className="canvas-dot" />
        <div className="canvas-notes">
          <span />
          <span />
          <span />
        </div>
        <div className="canvas-wire">
          <span />
          <span />
          <span />
        </div>
        <div className="canvas-ui">
          <div className="canvas-bar">
            <strong>Page</strong>
            <i />
          </div>
          <div className="canvas-rows">
            <span>
              <b>01</b> A first mark
            </span>
            <span>
              <b>02</b> Then a structure
            </span>
          </div>
          <em className="canvas-button">Open</em>
        </div>
        <p className="canvas-tag">shipped →</p>
      </div>
    </div>
  );
}
