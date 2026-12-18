import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactFooter } from './components/ContactFooter';
import { NotFoundPage } from './components/NotFoundPage';
import { STATIC_PORTFOLIO_DATA } from './data/portfolioData';
import { ThemeProvider } from './lib/theme';

interface ToastState {
  id: number;
  type: 'success' | 'error';
  message: string;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [activeSection, setActiveSection] = useState('home');
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const portfolio = STATIC_PORTFOLIO_DATA;

  const notify = useCallback((type: 'success' | 'error', message: string) => {
    const id = Date.now();
    setToast({ id, type, message });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4500);
  }, []);

  const navigate = useCallback((to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (portfolio.settings?.siteTitle) {
      document.title = portfolio.settings.siteTitle;
    }
  }, [portfolio.settings?.siteTitle]);

  useEffect(() => {
    if (pathname !== '/') return;
    const sectionIds = [
      'home',
      'about',
      'projects',
      'skills',
      'certificates',
      'resume',
      'contact',
    ];
    const handleScroll = () => {
      const offset = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  let content = null;

  if (pathname !== '/') {
    content = <NotFoundPage onGoHome={() => navigate('/')} />;
  } else {
    const visualizationCount =
      portfolio.skills.filter((s) => s.category.toLowerCase().includes('visual')).length +
      portfolio.projects.filter((p) =>
        p.technologies.some(
          (t) =>
            t.toLowerCase().includes('power bi') ||
            t.toLowerCase().includes('matplotlib') ||
            t.toLowerCase().includes('visual')
        )
      ).length;

    content = (
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        <Navbar fullName={portfolio.profile.fullName} activeSection={activeSection} />
        <main>
          <HeroSection
            profile={portfolio.profile}
            resume={portfolio.resume}
            stats={{
              projectsCount: portfolio.projects.length,
              skillsCount: portfolio.skills.length,
              visualizationCount: Math.max(5, visualizationCount),
              certificationsCount: portfolio.certificates.length,
            }}
            onOpenResumeModal={() => setResumePreviewOpen(true)}
          />
          <AboutSection
            profile={portfolio.profile}
            competencies={portfolio.competencies}
          />
          <ProjectsSection projects={portfolio.projects} />
          <SkillsSection skills={portfolio.skills} />
          <CertificatesSection certificates={portfolio.certificates} />
          <ResumeSection
            resume={portfolio.resume}
            previewOpen={resumePreviewOpen}
            onOpenPreview={() => setResumePreviewOpen(true)}
            onClosePreview={() => setResumePreviewOpen(false)}
          />
        </main>
        <ContactFooter
          profile={portfolio.profile}
          settings={portfolio.settings}
          onNotify={notify}
        />
      </div>
    );
  }

  return (
    <ThemeProvider>
      {content}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm px-5 py-3.5 rounded-2xl shadow-lg text-xs font-medium flex items-center justify-between gap-4 border ${
            toast.type === 'success'
              ? 'bg-[var(--toast-bg)] text-[var(--toast-text)] border-[var(--border-subtle)]'
              : 'bg-[#B23B26] text-white border-[#B23B26]'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="opacity-75 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}
    </ThemeProvider>
  );
}
