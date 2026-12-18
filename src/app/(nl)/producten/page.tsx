import { SitePage } from "@/components/SitePage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("nl", "products");

export default function Page() {
  return <SitePage locale="nl" page="products" />;
}
