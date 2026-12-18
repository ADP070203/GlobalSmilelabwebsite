import { SitePage } from "@/components/SitePage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en", "contact");

export default function Page() {
  return <SitePage locale="en" page="contact" />;
}
