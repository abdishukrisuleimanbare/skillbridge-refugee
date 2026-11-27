import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileWarning,
  GraduationCap,
  RefreshCw,
} from 'lucide-react';
import { Button, Card, DemoBadge, Field, inputClass } from '@/components/ui';
import { BRIDGING_STEPS_BY_PROFESSION } from '@/data';
import type { Passport } from '@/types';

const NEXT_STEPS = [
  {
    icon: RefreshCw,
    title: 'Skills re-test',
    description:
      'Re-take the category test after practice. Scores above 50% unlock more opportunities and higher matching.',
    tag: 'Free',
  },
  {
    icon: BookOpen,
    title: 'Short bridging course',
    description:
      'A short, focused course that refreshes terminology, tools and standards used in your host country.',
    tag: 'Low cost',
  },
  {
    icon: GraduationCap,
    title: 'Re-certification pathway',
    description:
      'Step-by-step guidance to locally recognise your existing qualification, including exams and supervised practice where required.',
    tag: 'Varies',
  },
];

export default function BridgingPlan({ passport }: { passport: Passport }) {
  const [cost, setCost] = useState('');
  const [notes, setNotes] = useState('');
  const [requested, setRequested] = useState(false);

  const documentsMissing = passport.qualifications.some((q) => q.documentsMissing);
  const lowScore = passport.completed && passport.bestScore < 50;
  const triggered = documentsMissing || lowScore;

  const PROFESSION_KEYS = ['IT', 'Business', 'Healthcare support', 'Education'];
  const professionKey =
    PROFESSION_KEYS.find((c) => {
      const p = passport.profile.profession.toLowerCase();
      return (
        p.includes(c.toLowerCase().split(' ')[0]) ||
        (c === 'IT' && /developer|software|it support|engineer|programmer/.test(p))
      );
    }) ?? 'IT';
  const steps = BRIDGING_STEPS_BY_PROFESSION[professionKey] ?? BRIDGING_STEPS_BY_PROFESSION.IT;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">Bridging Plan</h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-8 leading-relaxed">
        A personalised plan that closes the gap between your existing skills and local
        requirements — so missing documents or a low test score never become a dead end.
      </p>

      {passport.completed ? (
        <Card className="p-5 mb-8">
          <p className="text-sm font-semibold text-primary-900 mb-1">Based on your Skills Passport</p>
          <p className="text-sm text-primary-700">
            Verification level: <span className="font-semibold">{passport.verification}</span> ·
            Best test score: {passport.bestScore}%
            {documentsMissing && ' · Some documents are missing'}
          </p>
        </Card>
      ) : (
        <Card className="p-5 mb-8 bg-primary-50">
          <p className="text-sm text-primary-800">
            No Skills Passport found yet. The plan below shows the standard next steps — complete
            your passport for a personalised plan.
          </p>
        </Card>
      )}

      {triggered && (
        <div className="mb-8 flex items-start gap-3 rounded-2xl bg-amber-50 ring-1 ring-amber-200 p-5">
          <FileWarning className="h-5 w-5 mt-0.5 text-amber-700 shrink-0" aria-hidden="true" />
          <p className="text-sm text-amber-900 leading-relaxed">
            {documentsMissing && lowScore
              ? 'Because documents are missing and your score is below 50%, we recommend completing all three steps below before applying.'
              : documentsMissing
                ? 'Because some documents are missing, we recommend the re-certification pathway alongside practice for a re-test.'
                : 'Because your score is below 50%, we recommend a re-test plus a short bridging course.'}
          </p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3 mb-10">
        {NEXT_STEPS.map((s) => (
          <Card key={s.title} className="p-6 flex flex-col">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white">
              <s.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-bold text-primary-950">{s.title}</h2>
            <p className="mt-2 text-sm text-primary-700 leading-relaxed flex-1">{s.description}</p>
            <span className="mt-4 inline-flex w-fit rounded-full bg-primary-100 px-2.5 py-1 text-xs font-semibold text-primary-800">
              {s.tag}
            </span>
          </Card>
        ))}
      </div>

      <Card className="p-6 sm:p-8 mb-10">
        <h2 className="text-xl font-bold text-primary-950 mb-2 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-primary-600" aria-hidden="true" />{' '}
          Recognised-style next steps · {professionKey}
        </h2>
        <p className="text-sm text-primary-600 mb-6">
          Typical steps people in {professionKey} take to have their skills recognised locally.
          Durations are demo estimates only.
        </p>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="rounded-xl ring-1 ring-primary-100 bg-primary-50/50 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-primary-950">
                  {i + 1}. {s.title}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-semibold text-primary-800">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {s.duration}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-primary-700 leading-relaxed">{s.description}</p>
            </li>
          ))}
        </ol>
      </Card>

      <Card className="p-6 sm:p-8">
        <h2 className="text-xl font-bold text-primary-950 mb-2 flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-primary-600" aria-hidden="true" /> Estimated cost
        </h2>
        <p className="text-sm text-primary-600 mb-6">
          Give your best estimate of what you would need for courses, exams, translations or travel.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Estimated cost (USD)" hint="Numbers only">
            <input
              className={inputClass}
              value={cost}
              onChange={(e) => setCost(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="e.g. 450"
              inputMode="numeric"
            />
          </Field>
          <Field label="What is it for? (optional)">
            <input
              className={inputClass}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. nursing re-certification exam"
            />
          </Field>
        </div>

        <div className="mt-6">
          <Button
            variant="teal"
            disabled={cost.trim() === '' || requested}
            onClick={() => setRequested(true)}
          >
            Request funding support
          </Button>
        </div>

        {requested && (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-teal-50 ring-1 ring-teal-200 p-4">
            <CheckCircle2 className="h-5 w-5 mt-0.5 text-teal-700 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold text-teal-900">Funding request confirmed</p>
              <p className="text-sm text-teal-900 leading-relaxed mt-1">
                Your request for ${cost} {notes && `for ${notes}`} has been logged (demo only).
                A partner coordinator would now review it and contact you within a few working days.
              </p>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
