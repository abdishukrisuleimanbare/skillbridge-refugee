import {
  GraduationCap,
  Landmark,
  Users,
  ArrowRight,
  Briefcase,
  Handshake,
  Lightbulb,
} from 'lucide-react';
import { Button, Card, DemoBadge, SdgTag } from '@/components/ui';
import type { Page } from '@/App';

const PATHWAYS = [
  {
    icon: GraduationCap,
    title: 'Credential Recognition',
    description:
      'Turn existing degrees and certificates into trusted credentials — even when documents are missing — with a Skills Passport and step-by-step verification.',
    sdgs: [4, 8] as const,
    page: 'passport' as Page,
  },
  {
    icon: Landmark,
    title: 'Legal & Financial Access',
    description:
      'Practical checklists for work authorisation, employer compliance and banking access, plus funding support for re-certification and bridging courses.',
    sdgs: [8, 16] as const,
    page: 'compliance' as Page,
  },
  {
    icon: Users,
    title: 'Local Experience & Networks',
    description:
      'Returnships, fellowships and mentorships with vetted hiring partners so skills meet local experience and real professional networks.',
    sdgs: [10, 17] as const,
    page: 'opportunities' as Page,
  },
];

export default function Landing({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const STEPS = [
    {
          n: 1,
      title: 'Share your skills',
      text: 'Add your profile, qualifications and languages — even if documents were lost along the way.',
    },
    {
      n: 2,
      title: 'Add evidence',
      text: 'Attach a portfolio, references or work samples so partners can see your work, not just your paperwork.',
    },
    {
      n: 3,
      title: 'Take a short skills test',
      text: 'A 5-question test per field lifts your verification level and makes your passport more trusted.',
    },
    {
      n: 4,
      title: 'Get matched',
      text: 'Your passport matches you to returnships, fellowships and mentors — with funding support if you need it.',
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <DemoBadge />
              <span className="text-sm font-medium text-primary-700">
                ILO Mini-Hackathon · Unlocking Displaced Talent
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-primary-950 leading-tight">
              Skilled. Experienced. <span className="text-teal-600">Ready to contribute.</span>
            </h1>
            <p className="mt-6 text-lg text-primary-800 leading-relaxed">
              Many skilled refugees hold degrees, technical skills and real work
              experience — yet systemic roadblocks push them into underemployment. This is
              &ldquo;brain waste&rdquo;. SkillBridge connects credential validation, legal and
              financial access, and local experience so displaced talent can become active
              contributors again.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button onClick={() => onNavigate('passport')} className="text-base">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
                I am a skilled refugee
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="teal" onClick={() => onNavigate('employer')} className="text-base">
                <Handshake className="h-5 w-5" aria-hidden="true" />
                I am an employer/partner
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="h-5 w-5 text-teal-600" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl font-bold text-primary-950 tracking-tight">
            Three pathways, one bridge
          </h2>
        </div>
        <p className="text-primary-700 mb-10 max-w-2xl leading-relaxed">
          Each pathway tackles one systemic roadblock. Explore them as a talent holder or as a
          partner organisation.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {PATHWAYS.map((p) => (
            <Card key={p.title} className="p-6 flex flex-col hover:shadow-md transition-shadow">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold text-primary-950">{p.title}</h3>
              <p className="mt-3 text-primary-700 leading-relaxed flex-1">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.sdgs.map((s) => (
                  <SdgTag key={s} n={s} />
                ))}
              </div>
              <button
                onClick={() => onNavigate(p.page)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 rounded"
              >
                Explore this pathway <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 bg-primary-50/60">
        <h2 className="text-2xl sm:text-3xl font-bold text-primary-950 tracking-tight">
          How it works
        </h2>
        <p className="text-primary-700 mb-10 max-w-2xl leading-relaxed">
          Four steps from underemployment to active contribution.
        </p>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-2xl bg-white p-6 ring-1 ring-primary-100 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-base font-extrabold text-white">
                {s.n}
              </span>
              <h3 className="mt-4 font-bold text-primary-950">{s.title}</h3>
              <p className="mt-2 text-sm text-primary-700 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Button onClick={() => onNavigate('passport')}>
            Start with step 1 <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <section className="bg-primary-950">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            See how a Skills Passport works
          </h2>
          <p className="mt-3 text-primary-200 max-w-xl mx-auto leading-relaxed">
            Build a profile, add qualifications and evidence, take a short skills test, and
            finish with a printable Skills Passport showing your verification level.
          </p>
          <div className="mt-6">
            <Button onClick={() => onNavigate('passport')} className="text-base">
              Start your Skills Passport
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
