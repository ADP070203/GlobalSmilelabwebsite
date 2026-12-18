import { SitePage } from "@/components/SitePage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("nl", "facings");

export default function Page() {
  return <SitePage locale="nl" page="facings" />;
}
