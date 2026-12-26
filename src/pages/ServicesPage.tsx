import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/ServiceIcon';

export function ServicesPage() {
  const { services } = usePortfolio();

  return (
    <>
      <SeoHead
        title="Services – Full Stack, Java Backend & React Development"
        description="Explore freelance web development services offered by Saurabh Tiwari: Full Stack Web Development, Java Spring Boot APIs, React.js UIs, Business Management Systems, and MySQL databases."
      />

      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            Services I Provide
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Software Development Services Tailored to Your Scope
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Whether you need a complete full-stack web application, a secure Spring Boot REST backend, or targeted fixes to an existing site, each engagement is scoped around clear deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                    <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white tracking-tight mb-3">
                  {service.title}
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {service.summary}
                </p>

                <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 mb-8">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                    Typical Deliverables
                  </p>
                  <ul className="space-y-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                to={`/contact?service=${encodeURIComponent(service.inquiryValue)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors w-full sm:w-fit whitespace-nowrap"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
