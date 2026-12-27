import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      {/* Subtle architectural grid lines and restrained radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 academic-grid-pattern opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,164,92,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="hero-enter text-xs sm:text-sm font-medium tracking-[0.16em] text-gold-300">
              {PORTFOLIO_CONTENT.identity.welcomeKicker}
            </p>

            <h1 className="hero-enter-delay-1 mt-5 font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.08] tracking-tight text-white">
              {PORTFOLIO_CONTENT.identity.fullName}
            </h1>

            <div className="hero-enter-delay-2 mt-5 flex items-center gap-4">
              <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
              <p className="text-lg sm:text-xl font-medium tracking-wide text-slate-200">
                {PORTFOLIO_CONTENT.identity.title}
              </p>
            </div>

            <p className="hero-enter-delay-2 mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              {PORTFOLIO_CONTENT.identity.heroSummary}
            </p>

            <div className="hero-enter-delay-3 mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#teaching"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-gold-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-[background-color,transform] duration-200 hover:bg-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 whitespace-nowrap shrink-0"
              >
                <span>Explore Teaching</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#about"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-sm whitespace-nowrap shrink-0"
              >
                <span>About Profile</span>
                <ArrowDownRight className="h-4 w-4 text-gold-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Typographic academic frame accent — strictly geometric SVG/CSS, no image or photo */}
          <div className="hidden lg:flex lg:col-span-4 lg:justify-end">
            <div className="hero-enter-delay-3 relative flex h-64 w-64 flex-col items-center justify-center rounded-sm border border-gold-400/30 bg-navy-800/40 p-8 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-white/10"
              />
              <span className="font-serif text-5xl font-semibold tracking-wider text-gold-300">
                AK
              </span>
              <span className="mt-4 h-px w-12 bg-gold-400/50" aria-hidden="true" />
              <span className="mt-4 text-xs font-medium tracking-[0.18em] text-slate-300">
                Professor
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle gold hairline dividing hero from light editorial canvas */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
    </section>
  );
}
