import { Bot, Database, Eye, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Card, DemoBadge } from '@/components/ui';

const SECTIONS = [
  {
    icon: Database,
    title: 'Demo data only',
    items: [
      'Every person, employer, opportunity and metric in SkillBridge is fictional demonstration data.',
      'Nothing you type leaves your device: profiles, passports and checklists live only in this browser session.',
      'No account is created, no tracking runs, and no information is sent to any server.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Privacy by default',
    items: [
      'The Skills Passport is designed for the most sensitive situations: no upload, no cloud, no sharing.',
      'Evidence files are simulated — only a name you type is remembered, and only while the page is open.',
      'Before any real version of this tool existed, it would need informed consent, data-minimisation and a lawful basis for processing.',
    ],
  },
  {
    icon: Eye,
    title: 'Human review of automated outputs',
    items: [
      'Match scores, verification levels and funding recommendations are decision-support, never decisions.',
      'A trained reviewer — never software alone — must confirm any verification, match or funding outcome that affects a person.',
      'Automated suggestions can be wrong or biased. People can always contest an outcome and ask for a human to re-check it.',
    ],
  },
  {
    icon: TriangleAlert,
    title: 'Limits of this app',
    items: [
      'The compliance checklist is general guidance only; rules differ by country and must be confirmed with local authorities.',
      'The skills test is a short demo, not a recognised assessment or certification.',
      'The app does not provide legal, immigration or financial advice, and is not connected to any real employer or partner.',
    ],
  },
];

export default function ResponsibleAI() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">Responsible AI use</h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-4 leading-relaxed">
        SkillBridge is a hackathon prototype, but the standards it should be held to are real. This
        page states plainly what the app does, what it never does, and where it must not be trusted.
      </p>
      <div className="mb-8 flex items-start gap-3 rounded-2xl bg-primary-50 ring-1 ring-primary-100 p-4">
        <Bot className="h-5 w-5 mt-0.5 text-primary-600 shrink-0" aria-hidden="true" />
        <p className="text-sm text-primary-900 leading-relaxed">
          This prototype was AI-assisted. AI features in a future production version — such as
          skill-matching — would always be supervised by qualified human reviewers.
        </p>
      </div>

      <div className="space-y-6">
        {SECTIONS.map((s) => (
          <Card key={s.title} className="p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-primary-950 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {s.title}
            </h2>
            <ul className="space-y-3">
              {s.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-primary-800 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
