"use client";

import { useSyncExternalStore, useState } from "react";
import type { FormEvent } from "react";
import styles from "../government.module.css";

const stages = ["Reviewing", "No bid", "Bid submitted", "Awarded", "In delivery", "Delivered"] as const;
const permissions = ["Unverified", "Prohibited", "Written approval required", "Permitted under contract", "Written approval obtained"] as const;
type Stage = typeof stages[number];
type Permission = typeof permissions[number];
type Tender = {
  id: string; title: string; buyer: string; reference: string; url: string; deadline: string;
  stage: Stage; eligible: boolean; decision: string; award: string;
  permission: Permission; evidence: string; partner: string; scope: string; acceptance: string;
};

const key = "blankpage-tender-workspace-v1";
const empty: Tender[] = [];
let lastRead: string | null = null;
let records = empty;

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(key, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(key, listener);
  };
}

function snapshot(): Tender[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== lastRead) {
      const parsed: unknown = raw ? JSON.parse(raw) : empty;
      records = Array.isArray(parsed) ? parsed : empty;
      lastRead = raw;
    }
    return records;
  } catch {
    return empty;
  }
}

function save(tender: Tender) {
  const current = snapshot();
  const next = current.some((item) => item.id === tender.id)
    ? current.map((item) => item.id === tender.id ? tender : item)
    : [...current, tender];
  localStorage.setItem(key, JSON.stringify(next));
  window.dispatchEvent(new Event(key));
}

function allowed(permission: Permission) {
  return permission === "Permitted under contract" || permission === "Written approval obtained";
}

const blank: Omit<Tender, "id"> = {
  title: "", buyer: "", reference: "", url: "", deadline: "", stage: "Reviewing", eligible: false,
  decision: "", award: "", permission: "Unverified", evidence: "", partner: "", scope: "", acceptance: "",
};

const portals = [
  ["GeM bids", "https://bidplus.gem.gov.in/all-bids"],
  ["Central public procurement", "https://eprocure.gov.in/eprocure/app"],
  ["Odisha eProcurement", "https://tendersodisha.gov.in/nicgep/app"],
];

export function TenderWorkspace() {
  const tenders = useSyncExternalStore(subscribe, snapshot, () => empty);
  const [selected, setSelected] = useState("");
  const [filter, setFilter] = useState("All stages");
  const [saved, setSaved] = useState("");
  const active = tenders.find((tender) => tender.id === selected);
  const visible = tenders.filter((tender) => filter === "All stages" || tender.stage === filter);

  return (
    <main className={`wrap ${styles.workspace}`}>
      <header className={styles.workspaceHead}>
        <p className={styles.kicker}>Blankpage · Government IT</p>
        <h1>Tender workspace</h1>
        <p>Track public tender references and delivery decisions. Records are saved in this browser. Use public references and keep confidential documents in your approved storage.</p>
        <nav aria-label="Procurement portals" className={styles.actions}>
          {portals.map(([name, link]) => <a key={link} href={link}>{name}</a>)}
        </nav>
      </header>
      <div className={styles.board}>
        <section className={styles.pipeline} aria-label="Tender pipeline">
          <div className={styles.actions}>
            <h2>Pipeline <span>({tenders.length})</span></h2>
            <button className={styles.secondary} type="button" onClick={() => { setSelected(""); setSaved(""); }}>New tender</button>
          </div>
          <label className={styles.field}>Filter by stage
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option>All stages</option>
              {stages.map((stage) => <option key={stage}>{stage}</option>)}
            </select>
          </label>
          <ul className={styles.records}>
            {visible.map((tender) => (
              <li key={tender.id}>
                <button type="button" aria-pressed={tender.id === selected} onClick={() => setSelected(tender.id)}>
                  <strong>{tender.title}</strong><span>{tender.buyer} · {tender.stage}</span>
                </button>
              </li>
            ))}
          </ul>
          {!visible.length && <p>{tenders.length ? "No tenders in this stage." : "Add a tender from an official procurement portal."}</p>}
        </section>
        <div>
          <p role="status">{saved}</p>
          <TenderEditor key={active?.id ?? "new"} tender={active} onSave={(id) => {
            setSelected(id);
            setFilter("All stages");
            setSaved("Tender saved in this browser.");
          }} />
        </div>
      </div>
    </main>
  );
}

function TenderEditor({ tender, onSave }: { tender?: Tender; onSave: (id: string) => void }) {
  const [stage, setStage] = useState<Stage>(tender?.stage ?? blank.stage);
  const [permission, setPermission] = useState<Permission>(tender?.permission ?? blank.permission);
  const [status, setStatus] = useState("");
  const data = tender ?? blank;
  const hasAward = stage === "Awarded" || stage === "In delivery" || stage === "Delivered";
  const inDelivery = stage === "In delivery" || stage === "Delivered";
  const needsEligibility = stage === "Bid submitted" || hasAward;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const get = (name: string) => String(fields.get(name) ?? "").trim();
    const entry: Tender = {
      id: tender?.id ?? crypto.randomUUID(),
      title: get("title"), buyer: get("buyer"), reference: get("reference"), url: get("url"),
      deadline: get("deadline"), stage, eligible: fields.has("eligible"), decision: get("decision"),
      award: get("award"), permission, evidence: get("evidence"), partner: get("partner"),
      scope: get("scope"), acceptance: get("acceptance"),
    };
    const validUrl = /^https?:\/\//i.test(entry.url);
    if (!entry.title || !entry.buyer || !entry.reference || !validUrl ||
      (needsEligibility && (!entry.eligible || !entry.decision)) ||
      (hasAward && !entry.award) ||
      (inDelivery && (!entry.scope || !entry.acceptance)) ||
      (entry.partner && (!hasAward || !allowed(permission) || !entry.evidence))) {
      setStatus("Check the required fields, use an HTTP or HTTPS tender link, and record the contract basis for any partner assignment.");
      return;
    }
    try {
      save(entry);
      setStatus("");
      onSave(entry.id);
    } catch {
      setStatus("The browser could not save this record. Keep this form open and check your storage settings.");
    }
  }

  const handoff = tender && ["Awarded", "In delivery", "Delivered"].includes(tender.stage) &&
    allowed(tender.permission) && tender.evidence && tender.partner && tender.scope && tender.acceptance
    ? [
        "Blankpage delivery work package", tender.title,
        `Buyer: ${tender.buyer}`, `Tender: ${tender.reference}`, `Award: ${tender.award}`,
        `Partner: ${tender.partner}`, `Approval reference: ${tender.evidence}`,
        "", "Scope and milestones", tender.scope, "", "Acceptance", tender.acceptance,
      ].join("\n")
    : "";

  return (
    <form className={styles.editor} onSubmit={submit}>
      <h2>{tender ? "Edit tender" : "Add a tender"}</h2>
      <div className={styles.fields}>
        <label className={styles.field}>Tender title<input name="title" required defaultValue={data.title} /></label>
        <label className={styles.field}>Buyer / department<input name="buyer" required defaultValue={data.buyer} /></label>
        <label className={styles.field}>Tender reference<input name="reference" required defaultValue={data.reference} /></label>
        <label className={styles.field}>Official tender link<input name="url" type="url" required defaultValue={data.url} /></label>
        <label className={styles.field}>Bid deadline date<input name="deadline" type="date" required defaultValue={data.deadline} /></label>
        <label className={styles.field}>Stage<select value={stage} onChange={(event) => setStage(event.target.value as Stage)}>
          {stages.map((item) => <option key={item}>{item}</option>)}
        </select></label>
      </div>
      <fieldset>
        <legend>Bid decision</legend>
        <label className={styles.check}><input name="eligible" type="checkbox" required={needsEligibility} defaultChecked={data.eligible} /> Eligibility confirmed against tender requirements</label>
        <label className={styles.field}>Decision notes<textarea name="decision" required={needsEligibility} defaultValue={data.decision} /></label>
      </fieldset>
      <fieldset>
        <legend>Award and delivery</legend>
        <div className={styles.fields}>
          <label className={styles.field}>Award or work order reference<input name="award" required={hasAward} defaultValue={data.award} /></label>
          <label className={styles.field}>Subcontracting terms<select value={permission} onChange={(event) => setPermission(event.target.value as Permission)}>
            {permissions.map((item) => <option key={item}>{item}</option>)}
          </select></label>
          <label className={styles.field}>Contract clause or approval reference<input name="evidence" defaultValue={data.evidence} /></label>
          <label className={styles.field}>Delivery partner<input name="partner" disabled={!hasAward || !allowed(permission)} defaultValue={data.partner} /></label>
          <label className={styles.field}>Work package and milestones<textarea name="scope" required={inDelivery} defaultValue={data.scope} /></label>
          <label className={styles.field}>Acceptance criteria or sign-off record<textarea name="acceptance" required={inDelivery} defaultValue={data.acceptance} /></label>
        </div>
        <p className={styles.note}>Partner assignment opens after an award when the contract permits it or required written approval is recorded. Blankpage remains accountable for contracted delivery.</p>
      </fieldset>
      <div className={styles.actions}>
        <button className={styles.primary} type="submit">Save tender</button>
        {handoff && <a className={styles.secondary} download="blankpage-work-package.txt"
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(handoff)}`}>Download saved work package</a>}
      </div>
      <p role="status">{status}</p>
    </form>
  );
}
