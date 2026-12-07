# Project memory

## Product intent & audience

- **SkillBridge**: demo web app for the ILO Mini-Hackathon theme "Unlocking Displaced Talent: Pathways for Skilled Refugees."
- Addresses "brain waste" — skilled refugees pushed into underemployment despite having degrees, technical skills, and experience.
- Connects three pathways: credential validation, legal/financial access, and local experience/networks.
- Primary audiences: skilled refugees (passport-building flow) and employers/partners (candidate browsing).

## Brand personality & voice

- Clean, trustworthy, accessible, professional, calm tone.
- Humanitarian and employment-focused; language emphasizes dignity, contribution, and opportunity.
- All data and UI clearly labelled as DEMO DATA.

## Visual design & UX direction

- Calm blue/teal palette; large readable text; mobile-first responsive.
- Simple top navigation bar; footer disclaimer on every page.
- Step-by-step form flow for the Skills Passport (5 steps: profile → qualifications → evidence → skills test → printable summary).
- Pathway cards with SDG tags (SDG 4, 8, 10, 16, 17).
- Verification badge progression: Self-declared → Evidence submitted → Skills-tested → Partner-verified.
- Simple CSS-based bar charts for the Impact Dashboard (no chart library).
- Printable summary card for the Skills Passport (print styles included).
- Skill-test categories: IT, Business, Healthcare support, Education (3–5 MCQs each).
- Share-link card on passport summary: generate/copy/revoke simulated URL, with "Copied" feedback state; hidden from print output.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind CSS + Lucide React icons; `@/` path alias maps to `src/`.
- Fully client-side: local state and demo data only — no backend, database, login, or external APIs.
- Shared passport state lifted into `App` and passed down so Bridging Plan, Opportunities match score, and Employer view stay consistent.
- Icon fix: `Bridge` not available in installed lucide-react version → replaced with `Waypoints`.
- Build and typecheck verified clean (no console errors).
- Six demo hiring-partner listings and six demo vetted candidates.
- Simulated public share links: URLs like `https://skillbridge.demo/verify/{name}-{random code}`; conceptually would expose read-only verification level + Skills Evidence Score, never documents; revoke acts like a real share-link toggle.

## Open questions & assumptions

- App is a prototype/demo only; not intended for real personal data or production deployment.
- Match score algorithm is simplistic (based on passport skills + verification level) — may need refinement if extended.
- Funding support, mentor requests, and offer actions are simulated with confirmation messages only.
- Compliance checklist is general guidance; no jurisdiction-specific logic.
- Share links don't resolve to a real page; a real implementation would need backend hosting of a public verify view.