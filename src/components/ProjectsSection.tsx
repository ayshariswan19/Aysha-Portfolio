import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  CircuitBoard,
  Cpu,
  Database,
  ExternalLink,
  Eye,
  Fan,
  Github,
  Search,
  ShieldCheck,
  Smartphone,
  Thermometer,
  X,
  Zap,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

function getTechIcon(tech: string, className = 'w-3.5 h-3.5') {
  const key = tech.toLowerCase();
  if (key.includes('iot') || key.includes('arduino')) {
    return <Cpu className={className} aria-hidden="true" />;
  }
  if (key.includes('database') || key.includes('sql')) {
    return <Database className={className} aria-hidden="true" />;
  }
  if (key.includes('mobile') || key.includes('app')) {
    return <Smartphone className={className} aria-hidden="true" />;
  }
  if (key.includes('electronic') || key.includes('circuit')) {
    return <CircuitBoard className={className} aria-hidden="true" />;
  }
  if (key.includes('hardware')) {
    return <ShieldCheck className={className} aria-hidden="true" />;
  }
  if (key.includes('delay') || key.includes('power') || key.includes('protect')) {
    return <Zap className={className} aria-hidden="true" />;
  }
  if (key.includes('temp') || key.includes('sens')) {
    return <Thermometer className={className} aria-hidden="true" />;
  }
  if (key.includes('fan') || key.includes('auto')) {
    return <Fan className={className} aria-hidden="true" />;
  }
  return <BarChart3 className={className} aria-hidden="true" />;
}

function getProjectPrimaryIcon(project: ProjectItem) {
  const titleLower = project.title.toLowerCase();
  if (titleLower.includes('food') || titleLower.includes('delivery')) {
    return <Smartphone className="w-7 h-7 text-[var(--accent-peach)]" aria-hidden="true" />;
  }
  if (titleLower.includes('plug') || titleLower.includes('delay') || titleLower.includes('extension')) {
    return <ShieldCheck className="w-7 h-7 text-[var(--accent-peach)]" aria-hidden="true" />;
  }
  if (titleLower.includes('arduino') || titleLower.includes('fan') || titleLower.includes('temperature')) {
    return <Thermometer className="w-7 h-7 text-[var(--accent-peach)]" aria-hidden="true" />;
  }
  return <Cpu className="w-7 h-7 text-[var(--accent-peach)]" aria-hidden="true" />;
}

function splitBullets(text: string): string[] {
  return text
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [viewAllMode, setViewAllMode] = useState(true);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeImageUrl, setActiveImageUrl] = useState<string>('');
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const allTechnologies = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      for (const tech of p.technologies) {
        if (tech) set.add(tech);
      }
    }
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTech =
        selectedTech === 'All' ||
        project.technologies.some((t) => t.toLowerCase() === selectedTech.toLowerCase());
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.year && project.year.toLowerCase().includes(q)) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesTech && matchesSearch;
    });
  }, [projects, searchQuery, selectedTech]);

  useEffect(() => {
    setCarouselIndex(0);
  }, [selectedTech, searchQuery]);

  const displayedProjects = useMemo(() => {
    if (viewAllMode || filteredProjects.length <= 3) {
      return filteredProjects;
    }
    const items: ProjectItem[] = [];
    for (let i = 0; i < 3; i++) {
      items.push(filteredProjects[(carouselIndex + i) % filteredProjects.length]);
    }
    return items;
  }, [filteredProjects, viewAllMode, carouselIndex]);

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setViewAllMode(false);
    setCarouselIndex(
      (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setViewAllMode(false);
    setCarouselIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const openModal = (project: ProjectItem) => {
    setActiveProject(project);
    setActiveImageUrl(
      project.thumbnailUrl || project.galleryImages[0]?.imageUrl || ''
    );
  };

  return (
    <section id="projects" className="relative bg-[var(--bg-band)] text-[var(--text-band-primary)] overflow-hidden">
      {/* Top Organic Curved Wave Transition from page background into dark band */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-[var(--bg-page)]">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-16 block fill-[var(--bg-band)]"
        >
          <path d="M0,48 C360,0 1080,84 1440,20 L1440,72 L0,72 Z" />
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Header Row with Left/Right Carousel Arrows */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-band-surface)] border border-[var(--border-band)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-peach)]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--accent-peach)]">
                Academic Showcase · CV Projects
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[var(--text-band-primary)] tracking-[-0.02em]">
              Featured <span className="text-[var(--accent-peach)]">Projects</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[var(--text-band-secondary)] leading-relaxed">
              Academic projects from my CV highlighting practical hardware engineering, database
              workflows, and problem-solving concepts.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous projects"
              className="w-11 h-11 rounded-full border border-[var(--border-band)] text-[var(--text-band-primary)] hover:bg-[var(--bg-band-surface)] hover:border-[var(--accent-peach)] inline-flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next projects"
              className="w-11 h-11 rounded-full bg-[var(--btn-band-bg)] text-[var(--btn-band-text)] hover:bg-[var(--btn-band-hover-bg)] inline-flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewAllMode((prev) => !prev)}
              className="px-4 py-2.5 rounded-full border border-[var(--border-band)] text-xs font-medium text-[var(--text-band-primary)] hover:border-[var(--accent-peach)] hover:text-[var(--accent-peach)] transition-colors whitespace-nowrap"
            >
              {viewAllMode ? 'Carousel View' : 'View All Projects'}
            </button>
          </div>
        </div>

        {/* Technology Filter & Search Row */}
        <div className="pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-band)] mb-8">
          <div
            role="group"
            aria-label="Filter projects by technology"
            className="flex flex-wrap items-center gap-2"
          >
            {allTechnologies.map((tech) => {
              const active = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[var(--btn-band-bg)] text-[var(--btn-band-text)]'
                      : 'bg-[var(--bg-band-surface)] text-[var(--text-band-secondary)] border border-[var(--border-band)] hover:border-[var(--accent-peach)] hover:text-[var(--text-band-primary)]'
                  }`}
                >
                  {tech !== 'All' && getTechIcon(tech, 'w-3 h-3')}
                  <span>{tech}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-[var(--text-band-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2 rounded-full text-sm bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[var(--text-band-primary)] placeholder:text-[var(--text-band-muted)] focus:outline-none focus:border-[var(--accent-peach)]"
            />
          </div>
        </div>

        {/* Responsive 3-Card Project Grid */}
        {displayedProjects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-band)] bg-[var(--bg-band-card)] p-10 text-center">
            <p className="font-heading font-bold text-lg text-[var(--text-band-primary)]">
              No matching projects found
            </p>
            <p className="text-sm text-[var(--text-band-secondary)] mt-1">
              Try clearing your filter or search query.
            </p>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              viewAllMode && displayedProjects.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6`}
          >
            {displayedProjects.map((project) => {
              const isBroken = brokenImages[project.id];
              const hasThumb = Boolean(project.thumbnailUrl) && !isBroken;
              const points = splitBullets(project.description);

              return (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-[var(--bg-band-card)] border border-[var(--border-band)] p-5 flex flex-col hover:border-[var(--accent-peach)]/70 transition-all shadow-xs"
                >
                  {/* Project Visual Header (Shows real thumbnail if present, or clean icon showcase without invented screenshots) */}
                  {hasThumb ? (
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      aria-label={`View ${project.title}`}
                      className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[var(--bg-band-thumb)] border border-[var(--border-band)]"
                    >
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ) : (
                    <div className="rounded-xl bg-[var(--bg-band-thumb)] border border-[var(--border-band)] p-4 flex items-center justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[var(--bg-band-surface)] border border-[var(--border-band)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        {getProjectPrimaryIcon(project)}
                      </div>
                      <div className="flex items-center gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            title={tech}
                            className="w-9 h-9 rounded-lg bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[var(--accent-peach)] inline-flex items-center justify-center"
                          >
                            {getTechIcon(tech, 'w-4 h-4')}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Metadata Row: Project Number + Year */}
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-peach)] tabular-nums">
                      Project {project.projectNumber}
                    </span>
                    {project.year && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[11px] font-semibold text-[var(--text-band-primary)] tabular-nums">
                        <Calendar className="w-3 h-3 text-[var(--accent-peach)]" aria-hidden="true" />
                        <span>{project.year}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-2 font-heading font-bold text-lg text-[var(--text-band-primary)] leading-snug">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="mt-0.5 text-xs text-[var(--text-band-muted)]">
                      {project.subtitle}
                    </p>
                  )}

                  {/* Description Points */}
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-band-secondary)] flex-1">
                    {points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-peach)] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Stack with Icons */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-band-surface)] border border-[var(--border-band)] text-[11px] font-medium text-[var(--accent-peach)]"
                      >
                        {getTechIcon(tech, 'w-3 h-3')}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-4 pt-3.5 border-t border-[var(--border-band)] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--btn-band-bg)] text-[var(--btn-band-text)] text-xs font-medium hover:bg-[var(--btn-band-hover-bg)] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Project</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[var(--border-band)] text-xs text-[var(--text-band-primary)] hover:border-[var(--accent-peach)] hover:text-[var(--accent-peach)] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : null}
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[var(--border-band)] text-xs text-[var(--text-band-primary)] hover:border-[var(--accent-peach)] hover:text-[var(--accent-peach)] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Demo</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Organic Curved Wave Transition back into page background */}
      <div aria-hidden="true" className="w-full overflow-hidden leading-none bg-[var(--bg-page)]">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-16 block fill-[var(--bg-band)]"
        >
          <path d="M0,0 L1440,0 L1440,28 C1080,82 360,-10 0,48 Z" />
        </svg>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--modal-backdrop)] backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-terracotta)]">
                Project {activeProject.projectNumber}
              </span>
              {activeProject.year && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                  <Calendar className="w-3 h-3 text-[var(--accent-terracotta)]" aria-hidden="true" />
                  <span>{activeProject.year}</span>
                </span>
              )}
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] pr-10"
            >
              {activeProject.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{activeProject.subtitle}</p>

            {/* Real Image if present */}
            {activeImageUrl && (
              <div className="mt-5 aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-band-thumb)]">
                <img
                  src={activeImageUrl}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Technologies with Icons */}
            <div className="mt-5 flex flex-wrap gap-2">
              {activeProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)]"
                >
                  <span className="text-[var(--accent-terracotta)]">
                    {getTechIcon(tech, 'w-3.5 h-3.5')}
                  </span>
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Project Summary
                </h4>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {splitBullets(activeProject.description).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-terracotta)] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                )}

                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-medium hover:border-[var(--accent-terracotta)] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}

                {!activeProject.githubUrl && !activeProject.liveDemoUrl && (
                  <span className="text-xs text-[var(--text-secondary)]">
                    Academic CV Project{activeProject.year ? ` · ${activeProject.year}` : ''}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
