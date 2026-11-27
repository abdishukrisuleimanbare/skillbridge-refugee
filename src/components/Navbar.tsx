import { useState } from 'react';
import { Menu, X, Waypoints as BridgeIcon } from 'lucide-react';
import type { Page } from '@/App';

const NAV: { page: Page; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'passport', label: 'Skills Passport' },
  { page: 'bridging', label: 'Bridging Plan' },
  { page: 'compliance', label: 'Compliance' },
  { page: 'opportunities', label: 'Opportunities' },
  { page: 'employer', label: 'Employers' },
  { page: 'impact', label: 'Impact' },
  { page: 'responsible-ai', label: 'Responsible AI' },
];

export default function Navbar({
  current,
  onNavigate,
}: {
  current: Page;
  onNavigate: (p: Page) => void;
}) {
  const [open, setOpen] = useState(false);

  const go = (p: Page) => {
    onNavigate(p);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-primary-100">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <button
            onClick={() => go('home')}
            className="flex items-center gap-2 font-bold text-lg text-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <BridgeIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            SkillBridge
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.page}
                onClick={() => go(n.page)}
                aria-current={current === n.page ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
                  current === n.page
                    ? 'bg-primary-50 text-primary-800'
                    : 'text-primary-700 hover:bg-primary-50'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>

          <button
            className="lg:hidden rounded-lg p-2 text-primary-800 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="lg:hidden pb-4">
            <div className="grid grid-cols-2 gap-1">
              {NAV.map((n) => (
                <button
                  key={n.page}
                  onClick={() => go(n.page)}
                  aria-current={current === n.page ? 'page' : undefined}
                  className={`rounded-lg px-3 py-3 text-left text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 ${
                    current === n.page
                      ? 'bg-primary-50 text-primary-800'
                      : 'text-primary-700 hover:bg-primary-50'
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        )}  
      </nav>
    </header>
  );
}
