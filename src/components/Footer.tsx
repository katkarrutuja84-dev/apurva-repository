import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold-400/30 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        {/* Mandatory Developer Credit — prominent and elegant */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 pb-8 text-center md:flex-row md:text-left">
          <div>
            <p className="font-serif text-lg font-semibold text-white">
              {PORTFOLIO_CONTENT.identity.fullName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {PORTFOLIO_CONTENT.identity.title}
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-200">
            <span className="font-normal text-slate-300">
              {PORTFOLIO_CONTENT.footer.creditPrefix}{' '}
            </span>
            <a
              href={PORTFOLIO_CONTENT.footer.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-semibold text-gold-300 underline decoration-gold-400/50 underline-offset-4 transition-colors duration-200 hover:text-gold-100 hover:decoration-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-sm"
            >
              <span>{PORTFOLIO_CONTENT.footer.creditLinkText}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
        </div>

        {/* Quiet navigation & copyright row */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {PORTFOLIO_CONTENT.identity.fullName}. All rights reserved.
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex items-center gap-6"
          >
            {PORTFOLIO_CONTENT.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
