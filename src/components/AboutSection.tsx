import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  ChartNoAxesCombined,
  Code2,
  Database,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  Lightbulb,
  PieChart,
  Search,
} from 'lucide-react';
import type { CompetencyItem, ProfileInfo } from '../types/portfolio';

interface AboutSectionProps {
  profile: ProfileInfo;
  competencies: CompetencyItem[];
}

function ExpertiseIcon({ name }: { name: string }) {
  const cls = 'w-5 h-5 text-[var(--accent-terracotta)]';
  switch (name) {
    case 'Code2':
    case 'code-2':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'Database':
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'BarChart3':
    case 'bar-chart-3':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'LayoutDashboard':
    case 'layout-dashboard':
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case 'FileSpreadsheet':
    case 'file-spreadsheet':
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case 'chart-no-axes-combined':
    case 'ChartNoAxesCombined':
      return <ChartNoAxesCombined className={cls} aria-hidden="true" />;
    case 'lightbulb':
    case 'Lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
    case 'chart-pie':
    case 'PieChart':
      return <PieChart className={cls} aria-hidden="true" />;
    default:
      return <Search className={cls} aria-hidden="true" />;
  }
}

export function AboutSection({ profile, competencies }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[var(--bg-page)] py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT COLUMN: Title, Intro, Education Card, Rounded CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                About &amp; Expertise
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] leading-[1.12] tracking-[-0.02em]">
              Transforming Data Into{' '}
              <span className="text-[var(--accent-terracotta)]">Meaningful Decisions</span>
            </h2>

            <p className="text-[15px] sm:text-base leading-[1.7] text-[var(--text-secondary)]">
              {profile.aboutMe}
            </p>

            {/* Academic Qualification Card */}
            <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-5 shadow-xs space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[var(--bg-secondary)] text-[var(--accent-terracotta)] inline-flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-terracotta)]">
                  Academic Foundation
                </span>
              </div>
              <p className="font-heading font-bold text-sm sm:text-[15px] text-[var(--text-primary)] pt-1">
                {profile.degree}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {profile.faculty} · {profile.university}
              </p>
            </div>

            <div className="pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 6 Expertise Cards (3x2 grid) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {competencies.map((comp, idx) => (
              <motion.a
                key={comp.id}
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                }}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-5 shadow-xs hover:shadow-md hover:border-[var(--accent-peach)] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center mb-4 group-hover:bg-[var(--accent-tint)] transition-colors">
                    <ExpertiseIcon name={comp.iconName} />
                  </div>
                  <h3 className="font-heading font-bold text-[15px] text-[var(--text-primary)] leading-snug">
                    {comp.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {comp.description}
                  </p>
                </div>

                <div className="mt-4 flex justify-end">
                  <ArrowRight
                    className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-terracotta)] group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
