import { SeoHead } from '../components/SeoHead';
import { usePortfolio } from '../context/PortfolioContext';

export function PrivacyPolicyPage() {
  const { settings } = usePortfolio();

  return (
    <>
      <SeoHead
        title="Privacy Policy – Saurabh Tiwari"
        description="Privacy policy explaining how project inquiry information and basic anonymized analytics are handled on Saurabh Tiwari's freelance portfolio."
      />

      <article className="max-w-3xl mx-auto px-6 py-16 sm:py-20 space-y-8">
        <header>
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
            Legal
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <section className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Information Collected
          </h2>
          <p>
            When you submit a project inquiry through the contact form, this website collects the details you voluntarily provide—including your name, email address, optional phone number, optional company name, project scope, budget range, and timeline.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            How Information Is Used
          </h2>
          <p>
            Inquiry details are used solely to respond to your freelance project request, prepare project proposals, and communicate regarding agreed engagements. Contact details are never sold, rented, or shared with third-party marketers.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Basic Analytics & Storage Security
          </h2>
          <p>
            This site records basic, anonymized page-view and button-interaction counts (without storing personal identifiers or IP addresses) to help improve site usability. Submitted inquiries are protected by strict access rules so only the site owner can read or manage them.
          </p>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            Contact & Data Requests
          </h2>
          <p>
            To request deletion or correction of an inquiry you submitted, please email{' '}
            <a
              href={`mailto:${settings.email}`}
              className="text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              {settings.email}
            </a>
            .
          </p>
        </section>
      </article>
    </>
  );
}
