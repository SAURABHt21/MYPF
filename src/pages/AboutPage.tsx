import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, GraduationCap, Mail } from 'lucide-react';
import { ABOUT_PORTRAIT, WHY_WORK_WITH_ME } from '../data/defaults';
import { usePortfolio } from '../context/PortfolioContext';
import { logAnalyticsEvent } from '../lib/portfolioService';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { settings } = usePortfolio();
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleResumeClick = () => {
    logAnalyticsEvent('resume_download', '/about').catch(() => {});
    if (!settings.resumeUrl) {
      setResumeNotice(true);
    }
  };

  return (
    <>
      <SeoHead
        title="About Saurabh Tiwari – Java Full Stack Developer"
        description="Learn about Saurabh Tiwari's background in Computer Science, Java Full Stack Development, React.js, Spring Boot, and MySQL."
      />

      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Profile Photo Column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white aspect-square">
              <SafeImage
                src={ABOUT_PORTRAIT}
                alt="Saurabh Tiwari"
                fallbackLabel="Saurabh Tiwari"
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
                About Me
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
                Saurabh Tiwari
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Freelance Java Full Stack Developer · Software Developer
              </p>
            </div>

            <div className="space-y-4 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                Hello! I&apos;m Saurabh Tiwari, a Computer Science and Engineering student and freelance-oriented Full Stack Developer passionate about creating useful, scalable, and visually appealing software solutions.
              </p>
              <p>
                My development journey focuses on Java Full Stack Development, where I combine frontend technologies like React.js with backend technologies such as Java, Spring Boot, and MySQL.
              </p>
              <p>
                I enjoy transforming complex requirements into simple, efficient, and user-friendly applications. From responsive websites to database-driven business management systems, I focus on writing maintainable code and delivering practical solutions.
              </p>
              <p>
                I believe in continuous learning, effective communication, and building long-term professional relationships through quality work.
              </p>
            </div>

            {/* Verified Education Block */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 mt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Education
                  </h2>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-1">
                    B.Tech in Computer Science and Engineering
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5 tabular-nums">
                    Currently in 4th year · CGPA: 7.2
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors"
              >
                Work With Me
                <ArrowRight className="w-4 h-4" />
              </Link>
              {settings.resumeUrl ? (
                <a
                  href={settings.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleResumeClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleResumeClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>
              )}
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
            {resumeNotice && (
              <p className="text-xs text-amber-700 dark:text-amber-400">
                The downloadable resume PDF link hasn&apos;t been configured yet. You can upload/configure it anytime from the Admin Portal under Settings, or email directly for a copy.
              </p>
            )}
          </div>
        </div>

        {/* Development Journey & Approach */}
        <div className="mt-20 pt-16 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
              Development Journey
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Started with core HTML, CSS, and JavaScript utility projects before expanding into object-oriented Java, Spring Boot REST APIs, relational MySQL design, and React.js application architecture.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
              Technical Interests
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Role-based business management systems, clean API design, JWT authentication workflows, normalized database modeling, and responsive user interfaces that perform cleanly across devices.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
              Problem-Solving Approach
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Break every business requirement down into clear data models, endpoints, and interface flows—prioritizing correctness, readability, and security before adding complexity.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
              Development Workflow
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Version control with Git and GitHub, API verification in Postman, schema planning in MySQL Workbench, and iterative milestone reviews so stakeholders always see progress.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
              Commitment to Quality
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Testing every form, validation rule, API contract, and responsive layout across screen sizes—eliminating avoidable bugs and ensuring maintainable handover code.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
              Client Collaboration
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Open to working directly with startups, small businesses, and individual founders on clear deliverables, realistic timelines, and responsive communication.
            </p>
          </div>
        </div>

        {/* Full Why Work With Me Grid */}
        <div className="mt-20 pt-16 border-t border-slate-200 dark:border-slate-800/80">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-10">
            Why Work With Me
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {WHY_WORK_WITH_ME.map((item) => (
              <div key={item.title} className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
