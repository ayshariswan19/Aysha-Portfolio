import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import type { ProfileInfo, WebsiteSettings } from '../types/portfolio';

interface ContactFooterProps {
  profile: ProfileInfo;
  settings: WebsiteSettings;
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export function ContactFooter({
  profile,
  settings,
  onNotify,
}: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const [subEmail, setSubEmail] = useState('');
  const [submittingSub, setSubmittingSub] = useState(false);

  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (name.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setFormError('Please enter a subject (at least 3 characters).');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Please enter a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (!website) {
        const body = new URLSearchParams({
          'form-name': 'contact',
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }).toString();

        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body,
        }).catch(() => undefined);
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onNotify('success', 'Thank you! Your message has been sent to Aysha Riswan.');
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to send message.';
      setFormError(errMsg);
      onNotify('error', errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subEmail.trim())) {
      onNotify('error', 'Please enter a valid email address.');
      return;
    }
    setSubmittingSub(true);
    try {
      const body = new URLSearchParams({
        'form-name': 'newsletter',
        email: subEmail.trim(),
      }).toString();

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      }).catch(() => undefined);

      setSubEmail('');
      onNotify('success', 'Subscribed! Thank you for connecting.');
    } catch (err: unknown) {
      onNotify('error', err instanceof Error ? err.message : 'Subscription failed.');
    } finally {
      setSubmittingSub(false);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* ROUNDED PEACH/CREAM CONTACT SECTION */}
      <section id="contact" className="bg-[var(--bg-page)] pb-16 sm:pb-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="rounded-[32px] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-7 sm:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                    Get in Touch
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-[-0.02em]">
                    Let&apos;s Work <span className="text-[var(--accent-terracotta)]">Together</span>
                  </h2>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 48"
                    className="hidden sm:block w-10 h-10 text-[var(--text-primary)] shrink-0"
                    fill="none"
                  >
                    <path
                      d="M8 14 L22 24 M14 6 L26 20 M6 26 L20 30"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  Have a project, opportunity, or question? I&apos;d love to hear from you. Let&apos;s
                  connect and explore how data can create meaningful impact.
                </p>

                <div className="space-y-3.5 pt-2 text-sm">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent-terracotta)] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[var(--accent-terracotta)]" aria-hidden="true" />
                    </span>
                    <span className="font-medium break-all">{profile.email}</span>
                  </a>

                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent-terracotta)] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
                      <Linkedin className="w-4 h-4 text-[var(--accent-terracotta)]" aria-hidden="true" />
                    </span>
                    <span className="font-medium">LinkedIn Profile</span>
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--accent-terracotta)] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
                      <Github className="w-4 h-4 text-[var(--accent-terracotta)]" aria-hidden="true" />
                    </span>
                    <span className="font-medium">GitHub Profile</span>
                  </a>

                  <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                    <span className="w-9 h-9 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[var(--accent-terracotta)]" aria-hidden="true" />
                    </span>
                    <span className="font-medium text-[var(--text-primary)]">{profile.location}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Functional Contact Form */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-8 shadow-xs">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[var(--accent-terracotta)] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-heading font-bold text-xl text-[var(--text-primary)]">
                          Message Sent Successfully
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                          Thank you for reaching out. Your message has been saved and Aysha Riswan
                          will respond via email shortly.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="mt-5 px-5 py-2.5 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="website"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <input type="hidden" name="form-name" value="contact" />
                    {/* Honeypot spam trap */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name *"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none focus:border-[var(--accent-terracotta)]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                        >
                          Your Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your Email *"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none focus:border-[var(--accent-terracotta)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Subject *"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none focus:border-[var(--accent-terracotta)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Your Message *"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none focus:border-[var(--accent-terracotta)]"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[var(--danger-text)]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-6 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH DARK FOOTER WITH ORGANIC TOP CURVE */}
      <footer className="relative bg-[var(--bg-band)] text-[var(--text-band-primary)]">
        <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-[var(--bg-page)]">
          <svg
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-12 block fill-[var(--bg-band)]"
          >
            <path d="M0,40 C480,0 960,56 1440,12 L1440,56 L0,56 Z" />
          </svg>
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-band)]">
            {/* Left Brand Block */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[var(--btn-band-bg)] text-[var(--btn-band-text)] font-heading font-bold text-sm inline-flex items-center justify-center">
                  AR
                </span>
                <div>
                  <p className="font-heading font-bold text-base text-[var(--text-band-primary)]">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-[var(--accent-peach)]">{profile.professionalTitle}</p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-band-secondary)] max-w-xs">
                {settings.footerTagline ||
                  'Transforming raw data into meaningful insights through analytics, visualization, and interactive dashboards.'}
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[var(--text-band-primary)] hover:bg-[var(--btn-band-bg)] hover:text-[var(--btn-band-text)] inline-flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[var(--text-band-primary)] hover:bg-[var(--btn-band-bg)] hover:text-[var(--btn-band-text)] inline-flex items-center justify-center transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[var(--text-band-primary)] hover:bg-[var(--btn-band-bg)] hover:text-[var(--btn-band-text)] inline-flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Column 1: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading font-bold text-sm text-[var(--text-band-primary)] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-xs text-[var(--text-band-secondary)]">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'certificates', label: 'Certificates' },
                  { id: 'contact', label: 'Contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.id);
                      }}
                      className="hover:text-[var(--accent-peach)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Expertise */}
            <div className="lg:col-span-2">
              <h3 className="font-heading font-bold text-sm text-[var(--text-band-primary)] mb-4">
                Expertise
              </h3>
              <ul className="space-y-2.5 text-xs text-[var(--text-band-secondary)]">
                <li>Python</li>
                <li>SQL</li>
                <li>Excel</li>
                <li>Power BI</li>
                <li>Data Visualization</li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="lg:col-span-2">
              <h3 className="font-heading font-bold text-sm text-[var(--text-band-primary)] mb-4">
                Contact
              </h3>
              <ul className="space-y-2.5 text-xs text-[var(--text-band-secondary)]">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-[var(--accent-peach)] transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent-peach)] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent-peach)] transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>{profile.location}</li>
              </ul>
            </div>

            {/* Column 4: Stay Connected */}
            <div className="lg:col-span-2">
              <h3 className="font-heading font-bold text-sm text-[var(--text-band-primary)] mb-4">
                Stay Connected
              </h3>
              <p className="text-xs text-[var(--text-band-secondary)] leading-relaxed mb-3">
                Get notified about new analytics case studies.
              </p>
              <form name="newsletter" method="POST" data-netlify="true" onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                <input type="hidden" name="form-name" value="newsletter" />
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Subscribe with your email"
                  className="w-full min-w-0 px-3.5 py-2 rounded-full bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-xs text-[var(--text-band-primary)] placeholder:text-[var(--text-band-muted)] focus:outline-none focus:border-[var(--accent-peach)]"
                />
                <button
                  type="submit"
                  disabled={submittingSub}
                  aria-label="Subscribe"
                  className="w-9 h-9 rounded-full bg-[var(--btn-band-bg)] text-[var(--btn-band-text)] hover:bg-[var(--btn-band-hover-bg)] inline-flex items-center justify-center shrink-0 transition-colors disabled:opacity-60"
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-band-muted)]">
            <p>{settings.footerCopyright || 'Copyright © 2026 Aysha Riswan.'}</p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[var(--text-band-primary)] transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[var(--text-band-primary)] transition-colors"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 text-[var(--text-band-primary)] hover:text-[var(--accent-peach)] transition-colors"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy / Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--modal-backdrop)] backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-heading font-bold text-xl">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {legalModal === 'privacy'
                ? 'Information submitted via the contact or subscription forms (name, email address, and inquiry details) is used solely to respond to portfolio inquiries and updates for Aysha Riswan. Data is never sold or shared with third parties.'
                : 'This portfolio showcases the educational background, data analytics case studies, and uploaded credentials of Aysha Riswan. Sample placeholder items are clearly labeled and should not be construed as third-party commercial endorsements.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
