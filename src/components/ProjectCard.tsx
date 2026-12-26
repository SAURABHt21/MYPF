import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import {
  CalculatorPreview,
  TemperaturePreview,
  TodoPreview,
} from './MiniAppPreviews';
import type { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  featuredWide?: boolean;
}

export function ProjectCard({ project, featuredWide = false }: ProjectCardProps) {
  const showInteractive =
    project.previewType === 'calculator' ||
    project.previewType === 'todo' ||
    project.previewType === 'temperature';

  return (
    <article
      className={`group flex flex-col h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700 ${
        featuredWide ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Visual Preview Slot */}
      <div
        className={`relative overflow-hidden bg-slate-100 dark:bg-[#090D16] ${
          featuredWide
            ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px]'
            : 'aspect-[4/3]'
        }`}
      >
        {showInteractive ? (
          <div className="w-full h-full">
            {project.previewType === 'calculator' && <CalculatorPreview />}
            {project.previewType === 'todo' && <TodoPreview />}
            {project.previewType === 'temperature' && <TemperaturePreview />}
          </div>
        ) : (
          <Link to={`/projects/${project.slug}`} className="block w-full h-full">
            <SafeImage
              src={project.imageUrl}
              alt={`${project.title} preview`}
              fallbackLabel={project.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </Link>
        )}
      </div>

      {/* Content Slot */}
      <div
        className={`flex flex-col flex-1 justify-between p-6 ${
          featuredWide ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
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
              {project.status === 'Developing' ? 'Under Development' : 'Completed'}
            </span>
          </div>

          <h3
            className={`font-display font-semibold text-slate-900 dark:text-white tracking-tight mb-2.5 ${
              featuredWide ? 'text-2xl' : 'text-lg'
            }`}
          >
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            {project.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
            {project.techStack.slice(0, 5).join(' · ')}
            {project.techStack.length > 5 ? ` · +${project.techStack.length - 5}` : ''}
          </p>
          <div className="flex items-center justify-between gap-4">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
            >
              View Case Details
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
              >
                Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
