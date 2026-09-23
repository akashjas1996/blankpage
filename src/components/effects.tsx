"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

let told = false;

export function Effects() {
  const router = useRouter();
  const [note, setNote] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!told) {
      told = true;
      console.info("This page started blank too.");
    }
  }, []);

  useEffect(() => {
    let buffer = "";
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1) return;
      buffer = (buffer + event.key.toLowerCase()).slice(-5);
      if (buffer === "blank") router.push("/blank");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  useEffect(() => {
    const onSelect = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
        setNote(null);
        return;
      }
      const text = selection.toString().toLowerCase();
      const hit =
        text.includes("blank page") ||
        text.includes("the problem") ||
        text.includes("possibility");
      if (!hit) {
        setNote(null);
        return;
      }
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      setNote({ x: rect.left, y: rect.bottom + 8 });
    };
    document.addEventListener("selectionchange", onSelect);
    return () => document.removeEventListener("selectionchange", onSelect);
  }, []);

  if (!note) return null;

  return (
    <p className="margin-note" style={{ left: note.x, top: note.y }}>
      ← in the margin
    </p>
  );
}
