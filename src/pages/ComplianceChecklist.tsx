import { useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  Circle,
  FileCheck2,
  Info,
  Scale,
} from 'lucide-react';
import { Card, DemoBadge } from '@/components/ui';

interface Item {
  id: string;
  text: string;
  detail: string;
}

const SECTIONS: { title: string; icon: typeof Scale; items: Item[] }[] = [
  {
    title: 'Work authorisation',
    icon: Scale,
    items: [
      {
        id: 'wa1',
        text: 'Confirm your right to work in the host country',
        detail: 'Check which residence permit or refugee status document allows employment in your country.',
      },
      {
        id: 'wa2',
        text: 'Know if a separate work permit is required',
        detail: 'Some statuses need an additional permit or employer sponsorship; others allow immediate work.',
      },
      {
        id: 'wa3',
        text: 'Check any profession-specific restrictions',
        detail: 'Regulated professions (healthcare, education, law) often require local registration before practice.',
      },
    ],
  },
  {
    title: 'Employer compliance documents',
    icon: FileCheck2,
    items: [
      {
        id: 'ec1',
        text: 'Valid identity or travel document for onboarding',
        detail: 'Employers typically verify identity at hire; know which document you will present.',
      },
      {
        id: 'ec2',
        text: 'Tax and social security registration',
        detail: 'Ask how to obtain the local tax number and whether your employer registers you automatically.',
      },
      {
        id: 'ec3',
        text: 'Recognised evidence of qualifications',
        detail: 'Prepare translations, your Skills Passport summary, or reference letters as substitutes for missing certificates.',
      },
    ],
  },
  {
    title: 'Banking & payment access',
    icon: Banknote,
    items: [
      {
        id: 'bp1',
        text: 'Check which banks accept your ID document',
        detail: 'Account-opening rules differ; refugee status documents are accepted by some banks and not others.',
      },
      {
        id: 'bp2',
        text: 'Explore mobile-money or fintech alternatives',
        detail: 'Where traditional banking is blocked, regulated mobile payment services may accept your documents.',
      },
      {
        id: 'bp3',
        text: 'Confirm your employer can pay into your account type',
        detail: 'Verify salary transfer works with your bank or payment provider before your first contract.',
      },
    ],
  },
];

const STORAGE_KEY_IDS = SECTIONS.flatMap((s) => s.items.map((i) => i.id));

export default function ComplianceChecklist() {
  const initial = () => {
    const saved = localStorage.getItem('skillbridge-compliance');
    if (saved) {
      try {
        return JSON.parse(saved) as Record<string, boolean>;
      } catch {
        localStorage.removeItem('skillbridge-compliance');
      }
    }
    return {} as Record<string, boolean>;
  };

  const [checked, setChecked] = useState<Record<string, boolean>>(initial);

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    localStorage.setItem('skillbridge-compliance', JSON.stringify(next));
  };

  const done = STORAGE_KEY_IDS.filter((id) => checked[id]).length;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">Compliance Checklist</h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-6 leading-relaxed">
        The practical, legal and financial steps to becoming work-ready in your host country.
        Your ticks are saved on this device only.
      </p>

      <div className="mb-8 flex items-center gap-3">
        <div className="h-3 flex-1 rounded-full bg-primary-100 overflow-hidden" role="presentation">
          <div
            className="h-full rounded-full bg-teal-600 transition-all"
            style={{ width: `${(done / STORAGE_KEY_IDS.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-semibold text-primary-900">
          {done}/{STORAGE_KEY_IDS.length}
        </span>
      </div>

      <div className="mb-8 flex items-start gap-3 rounded-2xl bg-primary-50 ring-1 ring-primary-100 p-4">
        <Info className="h-5 w-5 mt-0.5 text-primary-600 shrink-0" aria-hidden="true" />
        <p className="text-sm font-medium text-primary-900">
          General guidance only. Confirm with local authorities.
        </p>
      </div>

      <div className="space-y-8">
        {SECTIONS.map((section) => (
          <Card key={section.title} className="p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-primary-950 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white">
                <section.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {section.title}
            </h2>
            <ul className="space-y-3">
              {section.items.map((item) => {
                const isChecked = !!checked[item.id];
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => toggle(item.id)}
                      aria-pressed={isChecked}
                      className={`w-full text-left rounded-xl p-4 ring-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
                        isChecked
                          ? 'bg-teal-50 ring-teal-200'
                          : 'bg-white ring-primary-100 hover:bg-primary-50'
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        {isChecked ? (
                          <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-teal-600" aria-hidden="true" />
                        ) : (
                          <Circle className="h-5 w-5 mt-0.5 shrink-0 text-primary-300" aria-hidden="true" />
                        )}
                        <span>
                          <span
                            className={`block font-semibold ${
                              isChecked ? 'text-teal-900 line-through decoration-teal-400' : 'text-primary-950'
                            }`}
                          >
                            {item.text}
                          </span>
                          <span className="mt-1 block text-sm text-primary-600 leading-relaxed">
                            {item.detail}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
