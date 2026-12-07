import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Copy,
  FileWarning,
  Inbox,
  Link2,
  Paperclip,
  Plus,
  Printer,
  Trash2,
  Trophy,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  Button,
  Card,
  DemoBadge,
  EmptyState,
  ErrorText,
  Field,
  VerificationBadge,
  inputClass,
  inputErrorClass,
} from '@/components/ui';
import { TEST_QUESTIONS } from '@/data';
import {
  VERIFICATION_EXPLANATIONS,
  VERIFICATION_ORDER,
  type EvidenceItem,
  type Passport,
  type Qualification,
  type TestResult,
  type VerificationLevel,
} from '@/types';

const STEPS = ['Profile', 'Qualifications', 'Evidence', 'Skills Test', 'Passport'] as const;
const TEST_CATEGORIES = Object.keys(TEST_QUESTIONS);
const EVIDENCE_KINDS: EvidenceItem['kind'][] = ['Portfolio', 'Reference', 'Work sample'];

function computeVerification(
  quals: Qualification[],
  evidenceCount: number,
  tested: boolean,
): VerificationLevel {
  let level: VerificationLevel = 'Self-declared';
  if (evidenceCount > 0 || (quals.length > 0 && quals.every((q) => q.documentsMissing))) {
    level = 'Evidence submitted';
  }
  if (tested && evidenceCount > 0) level = 'Skills-tested';
  if (tested && evidenceCount >= 2 && quals.length > 0) level = 'Partner-verified';
  return level;
}

export default function SkillsPassport({
  passport,
  setPassport,
  onNavigate,
}: {
  passport: Passport;
  setPassport: (p: Passport) => void;
  onNavigate: (page: 'bridging' | 'opportunities') => void;
}) {
  const [step, setStep] = useState(0);

  const [profile, setProfile] = useState(passport.profile);
  const [quals, setQuals] = useState<Qualification[]>(passport.qualifications);
  const [evidence, setEvidence] = useState<EvidenceItem[]>(passport.evidence);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [category, setCategory] = useState<string>(TEST_CATEGORIES[0]);
  const [results, setResults] = useState<TestResult[]>(passport.results);

  const [newQual, setNewQual] = useState({ degree: '', institution: '', year: '' });
  const [newEvidence, setNewEvidence] = useState({ name: '', kind: 'Portfolio' as EvidenceItem['kind'] });
  const [fileChoice, setFileChoice] = useState('');
  const [showProfileErrors, setShowProfileErrors] = useState(false);
  const [maxVisitedStep, setMaxVisitedStep] = useState(0);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [uploadKind, setUploadKind] = useState<EvidenceItem['kind']>('Work sample');
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const questions = TEST_QUESTIONS[category];
  const answeredAll = questions.every((_, i) => answers[String(i)] !== undefined && answers[String(i)] !== null);
  const tested = results.length > 0;

  const verification = useMemo(
    () => computeVerification(quals, evidence.length, tested),
    [quals, evidence.length, tested],
  );
  const bestScore = useMemo(
    () => (results.length ? Math.max(...results.map((r) => Math.round((r.score / r.total) * 100))) : 0),
    [results],
  );

  const profileValid = profile.name.trim() !== '' && profile.profession.trim() !== '';

  const goToStep = (i: number) => {
    if (i > maxVisitedStep) return;
    setStep(i);
  };

  const addQualification = () => {
    const year = newQual.year.trim();
    if (!newQual.degree.trim()) return;
    if (year && !/^(19|20)\d{2}$/.test(year)) return;
    setQuals([
      ...quals,
      {
        id: crypto.randomUUID(),
        degree: newQual.degree.trim(),
        institution: newQual.institution.trim(),
        year: newQual.year.trim(),
        documentsMissing: false,
        verification: 'Self-declared',
      },
    ]);
    setNewQual({ degree: '', institution: '', year: '' });
  };

  const addEvidence = () => {
    const name = fileChoice.trim() || newEvidence.name.trim();
    if (!name || evidence.some((e) => e.name === name)) return;
    setEvidence([...evidence, { id: crypto.randomUUID(), name, kind: newEvidence.kind }]);
    setNewEvidence({ name: '', kind: newEvidence.kind });
    setFileChoice('');
  };

  const scoreTest = () => {
    const score = questions.reduce(
      (acc, q, i) => acc + (answers[String(i)] === q.answer ? 1 : 0),
      0,
    );
    const existing = results.filter((r) => r.category !== category);
    setResults([...existing, { category, score, total: questions.length }]);
  };

  const finishPassport = () => {
    setMaxVisitedStep(4);
    setPassport({
      profile,
      qualifications: quals,
      evidence,
      results,
      bestScore,
      verification,
      completed: true,
    });
    setStep(4);
  };

  const documentsMissing = quals.some((q) => q.documentsMissing);
  const lowScore = tested && bestScore < 50;

  const referenceCount = evidence.filter((e) => e.kind === 'Reference').length;

  const generateShareLink = () => {
    const slug = (profile.name.trim() || 'unnamed-profile')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const token = crypto.randomUUID().slice(0, 8);
    setShareLink(`https://skillbridge.demo/verify/${slug}-${token}`);
    setCopied(false);
  };

  const copyShareLink = async () => {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
    } catch {
      /* clipboard unavailable — the link stays selectable in the input */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sampleFiles = [
    'portfolio-draft.pdf',
    'reference-letter.pdf',
    'work-sample-project.docx',
  ];

  const openUpload = () => {
    setUploadKind('Work sample');
    setUploadFileName('');
    setUploadProgress(null);
    setUploadOpen(true);
  };

  const simulateUpload = () => {
    if (!uploadFileName.trim()) return;
    setUploadProgress(0);
    const timer = setInterval(() => {
      setUploadProgress((p) => {
        const next = (p ?? 0) + 25;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setEvidence((prev) => {
              if (prev.some((e) => e.name === uploadFileName.trim())) return prev;
              return [
                ...prev,
                { id: crypto.randomUUID(), name: uploadFileName.trim(), kind: uploadKind },
              ];
            });
            setUploadOpen(false);
            setUploadProgress(null);
          }, 350);
          return 100;
        }
        return next;
      });
    }, 300);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-primary-950 tracking-tight">Skills Passport</h1>
        <DemoBadge />
      </div>
      <p className="text-primary-700 mb-8 leading-relaxed">
        Build your passport step by step. Everything is stored on this device only — nothing is
        uploaded or shared.
      </p>

      {/* Step indicator */}
      <ol className="mb-8 grid grid-cols-5 gap-1" aria-label="Form steps">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-col items-center gap-1">
            <button
              onClick={() => goToStep(i)}
              disabled={i > maxVisitedStep}
              aria-current={step === i ? 'step' : undefined}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
                i === step
                  ? 'bg-primary-600 text-white'
                  : i < step
                    ? 'bg-teal-600 text-white'
                    : 'bg-primary-100 text-primary-700'
              }`}
            >
              {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
            </button>
            <span
              className={`hidden sm:block text-xs text-center ${
                i === step ? 'font-semibold text-primary-900' : 'text-primary-600'
              }`}
            >
              {s}
            </span>
            <span className="sm:hidden text-[10px] text-center text-primary-600">{i + 1}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-bold text-primary-950 mb-6 flex items-center gap-2">
            <User className="h-5 w-5 text-primary-600" aria-hidden="true" /> Your profile
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name">
              <input
                className={showProfileErrors && !profile.name.trim() ? inputErrorClass : inputClass}
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="e.g. Amina Yusuf"
                autoComplete="name"
                aria-required="true"
              />
              {showProfileErrors && !profile.name.trim() && (
                <ErrorText>Your full name is required.</ErrorText>
              )}
            </Field>
            <Field label="Country of origin">
              <input
                className={inputClass}
                value={profile.country}
                onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                placeholder="e.g. Syria"
              />
            </Field>
            <Field label="Languages" hint="Separate with commas">
              <input
                className={inputClass}
                value={profile.languages}
                onChange={(e) => setProfile({ ...profile, languages: e.target.value })}
                placeholder="e.g. Arabic, English"
              />
            </Field>
            <Field label="Profession">
              <input
                className={
                  showProfileErrors && !profile.profession.trim() ? inputErrorClass : inputClass
                }
                value={profile.profession}
                onChange={(e) => setProfile({ ...profile, profession: e.target.value })}
                placeholder="e.g. Software Developer"
                aria-required="true"
              />
              {showProfileErrors && !profile.profession.trim() && (
                <ErrorText>Your profession is required.</ErrorText>
              )}
            </Field>
            <Field label="Years of experience">
              <select
                className={inputClass}
                value={profile.yearsExperience}
                onChange={(e) => setProfile({ ...profile, yearsExperience: e.target.value })}
              >
                <option value="">Select…</option>
                <option>0–2 years</option>
                <option>3–5 years</option>
                <option>6–10 years</option>
                <option>10+ years</option>
              </select>
            </Field>
          </div>
          {showProfileErrors && !profileValid && (
            <div className="mt-6 rounded-xl bg-red-50 ring-1 ring-red-200 p-4">
              <p className="text-sm font-semibold text-red-800" role="alert">
                Please fill in your full name and profession so we can build your passport.
              </p>
            </div>
          )}
          <div className="mt-8 flex justify-end">
            <Button
              onClick={() => {
                if (!profileValid) {
                  setShowProfileErrors(true);
                  return;
                }
                setMaxVisitedStep(Math.max(maxVisitedStep, 1));
                setStep(1);
              }}
            >
              Next: Qualifications <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Card>
      )}

      {step === 1 && (
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-bold text-primary-950 mb-2">Qualifications</h2>
          <p className="text-sm text-primary-600 mb-6">
            Add the degrees or certificates you hold. If documents are lost or left behind, that
            is okay — say so and SkillBridge will plan around it.
          </p>

          <div className="grid gap-5 sm:grid-cols-3 mb-3">
            <div className="sm:col-span-2">
              <Field label="Degree / certificate">
                <input
                  className={inputClass}
                  value={newQual.degree}
                  onChange={(e) => setNewQual({ ...newQual, degree: e.target.value })}
                  placeholder="e.g. BSc Computer Science"
                />
              </Field>
            </div>
            <Field label="Year" hint="A 4-digit year, e.g. 2018">
              <input
                className={inputClass}
                value={newQual.year}
                onChange={(e) => setNewQual({ ...newQual, year: e.target.value })}
                placeholder="e.g. 2018"
                inputMode="numeric"
                aria-label="Year of qualification"
              />
            </Field>
            <div className="sm:col-span-3">
              <Field label="Institution">
                <input
                  className={inputClass}
                  value={newQual.institution}
                  onChange={(e) => setNewQual({ ...newQual, institution: e.target.value })}
                  placeholder="e.g. University of Damascus"
                />
              </Field>
            </div>
          </div>
          <Button onClick={addQualification} disabled={!newQual.degree.trim()} variant="secondary">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add qualification
          </Button>

          <div className="mt-6 space-y-3">
            {quals.length === 0 && (
              <EmptyState
                icon={ClipboardList}
                title="No qualifications added yet"
                description="Add your degree or certificate above. If your documents were lost or left behind, you can still continue — tick “My documents are missing” after adding it."
              />
            )}
            {quals.map((q) => {
              const qualLevel: VerificationLevel =
                tested && evidence.length >= 2 && quals.length > 0
                  ? 'Partner-verified'
                  : tested && evidence.length > 0
                    ? 'Skills-tested'
                    : evidence.length > 0
                      ? 'Evidence submitted'
                      : 'Self-declared';
              return (
              <div
                key={q.id}
                className="rounded-xl ring-1 ring-primary-100 bg-primary-50/50 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-primary-950">{q.degree}</p>
                    <p className="text-sm text-primary-700">
                      {q.institution || 'Institution not stated'} {q.year && `· ${q.year}`}
                    </p>
                  </div>
                  <button
                    onClick={() => setQuals(quals.filter((x) => x.id !== q.id))}
                    aria-label={`Remove ${q.degree}`}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <label className="mt-3 flex items-center gap-3 text-sm font-medium text-primary-900">
                  <input
                    type="checkbox"
                    checked={q.documentsMissing}
                    onChange={(e) =>
                      setQuals(
                        quals.map((x) =>
                          x.id === q.id ? { ...x, documentsMissing: e.target.checked } : x,
                        ),
                      )
                    }
                    className="h-5 w-5 rounded border-primary-300 text-primary-600 focus:ring-primary-500"
                  />
                  My documents are missing
                </label>
                <div className="mt-3 border-t border-primary-100 pt-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {VERIFICATION_ORDER.map((lvl, i) => {
                      const reached = VERIFICATION_ORDER.indexOf(qualLevel) >= i;
                      return (
                        <span key={lvl} className="flex items-center gap-1.5">
                          {i > 0 && <span className="text-primary-300" aria-hidden="true">→</span>}
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${
                              reached
                                ? 'bg-teal-50 text-teal-800 ring-teal-200'
                                : 'bg-gray-50 text-gray-400 ring-gray-200'
                            }`}
                          >
                            {lvl}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-primary-600 leading-relaxed">
                    {VERIFICATION_EXPLANATIONS[qualLevel].meaning}{' '}
                    <span className="font-semibold">
                      Confirmed by: {VERIFICATION_EXPLANATIONS[qualLevel].confirms}.
                    </span>
                  </p>
                </div>
              </div>
              );
            })}
          </div>

          {documentsMissing && (
            <div className="mt-6 rounded-xl ring-1 ring-teal-200 bg-teal-50 p-4">
              <p className="font-semibold text-teal-900 mb-1">Verification Pathway</p>
              <p className="text-sm text-teal-900 leading-relaxed mb-4">
                Some of your documents are missing. There is more than one route forward — these
                three routes are general examples (demo), not official requirements.
              </p>
              <ol className="space-y-3">
                <li className="flex items-start gap-3 rounded-xl bg-white ring-1 ring-teal-100 p-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">a</span>
                  <span>
                    <span className="block text-sm font-semibold text-primary-950">Skills assessment</span>
                    <span className="block text-sm text-primary-700 leading-relaxed">
                      Take a short skills test in your professional category to demonstrate your knowledge directly, without documents.
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-xl bg-white ring-1 ring-teal-100 p-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">b</span>
                  <span>
                    <span className="block text-sm font-semibold text-primary-950">Evidence review</span>
                    <span className="block text-sm text-primary-700 leading-relaxed">
                      Build a portfolio, collect references and add work samples so reviewers can assess your experience instead of your paperwork.
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-xl bg-white ring-1 ring-teal-100 p-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">c</span>
                  <span>
                    <span className="block text-sm font-semibold text-primary-950">Bridging / re-certification step</span>
                    <span className="block text-sm text-primary-700 leading-relaxed">
                      Enter a bridging programme or re-certification step that combines your existing experience with local requirements — see the Bridging Plan.
                    </span>
                  </span>
                </li>
              </ol>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <Button variant="secondary" onClick={() => setStep(0)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Button>
            <Button
              onClick={() => {
                setMaxVisitedStep(Math.max(maxVisitedStep, 2));
                setStep(2);
              }}
            >
              Next: Evidence <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-bold text-primary-950 mb-2 flex items-center gap-2">
            <Paperclip className="h-5 w-5 text-primary-600" aria-hidden="true" /> Evidence
          </h2>
          <p className="text-sm text-primary-600 mb-6">
            Attach portfolios, references or work samples. In this prototype, files are simulated —
            only their names are kept in memory.
          </p>

          <div className="rounded-xl bg-primary-50 p-4 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="text-sm font-semibold text-primary-900">Add your evidence</p>
              <Button onClick={openUpload}>
                <Upload className="h-4 w-4" aria-hidden="true" /> Upload document (demo)
              </Button>
            </div>
            <p className="text-sm font-semibold text-primary-900 mb-3">Choose a sample file (simulated)</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {sampleFiles.map((f) => (
                <button
                  key={f}
                  onClick={() => setFileChoice(f)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium ring-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
                    fileChoice === f
                      ? 'bg-primary-600 text-white ring-primary-600'
                      : 'bg-white text-primary-700 ring-primary-200 hover:bg-primary-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <Field label="Or type a file name">
              <input
                className={inputClass}
                value={newEvidence.name}
                onChange={(e) => {
                  setNewEvidence({ ...newEvidence, name: e.target.value });
                  setFileChoice('');
                }}
                placeholder="e.g. my-portfolio.pdf"
              />
            </Field>
            <div className="mt-3">
              <Field label="Evidence type">
                <select
                  className={inputClass}
                  value={newEvidence.kind}
                  onChange={(e) =>
                    setNewEvidence({ ...newEvidence, kind: e.target.value as EvidenceItem['kind'] })
                  }
                >
                  {EVIDENCE_KINDS.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="mt-4">
              <Button onClick={addEvidence} disabled={!fileChoice && !newEvidence.name.trim()}>
                <Plus className="h-4 w-4" aria-hidden="true" /> Attach evidence
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            {evidence.length === 0 && (
              <EmptyState
                icon={Inbox}
                title="Nothing attached yet"
                description="Pick a sample file above or type your own file name. Two or more items help you reach the highest verification level."
              />
            )}
            {evidence.map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between rounded-xl ring-1 ring-primary-100 bg-white p-3"
              >
                <div className="flex items-center gap-3">
                  <Paperclip className="h-4 w-4 text-primary-500" aria-hidden="true" />
                  <span className="text-sm font-medium text-primary-950">{e.name}</span>
                  <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-900">
                    {e.kind}
                  </span>
                </div>
                <button
                  onClick={() => setEvidence(evidence.filter((x) => x.id !== e.id))}
                  aria-label={`Remove ${e.name}`}
                  className="rounded-lg p-2 text-primary-500 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-between">
            <Button variant="secondary" onClick={() => setStep(1)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Button>
            <Button
              onClick={() => {
                setMaxVisitedStep(Math.max(maxVisitedStep, 3));
                setStep(3);
              }}
            >
              Next: Skills test <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-bold text-primary-950 mb-2 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary-600" aria-hidden="true" /> Short skills test
          </h2>
          <p className="text-sm text-primary-600 mb-6">
            Pick a category and answer 5 multiple-choice questions. You can re-test as many times
            as you like.
          </p>

          <div className="mb-6">
            <Field label="Category">
              <select
                className={inputClass}
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setAnswers({});
                }}
              >
                {TEST_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="space-y-6">
            {questions.map((q, i) => (
              <fieldset key={i} className="rounded-xl ring-1 ring-primary-100 p-4">
                <legend className="px-1 text-sm font-semibold text-primary-900">
                  {i + 1}. {q.question}
                </legend>
                <div className="mt-2 space-y-2">
                  {q.options.map((opt, oi) => (
                    <label key={oi} className="flex items-center gap-3 text-sm text-primary-900">
                      <input
                        type="radio"
                        name={`q-${category}-${i}`}
                        checked={answers[String(i)] === oi}
                        onChange={() => setAnswers({ ...answers, [String(i)]: oi })}
                        className="h-4 w-4 border-primary-300 text-primary-600 focus:ring-primary-500"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button onClick={scoreTest} disabled={!answeredAll}>
              Submit answers
            </Button>
            {answeredAll && (
              <Button variant="secondary" onClick={() => setAnswers({})}>
                Clear answers
              </Button>
            )}
          </div>

          {results.length > 0 && (
            <div className="mt-6 rounded-xl bg-teal-50 ring-1 ring-teal-200 p-4">
              <p className="font-semibold text-teal-900">Your results</p>
              <ul className="mt-2 space-y-1 text-sm text-teal-900">
                {results.map((r) => (
                  <li key={r.category}>
                    {r.category}: {r.score}/{r.total} (
                    {Math.round((r.score / r.total) * 100)}%)
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <Button variant="secondary" onClick={() => setStep(2)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Button>
            <Button
              onClick={finishPassport}
              disabled={!tested}
            >
              Finish: view Skills Passport <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          {!tested && (
            <p className="mt-4 text-right text-xs font-medium text-primary-600">
              Take the test and submit your answers to finish your passport.
            </p>
          )}
        </Card>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <Card className="p-6 sm:p-10" >
            <div id="skills-passport-card">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                    Skills Passport · DEMO DATA
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-950 mt-1">
                    {profile.name || 'Unnamed profile'}
                  </h2>
                  <p className="text-primary-700 mt-1">
                    {profile.profession}
                    {profile.yearsExperience && ` · ${profile.yearsExperience}`}
                  </p>
                  <p className="text-sm text-primary-600">
                    {[profile.country, profile.languages].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <VerificationBadge level={verification} />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-primary-950 mb-2">Qualifications</h3>
                  {quals.length === 0 && (
                    <p className="text-sm text-primary-600">None listed.</p>
                  )}
                  <ul className="space-y-2">
                    {quals.map((q) => (
                      <li key={q.id} className="text-sm text-primary-900">
                        <span className="font-semibold">{q.degree}</span>
                        {q.institution && ` · ${q.institution}`} {q.year && `· ${q.year}`}
                        {q.documentsMissing && (
                          <span className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                            <FileWarning className="h-3.5 w-3.5" aria-hidden="true" /> Documents missing
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-primary-950 mb-2">Evidence</h3>
                  {evidence.length === 0 && <p className="text-sm text-primary-600">None attached.</p>}
                  <ul className="space-y-1 text-sm text-primary-900">
                    {evidence.map((e) => (
                      <li key={e.id}>
                        {e.name} <span className="text-primary-500">({e.kind})</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-primary-950 mb-2">Skills test results</h3>
                  {results.length === 0 && (
                    <p className="text-sm text-primary-600">No tests taken.</p>
                  )}
                  <ul className="space-y-1 text-sm text-primary-900">
                    {results.map((r) => (
                      <li key={r.category}>
                        {r.category}: {r.score}/{r.total}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-primary-950 mb-2">Verification level</h3>
                  <ol className="space-y-1.5 text-sm">
                    {VERIFICATION_ORDER.map((lvl) => (
                      <li
                        key={lvl}
                        className={`flex items-center gap-2 ${
                          lvl === verification ? 'font-bold text-teal-700' : 'text-primary-600'
                        }`}
                      >
                        {lvl === verification ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <span className="inline-block h-4 w-4" />
                        )}
                        {lvl}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-2 text-xs text-primary-600 leading-relaxed">
                    {VERIFICATION_EXPLANATIONS[verification].meaning}{' '}
                    <span className="font-semibold">
                      Confirmed by: {VERIFICATION_EXPLANATIONS[verification].confirms}.
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl ring-1 ring-primary-100 bg-primary-50/60 p-4">
                <h3 className="font-semibold text-primary-950 mb-3">Skills Evidence Score</h3>
                <div className="grid gap-4 sm:grid-cols-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-500">Test score</p>
                    <p className="text-lg font-bold text-primary-950">{bestScore}%</p>
                    <p className="text-xs text-primary-600">Best result across skills tests</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-500">Evidence provided</p>
                    <p className="text-lg font-bold text-primary-950">{evidence.length}</p>
                    <p className="text-xs text-primary-600">Portfolios, work samples and files</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-500">References</p>
                    <p className="text-lg font-bold text-primary-950">{referenceCount}</p>
                    <p className="text-xs text-primary-600">Reference letters from employers</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary-500">Verification Level</p>
                    <p className="text-lg font-bold text-teal-700">{verification}</p>
                    <p className="text-xs text-primary-600">Final level shown to partners</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 print:hidden">
              <Button onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden="true" /> Print / save as PDF
              </Button>
              <Button variant="secondary" onClick={() => setStep(3)}>
                Re-take test
              </Button>
            </div>
          </Card>

          <Card className="p-6 print:hidden">
            <h3 className="font-bold text-primary-950 flex items-center gap-2">
              <Link2 className="h-5 w-5 text-primary-600" aria-hidden="true" /> Share with an
              employer (demo)
            </h3>
            {shareLink ? (
              <>
                <p className="mt-2 text-sm text-primary-700 leading-relaxed">
                  This simulated link shows your verification level and Skills Evidence Score —
                  never your personal documents. It is a demo only and does not open a real page.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <input
                    readOnly
                    value={shareLink}
                    aria-label="Demo share link"
                    onFocus={(e) => e.currentTarget.select()}
                    className={`${inputClass} flex-1 min-w-[220px] font-mono text-sm`}
                  />
                  <Button onClick={copyShareLink}>
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" /> Copy link
                      </>
                    )}
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setShareLink(null);
                      setCopied(false);
                    }}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Revoke link
                  </Button>
                </div>
                <p className="mt-3 text-xs font-medium text-primary-600" aria-live="polite">
                  {copied
                    ? 'Link copied to your clipboard (demo only — the URL does not exist).'
                    : 'Demo link. Anyone who opens it would see a read-only passport preview in a real deployment.'}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm text-primary-700 leading-relaxed">
                  Create a simulated public link so an employer can preview your verification level
                  and Skills Evidence Score. Nothing is published — this is a demo of the sharing
                  flow.
                </p>
                <div className="mt-4">
                  <Button onClick={generateShareLink}>
                    <Link2 className="h-4 w-4" aria-hidden="true" /> Generate demo link
                  </Button>
                </div>
              </>
            )}
          </Card>

          {(documentsMissing || lowScore) && (
            <Card className="p-6 ring-1 ring-amber-200 bg-amber-50">
              <h3 className="font-bold text-amber-900 flex items-center gap-2">
                <FileWarning className="h-5 w-5" aria-hidden="true" /> Bridging plan recommended
              </h3>
              <p className="mt-2 text-sm text-amber-900 leading-relaxed">
                {documentsMissing && lowScore
                  ? 'Some documents are missing and your test score is below 50%. A personalised bridging plan can help.'
                  : documentsMissing
                    ? 'Some of your documents are missing. A personalised bridging plan can help you verify your skills another way.'
                    : 'Your test score is below 50%. A personalised bridging plan can help you improve it.'}
              </p>
              <div className="mt-4">
                <Button variant="teal" onClick={() => onNavigate('bridging')}>
                  View your Bridging Plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          )}

          {!documentsMissing && !lowScore && (
            <Card className="p-6 bg-teal-50 ring-1 ring-teal-200">
              <h3 className="font-bold text-teal-900">You are ready to explore opportunities</h3>
              <p className="mt-2 text-sm text-teal-900 leading-relaxed">
                Returnships, fellowships and mentorships are matched to your skills and
                verification level.
              </p>
              <div className="mt-4">
                <Button variant="teal" onClick={() => onNavigate('opportunities')}>
                  Find matched opportunities <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Demo document upload modal */}
      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-modal-title"
          onClick={() => uploadProgress === null && setUploadOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <h3 id="upload-modal-title" className="text-lg font-bold text-primary-950">
                Upload document
              </h3>
              <button
                onClick={() => setUploadOpen(false)}
                aria-label="Close upload dialog"
                className="rounded-lg p-1.5 text-primary-500 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {uploadProgress === null ? (
              <>
                <p className="text-sm text-primary-600 leading-relaxed mb-5">
                  Attach a work sample or certificate for the evidence review route. This is a
                  demo — no file is uploaded or stored; only the file name is added to your
                  passport on this device.
                </p>
                <div className="space-y-4">
                  <Field label="File name (simulated picker)">
                    <input
                      className={inputClass}
                      value={uploadFileName}
                      onChange={(e) => setUploadFileName(e.target.value)}
                      placeholder="e.g. nursing-certificate.pdf"
                    />
                  </Field>
                  <div className="flex flex-wrap gap-2">
                    {sampleFiles.map((f) => (
                      <button
                        key={f}
                        onClick={() => setUploadFileName(f)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ring-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
                          uploadFileName === f
                            ? 'bg-primary-600 text-white ring-primary-600'
                            : 'bg-white text-primary-700 ring-primary-200 hover:bg-primary-50'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  <Field label="Document type">
                    <select
                      className={inputClass}
                      value={uploadKind}
                      onChange={(e) =>
                        setUploadKind(e.target.value as EvidenceItem['kind'])
                      }
                    >
                      {EVIDENCE_KINDS.map((k) => (
                        <option key={k}>{k}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                  <Button variant="secondary" onClick={() => setUploadOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={simulateUpload} disabled={!uploadFileName.trim()}>
                    <Upload className="h-4 w-4" aria-hidden="true" /> Attach
                  </Button>
                </div>
              </>
            ) : (
              <div className="py-4">
                <p className="text-sm font-semibold text-primary-900 mb-3">
                  {uploadProgress < 100
                    ? `Attaching ${uploadFileName.trim()}…`
                    : 'Attached to your passport.'}
                </p>
                <div
                  className="h-3 rounded-full bg-primary-100 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={uploadProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="mt-3 text-xs text-primary-600">
                  Demo upload — nothing leaves this device.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
