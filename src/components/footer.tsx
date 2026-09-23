import { site } from "@/lib/site";
import { ButtonLink, TextLink } from "@/components/links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <p className="index">
          <span>05</span> / Start something
        </p>
        <h2 className="display display-footer">
          Have something
          <br />
          in mind?
        </h2>
        <ButtonLink href="/start">Start with a blank page</ButtonLink>
        <div className="footer-bottom">
          <div>
            <p className="footer-domain">{site.domain}</p>
            <p>{site.location}</p>
            <p>Working everywhere</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <TextLink href="/work">Selected work</TextLink>
            <TextLink href="/thinking">Thinking</TextLink>
          </nav>
          <p className="footer-copy">© {year} Blankpage</p>
        </div>
        <p className="footer-egg">This page wasn&apos;t always here.</p>
      </div>
    </footer>
  );
}
