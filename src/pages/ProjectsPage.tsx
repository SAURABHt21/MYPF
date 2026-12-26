import { useMemo, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { SeoHead } from '../components/SeoHead';
import { ProjectCard } from '../components/ProjectCard';

type FilterMode = 'all' | 'developing' | 'completed' | 'frontend' | 'fullstack';

export function ProjectsPage() {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState<FilterMode>('all');

  const filtered = useMemo(() => {
    switch (filter) {
      case 'developing':
        return projects.filter((p) => p.status === 'Developing');
      case 'completed':
        return projects.filter((p) => p.status === 'Completed');
      case 'fullstack':
        return projects.filter((p) =>
          p.category.toLowerCase().includes('full stack')
        );
      case 'frontend':
        return projects.filter((p) =>
          !p.category.toLowerCase().includes('full stack')
        );
      default:
        return projects;
    }
  }, [projects, filter]);

  const tabs: { key: FilterMode; label: string }[] = [
    { key: 'all', label: 'All Projects' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'frontend', label: 'Frontend & Utility' },
    { key: 'developing', label: 'Under Development' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <>
      <SeoHead
        title="Projects – Saurabh Tiwari Portfolio"
        description="Explore Saurabh Tiwari's software development projects including the Employee Management System (in development), Quiz Test Website, and responsive web tools."
      />

      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Projects & Applications
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Real development work spanning full-stack business systems and responsive browser applications. Projects actively under development are clearly distinguished from completed builds.
          </p>
        </div>

        {/* Interactive Segmented Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#0D1119] border border-slate-200 dark:border-slate-800 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                filter === tab.key
                  ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-600 dark:text-slate-400">
            No projects match this filter yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, index) => (
              <div
                key={project.id}
                className={
                  index === 0 && filter === 'all' && project.slug === 'employee-management-system'
                    ? 'md:col-span-2 lg:col-span-3'
                    : ''
                }
              >
                <ProjectCard
                  project={project}
                  featuredWide={
                    index === 0 && filter === 'all' && project.slug === 'employee-management-system'
                  }
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
