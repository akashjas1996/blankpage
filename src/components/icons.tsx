export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path d="M6 7h13M6 7v19h20" />
    </svg>
  );
}

export function Arrow({ kind = "ne" }: { kind?: "ne" | "e" | "s" }) {
  if (kind === "s") {
    return (
      <svg className="arrow arrow-s" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M9 3.5v10" />
        <path d="M5 9.5 9 13.5l4-4" />
      </svg>
    );
  }

  if (kind === "e") {
    return (
      <svg className="arrow arrow-e" viewBox="0 0 24 18" aria-hidden="true">
        <path className="arrow-shaft" d="M2 9h15" />
        <path d="M13 4.5 17.5 9 13 13.5" />
      </svg>
    );
  }

  return (
    <svg className="arrow arrow-ne" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M4.5 13.5 13.5 4.5" />
      <path d="M7 4.5h6.5V11" />
    </svg>
  );
}

export function Caret() {
  return <span className="caret" aria-hidden="true" />;
}
