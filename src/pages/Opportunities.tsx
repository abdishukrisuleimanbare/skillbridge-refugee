import { useState } from 'react';
import { BriefcaseBusiness, MapPin, Clock, UserCheck, CheckCircle2 } from 'lucide-react';
import { Button, Card, DemoBadge, VerificationBadge } from '@/components/ui';
import { OPPORTUNITIES } from '@/data';
import type { Opportunity, Passport, VerificationLevel } from '@/types';

function matchScore(o: Opportunity, passport: Passport): number {
  if (!passport.completed) return 40;
  let score = 55;
  if (o.skill === passport.profile.profession.toLowerCase().split(' ')[0]) score += 10;
  const testedCats = passport.results.map((r) => r.category.toLowerCase());
  if (testedCats.includes(o.skill.toLowerCase())) score += 15;
  const order: VerificationLevel[] = [
    'Self-declared',
    'Evidence submitted',
    'Skills-tested',
    'Partner-verified',
  ];
  score += order.indexOf(passport.verification) * 5;
  if (passport.bestScore >= o.minScore) score += 5;
  return Math.min(98, score);
}

function meetsRequirement(o: Opportunity, passport: Passport): boolean {
  const order: VerificationLevel[] = [
    'Self-declared',
    'Evidence submitted',
    'Skills-tested',
    'Partner-verified',
  ];
  const levelOk =
    order.indexOf(passport.verification) >= order.indexOf(o.minVerification) || !passport.completed;
  return levelOk && passport.bestScore >= o.minScore;
}

const TYPE_STYLE: Record<Opportunity['type'], string> = {
  Returnship: 'bg-primary-100 text-primary-800',
  Fellowship: 'bg-teal-100 text-teal-900',
  Mentorship: 'bg-amber-100 text-amber-900',
};

export default function Opportunities({
  passport,
  onNavigate,
}: {
  passport: Passport;
  onNavigate: (p: 'passport') => void;
}) {
  const [filter, setFilter] = useState<string>('All');
  const [requested, setRequested] = useState<Record<string, boolean>>({});

  const types = ['All', 'Returnship', 'Fellowship', 'Mentorship'];
  const visible = OPPORTUNITIES.filter((o) => filter === 'All' || o.type === filter);

  const sorted = [...visible].sort(
    (a, b) => matchScore(b, passport) - matchScore(a, passport),
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">
          Opportunities & Matching
        </h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-8 leading-relaxed">
        Returnships, fellowships and mentorships from vetted hiring partners. Match scores are
        based on your Skills Passport skills and verification level.
      </p>

      {passport.completed ? (
        <Card className="p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary-900">
              Matching as: {passport.profile.name || 'Unnamed profile'}
            </p>
            <p className="text-sm text-primary-700">
              Verification level: {passport.verification} · Best score: {passport.bestScore}%
            </p>
          </div>
          <VerificationBadge level={passport.verification} small />
        </Card>
      ) : (
        <Card className="p-5 mb-8 bg-primary-50 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-primary-800">
            Complete your Skills Passport to get accurate match scores.
          </p>
          <Button variant="secondary" onClick={() => onNavigate('passport')}>
            Build passport
          </Button>
        </Card>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
              filter === t
                ? 'bg-primary-600 text-white'
                : 'bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((o) => {
          const score = matchScore(o, passport);
          const eligible = meetsRequirement(o, passport);
          return (
            <Card key={o.id} className="p-6 flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${TYPE_STYLE[o.type]}`}
                  >
                    {o.type}
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-primary-950">{o.title}</h2>
                  <p className="text-sm font-medium text-primary-700">{o.partner}</p>
                </div>
                <div className="text-center shrink-0">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-extrabold ring-2 ${
                      eligible
                        ? 'bg-teal-50 text-teal-700 ring-teal-200'
                        : 'bg-primary-50 text-primary-500 ring-primary-100'
                    }`}
                    aria-label={`Match score ${score} percent`}
                  >
                    {score}%
                  </div>
                  <p className="mt-1 text-xs font-medium text-primary-600">match</p>
                </div>
              </div>

              <p className="text-sm text-primary-700 leading-relaxed flex-1">{o.description}</p>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-primary-600 font-medium">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {o.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {o.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" /> {o.skill}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold text-primary-600 mb-1.5">Minimum requirement</p>
                <VerificationBadge level={o.minVerification} small />
              </div>

              <div className="mt-5">
                {requested[o.id] ? (
                  <p className="flex items-center gap-2 rounded-xl bg-teal-50 ring-1 ring-teal-200 px-4 py-3 text-sm font-semibold text-teal-900">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Request sent (demo only)
                  </p>
                ) : (
                  <Button
                    variant={eligible ? 'teal' : 'secondary'}
                    onClick={() => setRequested({ ...requested, [o.id]: true })}
                  >
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    {o.type === 'Mentorship' ? 'Request mentor' : 'Apply (demo)'}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
