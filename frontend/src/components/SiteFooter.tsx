import { Link } from "react-router-dom";

const footerLink =
  "text-sm text-slate-600 transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-sm";

type SiteFooterProps = {
  /**
   * When false (e.g. on the public landing page), omit links to authenticated routes
   * so users are not bounced through login by accident.
   */
  showAppLinks?: boolean;
};

/**
 * Shared site footer: brand column, optional in-app navigation, and a slim legal strip.
 */
export function SiteFooter({ showAppLinks = true }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200/60 bg-white/50 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-bold text-white shadow-soft ring-1 ring-white/25">
                TH
              </div>
              <span className="font-display text-lg font-semibold tracking-tight text-ink-900">TrabaHub</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              A calm place to scan job listings and PESO-style announcements. Hiring still happens directly with
              employers. This site is the information layer.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Explore</h2>
            {showAppLinks ? (
              <ul className="mt-4 flex flex-col gap-2.5">
                <li>
                  <Link to="/home" className={footerLink}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/jobs" className={footerLink}>
                    Job listings
                  </Link>
                </li>
                <li>
                  <Link to="/announcements" className={footerLink}>
                    Announcements
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className={footerLink}>
                    Your profile
                  </Link>
                </li>
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Create an account or sign in to browse listings, filter by industry, and read the announcement board.
              </p>
            )}
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Good to know</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden />
                <span>Applications are not submitted inside TrabaHub. Use each employer&apos;s instructions.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden />
                <span>Profile data stays for your account; it is not auto-sent to employers.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/60 pt-8 text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {year} TrabaHub. Information bridge for job seekers and PESO programs.</p>
          <p className="text-center sm:text-right">Made for clarity, not noise.</p>
        </div>
      </div>
    </footer>
  );
}
