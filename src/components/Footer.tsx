import { HeartHandshake } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-primary-100 bg-primary-950 text-primary-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            </span>
            SkillBridge
          </div>
          <p className="text-sm text-primary-100" role="note">
            Demo prototype. AI-assisted build. No real personal data stored.
          </p>
        </div>
        <p className="mt-4 text-xs text-primary-300">
          Built for the ILO Mini-Hackathon — &ldquo;Unlocking Displaced Talent: Pathways for Skilled Refugees&rdquo;.
          All content, people and numbers shown are DEMO DATA.
        </p>
      </div>
    </footer>
  );
}
