"use client";

import { useState } from "react";
import { TextLink } from "@/components/links";
import { prompts } from "@/lib/site";

export function Prompt() {
  const [picked, setPicked] = useState<(typeof prompts)[number] | null>(null);

  return (
    <section className="prompt">
      <div className="wrap prompt-grid">
        <h2 className="section-title">
          What do you
          <br />
          have?
        </h2>
        <div className="prompt-choices" role="listbox" aria-label="What do you have?">
          {prompts.map((item) => {
            const selected = picked?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={selected}
                className="choice"
                onClick={() => setPicked(item)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="prompt-response" aria-live="polite">
          {picked ? (
            <>
              <p className="prompt-line">{picked.response}</p>
              <TextLink href={`/start?from=${picked.id}`}>Let&apos;s give it form</TextLink>
            </>
          ) : (
            <p className="prompt-hint">Pick a starting point. It does not need to be finished.</p>
          )}
        </div>
      </div>
    </section>
  );
}
