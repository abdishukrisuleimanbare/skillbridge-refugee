import type { ReactNode } from 'react';
import { BadgeCheck, ShieldQuestion, GraduationCap, Landmark } from 'lucide-react';
import type { VerificationLevel } from '@/types';

export function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-amber-100 text-amber-900 text-xs font-semibold px-2.5 py-1 uppercase tracking-wide">
      Demo data
    </span>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white shadow-sm ring-1 ring-primary-100 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-primary-950 tracking-tight">{title}</h2>
      {subtitle && <p className="mt-2 text-primary-700 leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'teal';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  const styles: Record<string, string> = {
    primary:
      'bg-primary-600 text-white hover:bg-primary-700 focus-visible:outline-primary-600 disabled:bg-primary-300',
    teal: 'bg-teal-600 text-white hover:bg-teal-700 focus-visible:outline-teal-600 disabled:bg-teal-300',
    secondary:
      'bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50 disabled:text-primary-300',
    ghost: 'bg-transparent text-primary-700 hover:bg-primary-50 disabled:text-primary-300',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

const VERIFICATION_STYLE: Record<VerificationLevel, { cls: string; icon: typeof BadgeCheck }> = {
  'Self-declared': { cls: 'bg-gray-100 text-gray-700 ring-gray-200', icon: ShieldQuestion },
  'Evidence submitted': { cls: 'bg-primary-50 text-primary-700 ring-primary-200', icon: GraduationCap },
  'Skills-tested': { cls: 'bg-teal-50 text-teal-800 ring-teal-200', icon: BadgeCheck },
  'Partner-verified': { cls: 'bg-teal-600 text-white ring-teal-600', icon: Landmark },
};

export function VerificationBadge({ level, small = false }: { level: VerificationLevel; small?: boolean }) {
  const { cls, icon: Icon } = VERIFICATION_STYLE[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ring-1 font-semibold ${cls} ${
        small ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      <Icon className={small ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
      {level}
    </span>
  );
}

export function SdgTag({ n }: { n: 4 | 8 | 10 | 16 | 17 }) {
  const names: Record<number, string> = {
    4: 'Quality Education',
    8: 'Decent Work & Growth',
    10: 'Reduced Inequalities',
    16: 'Strong Institutions',
    17: 'Partnerships',
  };
  return (
    <span className="inline-flex items-center rounded-full bg-teal-100 text-teal-900 text-xs font-semibold px-2.5 py-1">
      SDG {n} · {names[n]}
    </span>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-primary-900 mb-1.5">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-primary-600">{hint}</span>}
    </label>
  );
}

export const inputClass =
  'w-full rounded-xl border-0 ring-1 ring-primary-200 bg-white px-4 py-3 text-primary-950 placeholder:text-primary-300 focus:ring-2 focus:ring-primary-500 outline-none transition-shadow';

export const inputErrorClass =
  'w-full rounded-xl border-0 ring-1 ring-red-400 bg-white px-4 py-3 text-primary-950 placeholder:text-primary-300 focus:ring-2 focus:ring-red-500 outline-none transition-shadow';

export function ErrorText({ children }: { children: ReactNode }) {
  return (
    <p className="mt-1.5 text-xs font-semibold text-red-700" role="alert">
      {children}
    </p>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof BadgeCheck;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl bg-primary-50 p-6 text-center">
      <Icon className="h-8 w-8 text-primary-400" aria-hidden="true" />
      <p className="font-semibold text-primary-900">{title}</p>
      <p className="text-sm text-primary-700 leading-relaxed">{description}</p>
    </div>
  );
}
