import type { Metadata } from "next";
import { Frame } from "@/components/frame";
import { TenderWorkspace } from "./tender-workspace";

export const metadata: Metadata = {
  title: "Tender workspace",
  robots: { index: false, follow: false },
};

export default function WorkspacePage() {
  return <Frame><TenderWorkspace /></Frame>;
}
