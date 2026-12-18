import { useEffect, useState } from 'react';
import { Award, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import type { CertificateItem } from '../types/portfolio';
import { PdfViewer } from './PdfViewer';
import { triggerSafeDownload } from '../lib/download';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

export function CertificatesSection({ certificates }: CertificatesSectionProps) {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <section
      id="certificates"
      className="bg-[var(--bg-secondary)]/65 py-16 sm:py-24 border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
                Verified Credentials
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-[-0.02em]">
              Certifications <span className="text-[var(--accent-terracotta)]">&amp; Achievements</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Academic certificates, data analytics courses, and verified technical credentials
              uploaded directly by the portfolio owner.
            </p>
          </div>
        </div>

        {certificates.length === 0 ? (
          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-8 sm:p-10 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[var(--bg-secondary)] text-[var(--accent-terracotta)] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                No certificates uploaded yet
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-xl leading-relaxed">
                Verified certificates and PDFs uploaded through the Owner Admin Dashboard will
                appear here with preview and download actions.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] overflow-hidden shadow-xs hover:shadow-md hover:border-[var(--accent-peach)] transition-all flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  aria-label={`View certificate ${cert.title}`}
                  className="aspect-[16/10] w-full bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] overflow-hidden group"
                >
                  {cert.fileType === 'image' ? (
                    <img
                      src={cert.fileUrl}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[var(--text-primary)]">
                      <div className="w-12 h-12 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center mb-2">
                        <FileText className="w-6 h-6 text-[var(--accent-terracotta)]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                        PDF Certificate
                      </span>
                      <span className="mt-1 text-xs text-[var(--text-secondary)] truncate max-w-full">
                        {cert.originalFilename}
                      </span>
                    </div>
                  )}
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      <span>{cert.issuingOrganization}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{cert.issueDate}</span>
                    </p>
                    <h3 className="mt-1.5 font-heading font-bold text-lg text-[var(--text-primary)] leading-snug">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={cert.fileUrl}
                      download={cert.originalFilename || cert.title}
                      onClick={(e) => {
                        e.preventDefault();
                        triggerSafeDownload(
                          cert.fileUrl,
                          cert.originalFilename || cert.title
                        );
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-terracotta)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--modal-backdrop)] backdrop-blur-xs"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[var(--border-subtle)] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-terracotta)]">
              {previewCert.issuingOrganization} · {previewCert.issueDate}
            </p>
            <h3
              id="cert-modal-title"
              className="mt-1 font-heading font-bold text-2xl text-[var(--text-primary)] pr-12"
            >
              {previewCert.title}
            </h3>

            <div className="mt-5 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              {previewCert.fileType === 'image' ? (
                <img
                  src={previewCert.fileUrl}
                  alt={previewCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[60vh] object-contain mx-auto"
                />
              ) : (
                <PdfViewer
                  url={previewCert.fileUrl}
                  title={previewCert.title}
                  downloadUrl={previewCert.fileUrl}
                  filename={previewCert.originalFilename || `${previewCert.title}.pdf`}
                  heightClassName="h-[60vh]"
                />
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={previewCert.fileUrl}
                  download={previewCert.originalFilename || previewCert.title}
                  onClick={(e) => {
                    e.preventDefault();
                    triggerSafeDownload(
                      previewCert.fileUrl,
                      previewCert.originalFilename || previewCert.title
                    );
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Certificate</span>
                </a>
                {previewCert.credentialUrl && (
                  <a
                    href={previewCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-medium hover:border-[var(--accent-terracotta)] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Verify Credential</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setPreviewCert(null)}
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
