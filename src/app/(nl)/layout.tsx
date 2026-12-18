import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import "../globals.css";
import "../../styles/home.css";
import "../../styles/reviews.css";
import "../../styles/pages.css";

export { viewport } from "@/lib/metadata";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="nl">{children}</RootDocument>;
}
