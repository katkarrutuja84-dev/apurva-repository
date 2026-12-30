import { useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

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

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="hero-enter text-xs sm:text-sm font-medium tracking-[0.16em] text-gold-300">
              {PORTFOLIO_CONTENT.identity.welcomeKicker}
            </p>

            <h1 className="hero-enter-delay-1 mt-5 font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-white">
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

          {/* Academic profile portrait with subtle gold framing and graceful fallback */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="hero-enter-delay-2 relative w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[350px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-sm border border-gold-400/35"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-gold-400/50 bg-navy-800 shadow-[0_20px_50px_-20px_rgba(4,10,22,0.75)]">
                {imageFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-5xl font-semibold tracking-wider text-gold-300">
                      AK
                    </span>
                    <span
                      className="mt-4 h-px w-12 bg-gold-400/50"
                      aria-hidden="true"
                    />
                    <span className="mt-4 text-xs font-medium tracking-[0.18em] text-slate-300">
                      {PORTFOLIO_CONTENT.identity.title}
                    </span>
                  </div>
                ) : (
                  <>
                    <img
                      src={PORTFOLIO_CONTENT.identity.profilePhoto}
                      alt={`Portrait of ${PORTFOLIO_CONTENT.identity.fullName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/55 via-navy-950/15 to-transparent"
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Centered top-to-bottom scroll indicator arrow */}
        <div className="mt-14 flex justify-center lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.14em] text-slate-300 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-sm px-2 py-1"
          >
            <span>Scroll</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/45 bg-navy-800/50 transition-colors group-hover:border-gold-300 group-hover:bg-navy-800">
              <ArrowDown
                className="h-4 w-4 text-gold-300 scroll-arrow-motion"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>

      {/* Subtle gold hairline dividing hero from light editorial canvas */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
    </section>
  );
}
