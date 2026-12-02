# 4RTH AXIS — Software Development, Applications & Digital Systems

Corporate web platform for **4RTH AXIS**, focused exclusively on software development, custom web and mobile application engineering, and tailored business management solutions.

---

## Core Architecture & Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict mode), Tailwind CSS v4
- **Motion & Interaction:** GSAP (`ScrollTrigger` choreography), Lenis smooth scroll integration, Motion (`motion/react`), reduced-motion media compliance
- **Database & Inquiries:** Neon Serverless PostgreSQL (`@neondatabase/serverless`) backing `/api/contact` and `/admin`
- **Validation & Security:** `react-hook-form`, `zod`, honeypot anti-spam protection, HTTP-only HMAC-SHA256 admin sessions
- **Email Service:** Nodemailer (SMTP) & Resend API with database delivery logging

---

## Primary Routes

- `/` — Home (GSAP-choreographed Hero & Connected Systems Architecture, Manual-to-Systemized Introduction, 5 Core Software Services, Business Solutions Matrix, 7 Industries, Why 4RTH AXIS, 6-Stage ScrollTrigger Process, Illustrative Solution Concepts)
- `/services` & `/services/[slug]` — Web Application Development, Mobile Application Development, Business Management Systems, Custom Software Development, UI/UX & Product Engineering
- `/solutions` — Education, Retail & Inventory, Business Operations, Service Management, and Custom Solutions
- `/industries` — Sector breakdowns across 7 industries
- `/about` — Company positioning, mission, vision, values, and approach
- `/contact` — Validated Project Inquiry experience
- `/work` & `/work/[slug]` — Illustrative Solution Concepts
- `/faq`, `/privacy-policy`, `/terms`, `/cookie-policy`, `/admin`

---

## Verification Commands

```bash
npm run typecheck
npm test
npm run lint
npm run build
```
