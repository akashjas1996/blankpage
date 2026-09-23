import type { Metadata } from "next";
import { Frame } from "@/components/frame";
import { TextLink } from "@/components/links";
import { site, stages } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Blankpage is an independent digital studio in Bhubaneswar, working everywhere.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Frame>
      <main className="wrap interior about">
        <p className="index">
          <span>04</span> / About
        </p>
        <h1 className="display display-page">
          A small studio
          <br />
          <em>for hard problems.</em>
        </h1>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              Blankpage is an independent digital studio in Bhubaneswar. We work with founders and
              teams on products that need strategy, design and engineering in the same conversation.
            </p>
            <p>
              We are small on purpose. The people thinking about the problem are the people making
              the thing. There is no separate layer whose job is to sound certain.
            </p>
            <p>
              If you have an idea, a broken product, or a page that is still empty, that is enough
              to begin. We would rather start from an honest blank than from a deck that already
              pretends to be finished.
            </p>
            <TextLink href="/start">Start something</TextLink>
          </div>
          <dl className="facts">
            <div>
              <dt>Studio</dt>
              <dd>Independent</dd>
            </div>
            <div>
              <dt>Place</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt>Reach</dt>
              <dd>Working everywhere</dd>
            </div>
            <div>
              <dt>Write</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
          </dl>
        </div>
        <ol className="quiet-stages">
          {stages.map((stage) => (
            <li key={stage.number}>
              <span className="mono">
                {stage.number} — {stage.title}
              </span>
              <p>{stage.body}</p>
            </li>
          ))}
        </ol>
      </main>
    </Frame>
  );
}
