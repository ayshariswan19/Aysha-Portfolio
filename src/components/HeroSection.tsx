import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import type { ProfileInfo, ResumeInfo } from '../types/portfolio';
import defaultPortrait from '../assets/images/aysha_professional_portrait_1797427582882.jpg';

const SEEDED_PORTRAIT_PATH = '/src/assets/images/aysha_professional_portrait_1797427582882.jpg';

interface HeroSectionProps {
  profile: ProfileInfo;
  resume: ResumeInfo | null;
  stats: {
    projectsCount: number;
    skillsCount: number;
    visualizationCount: number;
    certificationsCount: number;
  };
  onOpenResumeModal: () => void;
}

export function HeroSection({
  profile,
  resume,
  stats,
  onOpenResumeModal,
}: HeroSectionProps) {
  const [photoError, setPhotoError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const nameWords = profile.fullName.trim().split(/\s+/).filter(Boolean);
  const resolvedPhotoUrl =
    !profile.profilePhotoUrl || profile.profilePhotoUrl === SEEDED_PORTRAIT_PATH
      ? defaultPortrait
      : profile.profilePhotoUrl;

  const initials = profile.fullName
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const statItems = [
    {
      icon: Users,
      value: String(stats.projectsCount).padStart(2, '0'),
      label: 'Data Analytics Projects',
    },
    {
      icon: Trophy,
      value: String(stats.skillsCount).padStart(2, '0'),
      label: 'Technical Skills',
    },
    {
      icon: Rocket,
      value: String(stats.visualizationCount).padStart(2, '0'),
      label: 'Data Visualization',
    },
    {
      icon: Star,
      value: String(stats.certificationsCount).padStart(2, '0'),
      label: 'Certifications',
    },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-[var(--bg-page)] pt-10 sm:pt-14 pb-10 sm:pb-16">
      {/* Subtle Organic Peach Background Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 w-72 h-72 rounded-full bg-[var(--bg-secondary)] opacity-80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -top-10 w-80 h-80 rounded-full bg-[var(--bg-secondary)] opacity-70 blur-2xl"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Small Peach Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                {profile.heroBadge || 'DATA ANALYST | CREATIVE PROBLEM SOLVER'}
              </span>
            </div>

            {/* Large Bold Heading */}
            <div className="space-y-2.5">
              <h1 className="font-heading font-extrabold text-[var(--text-primary)] tracking-[-0.025em] leading-[1.12] text-4xl sm:text-5xl lg:text-[3.5rem]">
                <span className="inline-block overflow-hidden align-bottom mr-[0.26em]">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    Hi,
                  </motion.span>
                </span>
                <span className="inline-block overflow-hidden align-bottom mr-[0.26em]">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    I&apos;m
                  </motion.span>
                </span>
                {nameWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`inline-block overflow-hidden align-bottom ${
                      idx < nameWords.length - 1 ? 'mr-[0.26em]' : ''
                    }`}
                  >
                    <motion.span
                      initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.22 + idx * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block pb-0.5 bg-[image:var(--name-shimmer-gradient)] bg-clip-text text-transparent animate-name-shimmer transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <p className="inline-block pr-1.5 font-heading font-medium italic text-xl sm:text-2xl lg:text-[1.65rem] tracking-[-0.01em] bg-[image:var(--tagline-gradient)] bg-clip-text text-transparent">
                Turning Data Into Insights
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-[17px] leading-[1.65] text-[var(--text-secondary)] max-w-[50ch]">
              {profile.shortBio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors shadow-sm whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-medium hover:border-[var(--accent-terracotta)] transition-colors whitespace-nowrap"
              >
                <span className="w-7 h-7 rounded-full bg-[var(--bg-secondary)] text-[var(--accent-terracotta)] inline-flex items-center justify-center">
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>{resume ? 'View Resume' : 'Resume / CV'}</span>
              </button>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] hover:border-[var(--btn-primary-bg)] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] hover:border-[var(--btn-primary-bg)] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Aysha Riswan"
                className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] hover:border-[var(--btn-primary-bg)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-[var(--text-secondary)] pl-1">{profile.location}</span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Organic Rounded Backdrop, Profile Photo, Abstract Lines, Floating Stat Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] sm:w-[390px] lg:w-[440px] flex items-center justify-center py-4">
              {/* Abstract Accent Rays (top left) */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 60 60"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block absolute -left-8 top-6 w-12 h-12 text-[var(--text-primary)] animate-float-gentle"
                fill="none"
              >
                <path
                  d="M44 46 L26 22 M36 50 L12 36 M52 38 L42 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* 4-Point Decorative Star */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="animate-star-twinkle absolute right-6 top-6 w-6 h-6 text-[var(--text-primary)] z-20"
                fill="currentColor"
              >
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>

              {/* Organic Rounded Backdrop Shape */}
              <div
                aria-hidden="true"
                className="animate-profile-blob absolute inset-x-4 bottom-2 top-12 rounded-[44%_56%_48%_52%/50%_46%_54%_50%] bg-[var(--accent-peach)]/40"
              />

              {/* Subtle Orbital Line */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 220"
                className="pointer-events-none absolute -inset-x-6 bottom-12 w-[112%] text-[var(--text-primary)]/75 z-20"
                fill="none"
              >
                <ellipse
                  cx="210"
                  cy="110"
                  rx="195"
                  ry="52"
                  transform="rotate(-10 210 110)"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeDasharray="340 240"
                  className="animate-orbit-dash"
                />
              </svg>

              {/* Rounded Profile Photo */}
              <div className="animate-profile-float group relative z-10 w-[250px] sm:w-[320px] lg:w-[350px] aspect-[4/5] rounded-[36px] overflow-hidden border-4 border-[var(--bg-card)] shadow-xl bg-[var(--bg-secondary)] transition-shadow duration-500 hover:shadow-2xl">
                {resolvedPhotoUrl && !photoError ? (
                  <img
                    src={resolvedPhotoUrl}
                    alt={`${profile.fullName} – ${profile.professionalTitle}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--accent-peach)]/35">
                    <div className="w-20 h-20 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] flex items-center justify-center font-heading font-bold text-2xl">
                      {initials || 'AR'}
                    </div>
                    <p className="mt-4 font-heading font-bold text-lg text-[var(--text-primary)]">
                      {profile.fullName}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">
                      Upload profile photo via Admin Dashboard
                    </p>
                  </div>
                )}
              </div>

              {/* Floating Statistics Card */}
              <div className="animate-float-gentle absolute right-0 sm:-right-4 top-20 sm:top-24 z-30 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3.5 shadow-lg max-w-[190px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading font-extrabold text-2xl text-[var(--text-primary)] tabular-nums">
                    {profile.heroMetricValue || '04'}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[var(--accent-tint)] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)] leading-snug">
                  {profile.heroMetricLabel || 'Analytics Case Studies'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FULL-WIDTH ROUNDED STATISTICS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-8 sm:mt-10 bg-[var(--bg-band)] text-[var(--text-band-primary)] border border-[var(--border-band)] rounded-3xl lg:rounded-full px-6 sm:px-10 py-6 shadow-xl"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[var(--border-band)]">
            {statItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-start lg:justify-center gap-4 lg:px-6"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[var(--bg-band-surface)] text-[var(--accent-peach)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading font-extrabold text-2xl sm:text-[26px] text-[var(--text-band-primary)] leading-none tabular-nums">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-band-secondary)] truncate">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
