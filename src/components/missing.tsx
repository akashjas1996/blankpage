import { TextLink } from "@/components/links";

export function Missing({ withBrand = false }: { withBrand?: boolean }) {
  return (
    <main className="missing">
      <div className="wrap">
        {withBrand ? (
          <p className="missing-brand">
            <TextLink href="/" variant="back">
              blankpage
            </TextLink>
          </p>
        ) : null}
        <h1 className="display">
          Well,
          <br />
          <em>this page really is blank.</em>
        </h1>
        <p className="missing-quiet">Nothing here yet.</p>
        <TextLink href="/" variant="back">
          Go somewhere useful
        </TextLink>
      </div>
    </main>
  );
}
