import { privacyPolicy } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How 4RTH AXIS collects, uses, and protects information submitted through this website.",
  path: "/privacy-policy",
});

export default function Page() {
  return <LegalPage doc={privacyPolicy} path="/privacy-policy" />;
}
