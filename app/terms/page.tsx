import { terms } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms governing the use of the 4RTH AXIS website and inquiry services.",
  path: "/terms",
});

export default function Page() {
  return <LegalPage doc={terms} path="/terms" />;
}
