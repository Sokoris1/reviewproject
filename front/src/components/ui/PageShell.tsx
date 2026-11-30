import type { ReactNode } from 'react';

interface PageShellProps {
  title: string;
  intro?: string;
  children: ReactNode;
}

export const PageShell = ({ title, intro, children }: PageShellProps) => {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 font-comfortaa sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h1>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate-600">{intro}</p>}
      <div className="mt-8 space-y-5 leading-relaxed text-slate-700">{children}</div>
    </article>
  );
};
