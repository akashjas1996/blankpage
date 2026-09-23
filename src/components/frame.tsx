import type { ReactNode } from "react";
import { ViewTransition } from "react";
import { Footer } from "@/components/footer";

export function Frame({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      name="page"
      share={{
        "page-turn": "page-turn",
        "page-back": "page-back",
        project: "none",
        default: "none",
      }}
      default="none"
    >
      <div className="page-sheet">
        {children}
        <Footer />
      </div>
    </ViewTransition>
  );
}
