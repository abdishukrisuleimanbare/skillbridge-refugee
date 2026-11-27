import { Award, Handshake, TrendingUp, UserPlus } from 'lucide-react';
import { Card, DemoBadge, SdgTag } from '@/components/ui';

const METRICS = [
  { label: 'Profiles created', value: 1240, icon: UserPlus, delta: '+18% this quarter' },
  { label: 'Skills verified', value: 865, icon: Award, delta: '+24% this quarter' },
  { label: 'Matches made', value: 412, icon: TrendingUp, delta: '+31% this quarter' },
  { label: 'Mentorships started', value: 198, icon: Handshake, delta: '+12% this quarter' },
];

const MONTHLY = [
  { month: 'Jun', profiles: 18, matches: 6 },
  { month: 'Jul', profiles: 24, matches: 9 },
  { month: 'Aug', profiles: 30, matches: 12 },
  { month: 'Sep', profiles: 38, matches: 16 },
  { month: 'Oct', profiles: 46, matches: 21 },
  { month: 'Nov', profiles: 58, matches: 27 },
];

const VERIFICATION_SPLIT = [
  { level: 'Self-declared', pct: 18 },
  { level: 'Evidence submitted', pct: 32 },
  { level: 'Skills-tested', pct: 34 },
  { level: 'Partner-verified', pct: 16 },
];

const SDGS: { n: 4 | 8 | 10 | 16 | 17; text: string }[] = [
  { n: 4, text: 'Skills testing and bridging courses reopen pathways to recognised education.' },
  { n: 8, text: 'Returnships and fellowships convert underemployment into decent work.' },
  { n: 10, text: 'Verification levels replace missing paperwork, reducing inequality.' },
  { n: 16, text: 'Transparent, standardised processes build trust with institutions.' },
  { n: 17, text: 'Partners between employers, NGOs and regulators power every match.' },
];

export default function ImpactDashboard() {
  const maxProfiles = Math.max(...MONTHLY.map((m) => m.profiles));
  const maxMatches = Math.max(...MONTHLY.map((m) => m.matches));
  const maxMetric = Math.max(...METRICS.map((m) => m.value));

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">Impact Dashboard</h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-8 leading-relaxed">
        Illustrative, anonymised numbers showing how SkillBridge pathways convert displaced talent
        into active contribution.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        {METRICS.map((m) => (
          <Card key={m.label} className="p-6">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
              <m.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-3xl font-extrabold text-primary-950">
              {m.value.toLocaleString()}
            </p>
            <p className="text-sm font-medium text-primary-700">{m.label}</p>
            <p className="mt-1 text-xs font-semibold text-teal-700">{m.delta}</p>
            <div className="mt-3 h-1.5 rounded-full bg-primary-100">
              <div
                className="h-full rounded-full bg-teal-500"
                style={{ width: `${(m.value / maxMetric) * 100}%` }}
              />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-10">
        <Card className="p-6">
          <h2 className="font-bold text-primary-950 mb-1">Profiles created per month</h2>
          <p className="text-xs text-primary-600 mb-6">DEMO DATA</p>
          <div className="flex items-end gap-3 h-44" role="img" aria-label="Bar chart of profiles created per month, rising from 18 in June to 58 in November">
            {MONTHLY.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-bold text-primary-800">{m.profiles}</span>
                <div
                  className="w-full rounded-t-lg bg-primary-500 transition-all hover:bg-primary-600"
                  style={{ height: `${(m.profiles / maxProfiles) * 100}%` }}
                />
                <span className="text-xs text-primary-600 font-medium">{m.month}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-bold text-primary-950 mb-1">Matches made per month</h2>
          <p className="text-xs text-primary-600 mb-6">DEMO DATA</p>
          <div className="flex items-end gap-3 h-44" role="img" aria-label="Bar chart of matches made per month, rising from 6 in June to 27 in November">
            {MONTHLY.map((m) => (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-bold text-teal-800">{m.matches}</span>
                <div
                  className="w-full rounded-t-lg bg-teal-500 transition-all hover:bg-teal-600"
                  style={{ height: `${(m.matches / maxMatches) * 100}%` }}
                />
                <span className="text-xs text-primary-600 font-medium">{m.month}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 mb-10">
        <h2 className="font-bold text-primary-950 mb-1">Verification levels across profiles</h2>
        <p className="text-xs text-primary-600 mb-6">DEMO DATA</p>
        <div className="space-y-4">
          {VERIFICATION_SPLIT.map((v) => (
            <div key={v.level}>
              <div className="flex justify-between text-sm font-medium text-primary-900 mb-1">
                <span>{v.level}</span>
                <span>{v.pct}%</span>
              </div>
              <div className="h-3 rounded-full bg-primary-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-500 to-teal-500"
                  style={{ width: `${v.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 sm:p-8 bg-gradient-to-br from-primary-950 to-primary-800 text-white ring-0">
        <h2 className="text-xl font-bold mb-1">SDG alignment</h2>
        <p className="text-sm text-primary-200 mb-6">DEMO DATA</p>
        <ul className="space-y-4">
          {SDGS.map((s) => (
            <li key={s.n} className="flex flex-col sm:flex-row sm:items-center gap-3">
              <SdgTag n={s.n} />
              <span className="text-sm text-primary-100 leading-relaxed">{s.text}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
