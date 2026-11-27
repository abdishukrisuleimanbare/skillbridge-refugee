import { useState } from 'react';
import { CalendarCheck, Search } from 'lucide-react';
import { Button, Card, DemoBadge, VerificationBadge, inputClass } from '@/components/ui';
import { CANDIDATES } from '@/data';
import type { VerificationLevel } from '@/types';

const SKILLS = ['All skills', 'IT', 'Business', 'Healthcare support', 'Education'];
const LEVELS: (VerificationLevel | 'All levels')[] = [
  'All levels',
  'Self-declared',
  'Evidence submitted',
  'Skills-tested',
  'Partner-verified',
];

export default function EmployerView() {
  const [skill, setSkill] = useState(SKILLS[0]);
  const [level, setLevel] = useState<VerificationLevel | 'All levels'>(LEVELS[0]);
  const [search, setSearch] = useState('');
  const [offers, setOffers] = useState<Record<string, string>>({});
  const [offerFor, setOfferFor] = useState<string | null>(null);

  const visible = CANDIDATES.filter((c) => {
    if (skill !== 'All skills' && c.skill !== skill) return false;
    if (level !== 'All levels' && c.verification !== level) return false;
    if (
      search.trim() &&
      !`${c.name} ${c.profession} ${c.country} ${c.languages}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
      return false;
    return true;
  });

  const makeOffer = (id: string, kind: 'interview' | 'returnship') => {
    setOffers({ ...offers, [id]: kind });
    setOfferFor(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">
          Employer / Partner View
        </h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-8 leading-relaxed">
        Browse vetted displaced-talent candidates. Every profile shows a verification level and
        skills-test score so you can hire with confidence.
      </p>

      <Card className="p-5 mb-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-primary-900">Skill area</span>
            <select className={inputClass} value={skill} onChange={(e) => setSkill(e.target.value)}>
              {SKILLS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-primary-900">
              Verification level
            </span>
            <select
              className={inputClass}
              value={level}
              onChange={(e) => setLevel(e.target.value as VerificationLevel | 'All levels')}
            >
              {LEVELS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-primary-900">Search</span>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-400"
                aria-hidden="true"
              />
              <input
                className={`${inputClass} pl-9`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name, profession, language…"
              />
            </div>
          </label>
        </div>
      </Card>

      {visible.length === 0 ? (
        <Card className="p-10 text-center">
          <p className="text-primary-700 font-medium">No candidates match these filters (demo data).</p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((c) => (
            <Card key={c.id} className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-primary-950">{c.name}</h2>
                  <p className="text-sm font-medium text-primary-700">
                    {c.profession} · {c.years} yrs experience
                  </p>
                  <p className="mt-1 text-xs text-primary-600">
                    {c.country} · Speaks {c.languages}
                  </p>
                </div>
                <div className="text-center shrink-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-sm font-extrabold text-teal-700 ring-2 ring-teal-200">
                    {c.score}%
                  </div>
                  <p className="mt-1 text-xs font-medium text-primary-600">skills test</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <VerificationBadge level={c.verification} small />
                <span className="rounded-full bg-primary-100 px-2.5 py-1 text-xs font-semibold text-primary-800">
                  {c.skill}
                </span>
              </div>

              <div className="mt-5">
                {offers[c.id] ? (
                  <p className="flex items-center gap-2 rounded-xl bg-teal-50 ring-1 ring-teal-200 px-4 py-3 text-sm font-semibold text-teal-900">
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    {offers[c.id] === 'interview' ? 'Interview offered' : 'Returnship offered'} (demo
                    only)
                  </p>
                ) : offerFor === c.id ? (
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => makeOffer(c.id, 'interview')} className="flex-1">
                      Offer interview
                    </Button>
                    <Button variant="teal" onClick={() => makeOffer(c.id, 'returnship')} className="flex-1">
                      Offer returnship
                    </Button>
                    <Button variant="ghost" onClick={() => setOfferFor(null)}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button variant="secondary" onClick={() => setOfferFor(c.id)}>
                    Offer returnship / interview
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
