/**
 * 4RTH AXIS — Legal documentation templates.
 * Review and tailor with qualified legal counsel for your operating jurisdiction before production launch.
 */

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: { id: string; heading: string; body: string[] }[];
};

const company = "4RTH AXIS (\u201c4RTH AXIS\u201d, \u201cwe\u201d, \u201cus\u201d)";

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  updated: "2026-11-01",
  intro: `This Privacy Policy explains how ${company} collects, uses, and safeguards information submitted through this website or during project inquiries.`,
  sections: [
    {
      id: "data-we-collect",
      heading: "Information we collect",
      body: [
        "Information you voluntarily provide: when you submit a project inquiry, we collect details such as your name, email address, company name, business type, project requirements, preferred contact method, and any optional notes.",
        "Technical information: standard server and request metadata necessary to keep the website secure, reliable, and responsive. Optional preference storage (such as cookie choices) is stored locally in your browser.",
      ],
    },
    {
      id: "how-we-use",
      heading: "How we use information",
      body: [
        "To review and respond to project inquiries, prepare architecture proposals, and communicate using your preferred contact method.",
        "To maintain platform reliability, prevent automated abuse/spam, and fulfill applicable legal obligations.",
      ],
    },
    {
      id: "sharing",
      heading: "Data sharing and confidentiality",
      body: [
        "We do not sell or rent personal information to third parties.",
        "Project details shared in inquiries are treated confidentially and accessed only by authorized team members and essential infrastructure providers (such as secure database hosting or transactional email delivery) strictly for responding to your request.",
      ],
    },
    {
      id: "retention",
      heading: "Retention and security",
      body: [
        "Inquiry records are retained only for as long as needed to communicate with you, manage project engagements, or meet legal and accounting requirements.",
        "We apply industry-standard transport encryption, access controls, and input validation to protect submitted information.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights and requests",
      body: [
        "You may request access to, correction of, or deletion of personal contact information you have submitted by reaching out through our Contact page.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms of Service",
  updated: "2026-11-01",
  intro: `These Terms of Service govern your use of the ${company} website. Custom software engineering engagements are governed by a separate written agreement or Statement of Work (SOW) signed by both parties, which takes precedence in the event of any conflict.`,
  sections: [
    {
      id: "use-of-site",
      heading: "Use of this website",
      body: [
        "This website is provided for informational and project inquiry purposes. You agree not to misuse the site, attempt unauthorized access to administrative endpoints, or submit automated spam through inquiry forms.",
      ],
    },
    {
      id: "illustrative-concepts",
      heading: "Capabilities and illustrative concepts",
      body: [
        "Service descriptions, solution categories, and illustrative solution concepts shown on this website describe engineering capabilities and potential customized architectures. Final functionality, deliverables, timelines, and pricing depend on formal discovery and a signed project agreement.",
      ],
    },
    {
      id: "ip",
      heading: "Intellectual property",
      body: [
        "All brand marks, original copy, interface designs, and visual architecture on this website belong to 4RTH AXIS unless otherwise noted. Ownership and licensing terms for client deliverables are defined specifically in each signed client agreement.",
      ],
    },
    {
      id: "confidentiality",
      heading: "Confidentiality",
      body: [
        "Business context and requirements shared through our project inquiry process are handled responsibly. Mutual non-disclosure agreements (NDAs) can be executed prior to detailed technical discovery upon request.",
      ],
    },
    {
      id: "liability",
      heading: "Disclaimer and limitation of liability",
      body: [
        "Website content is provided on an 'as-is' basis without warranties of any kind. To the maximum extent permitted by applicable law, 4RTH AXIS is not liable for indirect or consequential damages arising from general browsing of this informational website.",
      ],
    },
  ],
};

export const cookiePolicy: LegalDoc = {
  title: "Cookie Policy",
  updated: "2026-11-01",
  intro:
    "This Cookie Policy explains how 4RTH AXIS uses browser storage and essential cookies to operate this website reliably.",
  sections: [
    {
      id: "what-are-cookies",
      heading: "What cookies and local storage are",
      body: [
        "Cookies and local storage entries are small pieces of data stored by your browser to support core functionality, security sessions, and saved preferences.",
      ],
    },
    {
      id: "essential",
      heading: "Strictly necessary cookies & storage",
      body: [
        "Used for essential operation — such as remembering your consent choice (`4rthaxis:cookie-consent` in local storage) and protecting authenticated administrative sessions via HTTP-only cookies.",
      ],
    },
    {
      id: "analytics",
      heading: "Optional preferences",
      body: [
        "Non-essential cookies or analytics scripts, if enabled in a deployment environment, are only activated after your consent choice.",
      ],
    },
    {
      id: "manage",
      heading: "Managing your preferences",
      body: [
        "You can update your preference at any time using the 'Cookie settings' control in the footer, or clear cookies and site data directly within your browser settings.",
      ],
    },
  ],
};
