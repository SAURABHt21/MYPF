import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DEVELOPMENT_PROCESS, WHY_WORK_WITH_ME } from '../data/defaults';
import { SeoHead } from '../components/SeoHead';

export function ProcessPage() {
  return (
    <>
      <SeoHead
        title="How I Work – Development Process | Saurabh Tiwari"
        description="Discover the structured 7-step software development workflow Saurabh Tiwari follows from requirement discovery through deployment and ongoing support."
      />

      <section className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            How I Work
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            A Clear, Predictable Development Process
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Every freelance engagement moves through seven structured stages so you always know what is being built, why each technical choice matters, and when milestones are delivered.
          </p>
        </div>

        <ol className="divide-y divide-slate-200 dark:divide-slate-800/80 border-t border-b border-slate-200 dark:border-slate-800/80 mb-20">
          {DEVELOPMENT_PROCESS.map((phase) => (
            <li
              key={phase.step}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-mono text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                  {phase.step}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-500">
                  Phase
                </span>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                  {phase.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  {phase.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mb-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8">
            Core Working Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
            {WHY_WORK_WITH_ME.map((item) => (
              <div
                key={item.title}
                className="pb-5 border-b border-slate-200 dark:border-slate-800/70"
              >
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-1">
              Ready to begin Step 01?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Send over your initial idea or scope to schedule a discussion.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
