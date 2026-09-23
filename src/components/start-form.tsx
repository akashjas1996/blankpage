"use client";

import { FormEvent, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/lib/site";

type Errors = {
  name?: string;
  email?: string;
  thinking?: string;
};

const budgets = ["Not sure yet", "A focused build", "A larger product"];
const timelines = ["Whenever it's right", "This quarter", "It should have shipped yesterday"];

export function StartForm() {
  const params = useSearchParams();
  const from = params.get("from");
  const preset = useMemo(() => {
    if (from === "idea") return "I have an idea. ";
    if (from === "problem") return "I have a problem. ";
    if (from === "sketch") return "I have a sketch. ";
    if (from === "old") return "I have an old product. ";
    if (from === "nothing") return "I have nothing yet. ";
    return "";
  }, [from]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [thinking, setThinking] = useState(preset);
  const [budget, setBudget] = useState(budgets[0]);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "We need a name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "That email doesn't look right.";
    }
    if (thinking.trim().length < 8) {
      next.thinking = "Tell us a little of what you're thinking.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setReady(false);
      return;
    }

    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      "",
      thinking.trim(),
      "",
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
    ].join("\n");

    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      `A blank page from ${name.trim()}`,
    )}&body=${encodeURIComponent(body)}`;
    setReady(true);
    window.location.href = href;
  }

  return (
    <form className="brief" onSubmit={onSubmit} noValidate>
      <Field label="Your name" error={errors.name}>
        <input
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
      <Field label="Email" error={errors.email}>
        <input
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </Field>
      <Field label="What are you thinking about?" error={errors.thinking}>
        <textarea
          name="thinking"
          rows={6}
          value={thinking}
          onChange={(event) => setThinking(event.target.value)}
        />
      </Field>
      <div className="brief-optional">
        <Field label="Budget" optional>
          <select name="budget" value={budget} onChange={(event) => setBudget(event.target.value)}>
            {budgets.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline" optional>
          <select
            name="timeline"
            value={timeline}
            onChange={(event) => setTimeline(event.target.value)}
          >
            {timelines.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="brief-submit">
        <button type="submit" className="button">
          <span>Start something</span>
          <svg className="arrow arrow-ne" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M4.5 13.5 13.5 4.5" />
            <path d="M7 4.5h6.5V11" />
          </svg>
        </button>
        <p className="brief-note">No polished brief required.</p>
      </div>
      {ready ? (
        <p className="brief-ready" role="status">
          Your mail app should have the brief. If nothing opened, write to {site.email}.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  optional = false,
  children,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <label className={error ? "field has-error" : "field"}>
      <span className="field-label">
        {label}
        {optional ? <em>Optional</em> : null}
      </span>
      {children}
      {error ? (
        <span className="field-error" role="alert">
          ← {error}
        </span>
      ) : null}
    </label>
  );
}
