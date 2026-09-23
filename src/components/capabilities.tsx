"use client";

import { useState } from "react";
import { Caret } from "@/components/icons";
import { TextLink } from "@/components/links";
import { capabilities } from "@/lib/site";

export function CapabilityStage() {
  const [active, setActive] = useState(0);
  const current = capabilities[active];

  return (
    <div className="cap-stage">
      <div className="cap-words" role="tablist" aria-label="What we make">
        {capabilities.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.word}
              type="button"
              role="tab"
              id={`cap-tab-${index}`}
              aria-selected={selected}
              aria-controls="cap-panel"
              className="cap-word"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              {item.word}
              {selected ? <Caret /> : null}
            </button>
          );
        })}
      </div>
      <div
        id="cap-panel"
        role="tabpanel"
        aria-labelledby={`cap-tab-${active}`}
        className="cap-panel"
      >
        <ul>
          {current.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <TextLink href="/capabilities">What we make</TextLink>
      </div>
    </div>
  );
}

export function CapabilityIndex() {
  return (
    <ol className="cap-index">
      {capabilities.map((item, index) => (
        <li key={item.word}>
          <h2>
            <span className="mono">{String(index + 1).padStart(2, "0")}</span>
            {item.word}
          </h2>
          <ul>
            {item.items.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
