import { useState } from 'react';
import {
  Banknote,
  FileCheck2,
  HelpCircle,
  Info,
  Landmark,
  Scale,
  Smartphone,
} from 'lucide-react';
import { Card, DemoBadge } from '@/components/ui';

type ItemStatus = 0 | 1 | 2; // 0 = Not started, 1 = In progress, 2 = Done

const STATUS_LABELS: Record<ItemStatus, string> = {
  0: 'Not started',
  1: 'In progress',
  2: 'Done',
};

const STATUS_PILL: Record<ItemStatus, string> = {
  0: 'bg-gray-100 text-gray-700 ring-gray-200',
  1: 'bg-amber-100 text-amber-900 ring-amber-200',
  2: 'bg-teal-100 text-teal-900 ring-teal-200',
};

interface Item {
  id: string;
  text: string;
  next: string;
  help: string;
}

const SECTIONS: { title: string; icon: typeof Scale; items: Item[] }[] = [
  {
    title: 'Work authorization',
    icon: Scale,
    items: [
      {
        id: 'wa1',
        text: 'Confirm your right to work in the host country',
        next: 'Find out which residence permit or status document allows employment, and keep a copy ready.',
        help: 'Partner organisation or legal aid clinic',
      },
      {
        id: 'wa2',
        text: 'Check whether a separate work permit is needed',
        next: 'Ask if your status requires an additional permit or employer sponsorship before you can start a job.',
        help: 'Employer HR or immigration adviser',
      },
      {
        id: 'wa3',
        text: 'Check profession-specific registration rules',
        next: 'If your profession is regulated (for example healthcare or education), ask which local registration is needed before you can practise.',
        help: 'Training partner or professional body',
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
        next: 'Contact two or three banks and ask exactly which documents they accept for opening an account.',
        help: 'Partner organisation caseworker',
      },
      {
        id: 'bp2',
        text: 'Explore payment alternatives if you cannot open an account',
        next: 'Ask about the alternatives listed below and which documents they require.',
        help: 'Partner organisation or employer HR',
      },
      {
        id: 'bp3',
        text: 'Confirm how your employer can pay you',
        next: 'Before signing a contract, confirm salary transfers work with your bank or payment provider.',
        help: 'Employer HR or payroll team',
      },
    ],
  },
  {
    title: 'Employer onboarding',
    icon: FileCheck2,
    items: [
      {
        id: 'eo1',
        text: 'Prepare a valid identity or travel document',
        next: 'Know which document you will present at hiring and check that it has not expired.',
        help: 'Employer HR',
      },
      {
        id: 'eo2',
        text: 'Tax and social security registration',
        next: 'Ask how to obtain the local tax number and whether your employer registers you automatically.',
        help: 'Employer HR or local authority office',
      },
      {
        id: 'eo3',
        text: 'Have evidence of your qualifications ready',
        next: 'Prepare translations, reference letters or your Skills Passport summary as supporting evidence.',
        help: 'Training partner or the Skills Passport in this app',
      },
    ],
  },
];

const ALL_IDS = SECTIONS.flatMap((s) => s.items.map((i) => i.id));

const BANK_ALTERNATIVES = [
  {
    icon: Smartphone,
    title: 'Mobile money services',
    detail: 'In many countries, regulated mobile payment services let you receive and send money with just a phone.',
  },
  {
    icon: Landmark,
    title: 'Microfinance or community accounts',
    detail: 'Some microfinance institutions and community organisations offer basic accounts with simpler document requirements.',
  },
  {
    icon: HelpCircle,
    title: 'Employer-supported payment options',
    detail: 'Some employers can pay through supported channels such as payroll cards or cash collection via a partner service.',
  },
];

function loadStatuses(): Record<string, ItemStatus> {
  try {
    const saved = localStorage.getItem('skillbridge-compliance');
    if (saved) {
      const parsed = JSON.parse(saved) as Record<string, unknown>;
      const valid: Record<string, ItemStatus> = {};
      let ok = true;
      for (const id of ALL_IDS) {
        const v = parsed[id];
        if (v === 0 || v === 1 || v === 2) valid[id] = v;
        else if (v === true) valid[id] = 2;
        else if (v === false || v === undefined) valid[id] = 0;
        else ok = false;
      }
      if (ok) return valid;
    }
  } catch {
    localStorage.removeItem('skillbridge-compliance');
  }
  return Object.fromEntries(ALL_IDS.map((id) => [id, 0 as ItemStatus]));
}

export default function ComplianceChecklist() {
  const [statuses, setStatuses] = useState<Record<string, ItemStatus>>(loadStatuses);

  const setStatus = (id: string, status: ItemStatus) => {
    const next = { ...statuses, [id]: status };
    setStatuses(next);
    localStorage.setItem('skillbridge-compliance', JSON.stringify(next));
  };

  const cycle = (id: string) => {
    setStatus(id, (((statuses[id] ?? 0) + 1) % 3) as ItemStatus);
  };

  const total = ALL_IDS.length;
  const readiness = Math.round(
    (ALL_IDS.reduce((acc, id) => acc + (statuses[id] ?? 0), 0) / (total * 2)) * 100,
  );

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">Compliance Tracker</h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-8 leading-relaxed">
        The practical, legal and financial steps to becoming work-ready in your host country.
        Tap an item to move it from Not started to In progress to Done. Your progress is saved on
        this device only.
      </p>

      {/* Onboarding Readiness */}
      <Card className="p-6 mb-8">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
          <h2 className="text-lg font-bold text-primary-950">Onboarding Readiness</h2>
          <span className="text-3xl font-extrabold text-teal-700" aria-live="polite">
            {readiness}%
          </span>
        </div>
        <div className="h-3 rounded-full bg-primary-100 overflow-hidden" role="presentation">
          <div
            className="h-full rounded-full bg-teal-600 transition-all duration-300"
            style={{ width: `${readiness}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-primary-600">
          Updates automatically as you move items to In progress or Done.
        </p>
      </Card>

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
                const status = statuses[item.id] ?? 0;
                const done = status === 2;
                return (
                  <li
                    key={item.id}
                    className={`rounded-xl p-4 ring-1 transition-colors ${
                      done ? 'bg-teal-50 ring-teal-200' : 'bg-white ring-primary-100'
                    }`}
                  >
                    <button
                      onClick={() => cycle(item.id)}
                      aria-label={`${item.text}: status ${STATUS_LABELS[status]}. Tap to change.`}
                      className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 rounded-xl"
                    >
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-semibold ${
                            done ? 'text-teal-900 line-through decoration-teal-400' : 'text-primary-950'
                          }`}
                        >
                          {item.text}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full ring-1 px-2.5 py-0.5 text-xs font-semibold ${STATUS_PILL[status]}`}
                        >
                          {STATUS_LABELS[status]}
                        </span>
                      </span>
                    </button>
                    <div className="mt-2 space-y-1 text-sm leading-relaxed">
                      <p className="text-primary-700">
                        <span className="font-semibold text-primary-900">What to do next: </span>
                        {item.next}
                      </p>
                      <p className="text-primary-600">
                        <span className="font-semibold text-primary-800">Who can help: </span>
                        {item.help}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {section.title === 'Banking & payment access' && (
              <div className="mt-5 rounded-xl bg-primary-50 ring-1 ring-primary-100 p-4">
                <p className="text-sm font-semibold text-primary-900 mb-3">
                  No bank account? General examples of alternatives
                </p>
                <ul className="space-y-3">
                  {BANK_ALTERNATIVES.map((alt) => (
                    <li key={alt.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-primary-100 text-primary-600">
                        <alt.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-primary-900">{alt.title}</span>
                        <span className="block text-sm text-primary-700">{alt.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs font-medium text-primary-600">
                  General examples only, not official advice. Availability and requirements vary by country.
                </p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
