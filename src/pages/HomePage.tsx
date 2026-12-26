import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, MessageSquareQuote } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import {
  DEVELOPMENT_PROCESS,
  HERO_IMAGE,
  WHY_WORK_WITH_ME,
} from '../data/defaults';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { ProjectCard } from '../components/ProjectCard';
import { ServiceIcon } from '../components/ServiceIcon';
import { EmsArchitectureDiagram } from '../components/EmsArchitectureDiagram';

export function HomePage() {
  const { settings, projects, services, testimonials } = usePortfolio();
  const flagship = projects.find((p) => p.slug === 'employee-management-system') || projects[0];
  const secondaryProjects = projects.filter((p) => p.id !== flagship?.id).slice(0, 3);

  return (
    <>
      <SeoHead
        title="Saurabh Tiwari – Freelance Java Full Stack Developer"
        description="Building responsive websites, scalable Spring Boot backends, and custom business management systems for startups and businesses."
      />

      {/* Hero Section: Balanced 2-Column Split */}
      <section className="relative border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-4 tracking-wide">
                {settings.availabilityStatus} · Java Full Stack Development
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white mb-6">
                Building Digital Solutions That Help Businesses Grow.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-8">
                I&apos;m Saurabh Tiwari, a Java Full Stack Developer building responsive websites, scalable web applications, and customized business solutions.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Explore My Work
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B0F17] min-h-[280px] sm:min-h-[360px]"
            >
              <SafeImage
                src={HERO_IMAGE}
                alt="Minimalist dark software engineering workstation showing system architecture diagram"
                fallbackLabel="Full Stack Development Studio"
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-[#07090E]/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <p className="text-xs text-slate-300 font-mono">
                  React.js · Java · Spring Boot · Spring Security · MySQL
                </p>
              </div>
            </motion.div>
          </div>

          {/* Honest Full-Width Stack & Education Strip Below Split */}
          <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Core Focus</p>
              <p className="font-medium text-slate-900 dark:text-white">Java Full Stack Web Apps</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Frontend & APIs</p>
              <p className="font-medium text-slate-900 dark:text-white">React.js & RESTful Services</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Database Layer</p>
              <p className="font-medium text-slate-900 dark:text-white">MySQL, JPA & Hibernate</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Availability</p>
              <p className="font-medium text-slate-900 dark:text-white">{settings.availabilityStatus}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              Services I Provide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Practical Engineering for Real Business Needs
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            View All 7 Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, idx) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                  {service.summary}
                </p>
              </div>
              <Link
                to={`/contact?service=${encodeURIComponent(service.inquiryValue)}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline pt-4 border-t border-slate-100 dark:border-slate-800/80"
              >
                Discuss Your Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship Project Spotlight */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Projects & Live Previews
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            Browse All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {flagship && <ProjectCard project={flagship} featuredWide />}
          {flagship?.slug === 'employee-management-system' && <EmsArchitectureDiagram />}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* How I Work (Concise Preview) */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              How I Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              A Structured Seven-Step Delivery Process
            </h2>
          </div>
          <Link
            to="/process"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            Explore Full Process
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEVELOPMENT_PROCESS.slice(0, 4).map((phase) => (
            <div key={phase.step} className="pt-5 border-t border-slate-300 dark:border-slate-700">
              <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                Step {phase.step}
              </span>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mt-2 mb-2">
                {phase.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              Why Work With Me
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Built on Clear Code and Honest Communication
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Every engagement emphasizes readable architecture, predictable database integrity, responsive interfaces, and direct updates aligned to your agreed scope.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {WHY_WORK_WITH_ME.slice(0, 8).map((item) => (
              <div key={item.title} className="pb-5 border-b border-slate-200 dark:border-slate-800/80">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials (Strict Honest Empty State When None Approved) */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            Client Testimonials
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Feedback From Collaborations
          </h2>
        </div>

        {testimonials.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/60 dark:bg-[#0D1119]/60 p-10 text-center max-w-2xl">
            <MessageSquareQuote className="w-7 h-7 text-slate-400 mx-auto mb-3" />
            <p className="text-base text-slate-700 dark:text-slate-300 font-medium">
              Client feedback will appear here as I complete more collaborations.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
              Only verified feedback from completed projects is published here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6"
              >
                <blockquote className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.clientName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {[t.clientRole, t.company].filter(Boolean).join(' · ')}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Final Conversion CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
              Ready to discuss your next web application?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Share your requirements, budget range, and timeline. I&apos;ll respond directly with next steps and a practical implementation plan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              Email Directly
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
