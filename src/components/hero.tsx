"use client";

import { useEffect, useState } from "react";
import { ButtonLink, TextLink } from "@/components/links";

const WORDS = ["blank", "idea", "problem", "possibility."];

export function Hero() {
  const [live, setLive] = useState("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLive("possibility.");
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    async function run() {
      await sleep(700);
      for (let index = 0; index < WORDS.length; index += 1) {
        const word = WORDS[index];
        const last = index === WORDS.length - 1;
        for (let count = 1; count <= word.length; count += 1) {
          if (cancelled) return;
          setLive(word.slice(0, count));
          await sleep(last ? 62 : 74);
        }
        if (last) return;
        await sleep(340);
        for (let count = word.length - 1; count >= 0; count -= 1) {
          if (cancelled) return;
          setLive(word.slice(0, count));
          await sleep(34);
        }
        await sleep(140);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="hero">
      <p className="mono hero-kicker">Blankpage / Independent digital studio</p>
      <div className="hero-void">
        <p className="hero-thought" aria-hidden="true">
          <span className="hero-live">{live}</span>
          <span className="caret caret-lg" />
        </p>
      </div>
      <div className="hero-foot">
        <h1 className="display">
          What should
          <br />
          <em>we make?</em>
        </h1>
        <p className="lede">
          We turn ambitious ideas into digital products through strategy, design and engineering.
        </p>
        <div className="hero-actions">
          <ButtonLink href="/start">Start something</ButtonLink>
          <TextLink href="#work" direction="s">
            See our work
          </TextLink>
        </div>
      </div>
    </section>
  );
}
