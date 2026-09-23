"use client";

import { useEffect, useRef, useState } from "react";

export function Philosophy() {
  const line = useRef<HTMLParagraphElement>(null);
  const [struck, setStruck] = useState(false);

  useEffect(() => {
    const node = line.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStruck(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setStruck(true);
      },
      { threshold: 0.7 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="philosophy">
      <div className="wrap">
        <h2 className="statement">
          We don&apos;t start with{" "}
          <span className={struck ? "strike is-struck" : "strike"}>technology.</span>
        </h2>
        <p className="statement statement-next" ref={line}>
          We start with <em>the problem.</em>
        </p>
        <p className="support">
          Technology changes. Frameworks change. Interfaces change. Good thinking survives all
          three.
        </p>
      </div>
    </section>
  );
}
