import { useEffect } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import type { ResumeInfo } from '../types/portfolio';
import { PdfViewer } from './PdfViewer';
import { triggerSafeDownload } from '../lib/download';

interface ResumeSectionProps {
  resume: ResumeInfo | null;
  previewOpen: boolean;
  onOpenPreview: () => void;
  onClosePreview: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function ResumeSection({
  resume,
  previewOpen,
  onOpenPreview,
  onClosePreview,
}: ResumeSectionProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClosePreview();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClosePreview]);

  return (
    <section id="resume" className="bg-[var(--bg-page)] py-14 sm:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-7 sm:p-10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] mb-3">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                Curriculum Vitae
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
              Resume &amp; <span className="text-[var(--accent-terracotta)]">Academic CV</span>
            </h2>

            {resume ? (
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                Download Aysha Riswan&apos;s latest PDF resume covering her degree at University of
                Vavuniya, analytical skills, and data projects.
                <span className="block mt-1.5 text-xs text-[var(--text-primary)] font-medium tabular-nums">
                  {resume.originalFilename} · {formatBytes(resume.fileSizeBytes)} · Updated{' '}
                  {new Date(resume.uploadedAt).toLocaleDateString()}
                </span>
              </p>
            ) : (
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                No PDF resume has been published yet. Once uploaded from the Owner Admin
                Dashboard, visitors can preview and download it directly here.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {resume ? (
              <>
                <button
                  type="button"
                  onClick={onOpenPreview}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] text-xs font-medium hover:border-[var(--accent-terracotta)] transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 text-[var(--accent-terracotta)]" aria-hidden="true" />
                  <span>Preview PDF</span>
                </button>
                <a
                  href={resume.fileUrl}
                  download={resume.originalFilename}
                  onClick={(e) => {
                    e.preventDefault();
                    triggerSafeDownload(resume.fileUrl, resume.originalFilename);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] text-xs font-medium">
                <FileText className="w-4 h-4 text-[var(--accent-terracotta)]" aria-hidden="true" />
                <span>Resume Pending Upload</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Inline PDF Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--modal-backdrop)] backdrop-blur-xs"
          onClick={onClosePreview}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="font-heading font-bold text-xl text-[var(--text-primary)]">
                  Resume / Curriculum Vitae
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {resume ? resume.originalFilename : 'No PDF uploaded yet'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {resume && (
                  <a
                    href={resume.fileUrl}
                    download={resume.originalFilename}
                    onClick={(e) => {
                      e.preventDefault();
                      triggerSafeDownload(resume.fileUrl, resume.originalFilename);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClosePreview}
                  aria-label="Close resume modal"
                  className="w-9 h-9 rounded-full border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-page)]">
              {resume ? (
                <PdfViewer
                  url={resume.fileUrl}
                  title="Aysha Riswan Resume PDF"
                  downloadUrl={resume.fileUrl}
                  filename={resume.originalFilename}
                  heightClassName="h-[68vh]"
                />
              ) : (
                <div className="py-16 px-6 text-center">
                  <FileText className="w-10 h-10 text-[var(--accent-terracotta)] mx-auto mb-3" />
                  <p className="font-heading font-bold text-lg text-[var(--text-primary)]">
                    Resume Not Uploaded Yet
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-md mx-auto">
                    Aysha Riswan can upload her PDF resume from the Owner Dashboard under Manage
                    Resume. Once uploaded, it will open and download directly here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
