import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import "../globals.css";

export { viewport } from "@/lib/metadata";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
