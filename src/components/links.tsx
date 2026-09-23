import { Arrow } from "@/components/icons";
import { PageLink } from "@/components/page-link";

export function ButtonLink({
  href,
  children,
  variant = "turn",
}: {
  href: string;
  children: string;
  variant?: "turn" | "back";
}) {
  return (
    <PageLink href={href} variant={variant} className="button">
      <span>{children}</span>
      <Arrow kind="ne" />
    </PageLink>
  );
}

export function TextLink({
  href,
  children,
  variant = "turn",
  direction = "e",
}: {
  href: string;
  children: string;
  variant?: "turn" | "back";
  direction?: "e" | "s";
}) {
  const className = direction === "s" ? "text-link text-link-down" : "text-link";

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        <span>{children}</span>
        <Arrow kind={direction} />
      </a>
    );
  }

  return (
    <PageLink href={href} variant={variant} className={className}>
      <span>{children}</span>
      <Arrow kind={direction} />
    </PageLink>
  );
}
