import { useState, type FormEvent } from 'react';
import { Building2, Check, Clock, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONTENT.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      setSubmitted(false);
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PORTFOLIO_CONTENT.contact.email}?subject=${encodeURIComponent(
    subject.trim() || 'Academic Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
  )}`;

  const handleReset = () => {
    setSenderName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-navy-50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-600">
              <Mail className="h-4 w-4 text-gold-500" aria-hidden="true" />
              <span>{PORTFOLIO_CONTENT.contact.sectionLabel}</span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-navy-900">
              {PORTFOLIO_CONTENT.contact.heading}
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              {PORTFOLIO_CONTENT.contact.description}
            </p>

            <dl className="mt-9 divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-slate-500">
                  <Mail className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_CONTENT.contact.email}`}
                    className="text-sm sm:text-base font-medium text-navy-900 underline decoration-gold-400/70 underline-offset-4 transition-colors hover:text-navy-700"
                  >
                    {PORTFOLIO_CONTENT.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 transition-colors hover:border-gold-400 hover:text-navy-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-navy-800" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-slate-500">
                  <Building2 className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  <span>Institution & Department</span>
                </dt>
                <dd className="mt-2 text-sm sm:text-base font-medium text-navy-900">
                  {PORTFOLIO_CONTENT.contact.institution}
                </dd>
                <dd className="mt-1 text-sm text-slate-600">
                  {PORTFOLIO_CONTENT.contact.department}
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  <span>Office Location</span>
                </dt>
                <dd className="mt-2 text-sm text-slate-700">
                  {PORTFOLIO_CONTENT.contact.officeLocation}
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  <span>Office Hours</span>
                </dt>
                <dd className="mt-2 text-sm text-slate-700">
                  {PORTFOLIO_CONTENT.contact.officeHours}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Inquiry Composer */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-sm border border-slate-200 bg-white p-7 sm:p-9">
              <h3 className="font-serif text-2xl font-semibold text-navy-900">
                Send a Message
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Compose an inquiry draft below. You can review your message and open it directly in your email client.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-sm border border-gold-400/50 bg-gold-100/50 p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    <Check className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    <span>Message Draft Ready</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Thank you, {senderName.trim()}. Your message draft is ready to send to{' '}
                    <span className="font-medium text-navy-900">
                      {PORTFOLIO_CONTENT.contact.email}
                    </span>
                    . Update the placeholder email in the site data before publishing live.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-sm border border-slate-300 px-5 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:border-navy-900 whitespace-nowrap shrink-0"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-[0.06em] text-navy-900"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-[0.06em] text-navy-900"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold tracking-[0.06em] text-navy-900"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Academic inquiry, coursework, or collaboration"
                      className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.06em] text-navy-900"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-2 w-full resize-y rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-navy-900 placeholder:text-slate-400 transition-colors focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4 text-gold-300" aria-hidden="true" />
                      <span>Prepare Message</span>
                    </button>
                    <span className="text-xs text-slate-500">
                      No backend required — ready for static Vercel hosting.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
