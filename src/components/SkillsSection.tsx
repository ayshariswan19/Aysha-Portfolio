import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  LineChart,
  PieChart,
  Table2,
  Terminal,
} from 'lucide-react';
import type { SkillItem } from '../types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
}

function getSkillIcon(name: string, category: string) {
  const n = name.toLowerCase();
  const cls = 'w-5 h-5 text-[var(--accent-terracotta)]';
  if (n.includes('python')) return <Terminal className={cls} aria-hidden="true" />;
  if (n.includes('sql')) return <Database className={cls} aria-hidden="true" />;
  if (n.includes('excel')) return <FileSpreadsheet className={cls} aria-hidden="true" />;
  if (n.includes('power')) return <BarChart3 className={cls} aria-hidden="true" />;
  if (n.includes('pandas')) return <Table2 className={cls} aria-hidden="true" />;
  if (n.includes('matplotlib')) return <LineChart className={cls} aria-hidden="true" />;
  if (n.includes('seaborn')) return <PieChart className={cls} aria-hidden="true" />;
  if (category.toLowerCase().includes('program')) return <Code2 className={cls} aria-hidden="true" />;
  return <BarChart3 className={cls} aria-hidden="true" />;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set<string>(['Programming', 'Data Analysis', 'Visualization']);
    for (const s of skills) {
      if (s.category) set.add(s.category);
    }
    return ['All', ...Array.from(set)];
  }, [skills]);

  const visibleSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter(
      (s) => s.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="bg-[var(--bg-page)] py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
              Technical Stack
            </span>
          </div>

          <h2 className="mt-4 font-heading font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-[-0.02em]">
            My Technical <span className="text-[var(--accent-terracotta)]">Expertise</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Tools and libraries across programming, data analysis, and visual reporting—all
            manageable from the owner dashboard.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter technical skills by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-terracotta)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Skill Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-5 shadow-xs hover:shadow-md hover:border-[var(--accent-peach)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center shrink-0">
                    {getSkillIcon(skill.name, skill.category)}
                  </div>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-4 font-heading font-bold text-lg text-[var(--text-primary)]">
                  {skill.name}
                </h3>

                {skill.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {skill.description}
                  </p>
                )}
              </div>

              {skill.proficiency > 0 && (
                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)] mb-1.5">
                    <span>Focus Indicator</span>
                    <span className="font-semibold text-[var(--text-primary)] tabular-nums">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-terracotta)]"
                      style={{
                        width: `${Math.max(0, Math.min(100, skill.proficiency))}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
