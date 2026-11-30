import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/frame";
import { site } from "@/lib/site";
import styles from "./government.module.css";

export const metadata: Metadata = {
  title: "Government IT",
  description: "Public-sector portals, systems integration and managed software delivery from Blankpage.",
  alternates: { canonical: "/government" },
};

const services = [
  ["Public portals", "Accessible, multilingual websites and self-service portals for citizens and staff."],
  ["Workflow systems", "Digitisation, approvals, reporting and integration with existing systems."],
  ["Operations and maintenance", "Release management, incident response, documentation and transition support."],
];

export default function GovernmentPage() {
  return (
    <Frame>
      <main className="wrap">
        <section className={styles.hero}>
          <p className={styles.kicker}>Government IT · India</p>
          <h1>Software for public services.</h1>
          <p>Blankpage pursues government IT projects and manages delivery from scope and acceptance criteria through deployment and support.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={`mailto:${site.email}?subject=Government%20IT%20enquiry`}>Discuss a project</a>
            <Link href="/government/workspace">Open tender workspace</Link>
          </div>
        </section>
        <section className={styles.services} aria-label="Services">
          {services.map(([title, description]) => (
            <article key={title}><h2>{title}</h2><p>{description}</p></article>
          ))}
        </section>
        <section className={styles.partner}>
          <div>
            <p className={styles.kicker}>For delivery teams</p>
            <h2>Work with Blankpage.</h2>
            <p>We’re building a network of software teams for defined work packages. Partner involvement depends on the tender terms and any required buyer approval.</p>
          </div>
          <a className={styles.primary} href={`mailto:${site.email}?subject=Delivery%20partnership&body=Company%3A%0AWebsite%3A%0ASpecialisms%3A%0ARelevant%20work%3A%0ATeam%20availability%3A`}>Apply as a partner</a>
        </section>
      </main>
    </Frame>
  );
}
