import { useCallback, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Landing from '@/pages/Landing';
import SkillsPassport from '@/pages/SkillsPassport';
import BridgingPlan from '@/pages/BridgingPlan';
import ComplianceChecklist from '@/pages/ComplianceChecklist';
import Opportunities from '@/pages/Opportunities';
import EmployerView from '@/pages/EmployerView';
import ImpactDashboard from '@/pages/ImpactDashboard';
import ResponsibleAI from '@/pages/ResponsibleAI';
import { EMPTY_PASSPORT, type Passport } from '@/types';

export type Page =
  | 'home'
  | 'passport'
  | 'bridging'
  | 'compliance'
  | 'opportunities'
  | 'employer'
  | 'impact'
  | 'responsible-ai';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [passport, setPassport] = useState<Passport>(EMPTY_PASSPORT);

  const navigate = useCallback((p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-primary-50/40 text-primary-950 flex flex-col font-sans">
      <Navbar current={page} onNavigate={navigate} />
      <main className="flex-1">
        {page === 'home' && <Landing onNavigate={navigate} />}
        {page === 'passport' && (
          <SkillsPassport passport={passport} setPassport={setPassport} onNavigate={navigate} />
        )}
        {page === 'bridging' && <BridgingPlan passport={passport} />}
        {page === 'compliance' && <ComplianceChecklist />}
        {page === 'opportunities' && (
          <Opportunities passport={passport} onNavigate={navigate} />
        )}
        {page === 'employer' && <EmployerView />}
        {page === 'impact' && <ImpactDashboard />}
        {page === 'responsible-ai' && <ResponsibleAI />}
      </main>
      <Footer />
    </div>
  );
}
