import { cookiePolicy } from "@/content/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How 4RTH AXIS uses essential cookies and browser storage.",
  path: "/cookie-policy",
});

export default function Page() {
  return <LegalPage doc={cookiePolicy} path="/cookie-policy" />;
}
