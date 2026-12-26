import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Github } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EmsArchitectureDiagram } from '../components/EmsArchitectureDiagram';
import {
  CalculatorPreview,
  TemperaturePreview,
  TodoPreview,
} from '../components/MiniAppPreviews';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = usePortfolio();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-4">
          Project Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">
          The project you requested isn&apos;t listed in the portfolio.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </section>
    );
  }

  const showInteractive =
    project.previewType === 'calculator' ||
    project.previewType === 'todo' ||
    project.previewType === 'temperature';

  return (
    <>
      <SeoHead
        title={`${project.title} – Saurabh Tiwari`}
        description={project.shortDescription}
      />

      <article className="max-w-5xl mx-auto px-6 py-14 sm:py-20">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                project.status === 'Developing'
                  ? 'text-amber-700 dark:text-amber-400 font-medium'
                  : 'text-emerald-700 dark:text-emerald-400 font-medium'
              }
            >
              {project.status === 'Developing'
                ? 'Status: Under Development'
                : 'Status: Completed'}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
              >
                <Github className="w-4 h-4" />
                View Repository
              </a>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-500 border border-dashed border-slate-300 dark:border-slate-800 rounded-lg px-3.5 py-2">
                GitHub URL not yet configured (editable in Admin Portal)
              </span>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors"
              >
                Live Demo
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </header>

        {/* Hero Mockup or Interactive Live App */}
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#090D16] mb-12">
          {showInteractive ? (
            <div className="max-w-md mx-auto py-8 px-4">
              <div className="rounded-xl border border-slate-800 overflow-hidden min-h-[300px]">
                {project.previewType === 'calculator' && <CalculatorPreview />}
                {project.previewType === 'todo' && <TodoPreview />}
                {project.previewType === 'temperature' && <TemperaturePreview />}
              </div>
            </div>
          ) : (
            <div className="aspect-[16/9]">
              <SafeImage
                src={project.imageUrl}
                alt={`${project.title} showcase`}
                fallbackLabel={project.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Full Description & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
              {project.fullDescription}
            </p>
            {project.status === 'Developing' && (
              <p className="text-sm text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-lg p-4">
                Note: This project is actively under development. Repository links and final deployment details will be published once milestones are complete.
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Technology Stack
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-5">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-loose">
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Features List */}
        <section className="mb-12">
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white mb-6">
            Key Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-4 text-sm text-slate-700 dark:text-slate-300"
              >
                <Check className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Diagram for EMS */}
        {project.slug === 'employee-management-system' && (
          <section className="mb-12">
            <EmsArchitectureDiagram />
          </section>
        )}

        {/* Conversion Footer */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white mb-1.5">
              Need something similar for your business?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Let&apos;s scope the requirements, features, and timeline together.
            </p>
          </div>
          <Link
            to={`/contact?service=${encodeURIComponent(
              project.slug === 'employee-management-system'
                ? 'Business Management System'
                : 'Full Stack Web Development'
            )}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Discuss a Similar Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </article>
    </>
  );
}
