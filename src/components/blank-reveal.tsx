"use client";

import { useEffect, useState } from "react";
import { PageLink } from "@/components/page-link";

export function BlankReveal() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOn(true);
      return;
    }
    const timer = window.setTimeout(() => setOn(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="blank">
      <div className={on ? "blank-late is-on" : "blank-late"}>
        <p>What were you expecting?</p>
        <PageLink href="/" variant="back">
          Go back
        </PageLink>
      </div>
    </main>
  );
}
