import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Database,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/defaults';
import { SeoHead } from '../components/SeoHead';

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case 'frontend':
      return <Code2 className="w-5 h-5" />;
    case 'backend':
      return <Server className="w-5 h-5" />;
    case 'database':
      return <Database className="w-5 h-5" />;
    case 'tools':
      return <Wrench className="w-5 h-5" />;
    default:
      return <ShieldCheck className="w-5 h-5" />;
  }
}

export function SkillsPage() {
  return (
    <>
      <SeoHead
        title="Technical Skills – Saurabh Tiwari"
        description="Technical skills across Frontend (React.js, HTML5, CSS3, JavaScript), Backend (Java, Spring Boot, Spring Security, JWT), MySQL, Git, Postman, and Python."
      />

      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            Technical Capabilities
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Skills & Engineering Stack
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            A focused overview of the languages, frameworks, database practices, and development tools I use to build full-stack web applications—presented honestly without arbitrary percentage ratings.
          </p>
        </div>

        <div className="space-y-8">
          {SKILL_CATEGORIES.map((category) => (
            <section
              key={category.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800/80 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                    <CategoryIcon id={category.id} />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
                      {category.summary}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-500 tabular-nums whitespace-nowrap">
                  {category.items.length} capabilities
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-lg bg-slate-50 dark:bg-[#090D16] border border-slate-200/70 dark:border-slate-800/80 px-4 py-3.5"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {skill.focus}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            Looking for a specific combination of React, Spring Boot, REST APIs, and relational MySQL development for your project?
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Discuss Requirements
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
