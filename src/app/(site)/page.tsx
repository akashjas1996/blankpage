import { Frame } from "@/components/frame";
import { Hero } from "@/components/hero";
import { TextLink } from "@/components/links";
import { Philosophy } from "@/components/philosophy";

export default function HomePage() {
  return (
    <Frame>
      <main>
        <div className="wrap">
          <Hero />
        </div>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap quiet-make">
            <h2 id="work-title" className="quiet-line">Software for public services.</h2>
            <p>We pursue government IT work in portals, workflow systems and ongoing support.</p>
            <TextLink href="/government">Government IT and delivery partnerships</TextLink>
          </div>
        </section>
        <section className="section" aria-labelledby="make-title">
          <div className="wrap quiet-make">
            <p className="index">
              <span>02</span> / What we do
            </p>
            <h2 id="make-title" className="quiet-line">
              Think. Design. Build. Evolve.
            </h2>
            <TextLink href="/capabilities">What we make</TextLink>
          </div>
        </section>

        <Philosophy />
      </main>
    </Frame>
  );
}
