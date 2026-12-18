import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Download, FileText, Loader2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { triggerSafeDownload } from '../lib/download';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfViewerProps {
  url: string;
  title?: string;
  heightClassName?: string;
  downloadUrl?: string;
  filename?: string;
}

interface PdfPageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  zoom: number;
  containerWidth: number;
}

function PdfPageCanvas({ pdfDoc, pageNumber, zoom, containerWidth }: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    async function renderPage() {
      const page = await pdfDoc.getPage(pageNumber);
      if (cancelled) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const unscaledViewport = page.getViewport({ scale: 1 });
      const availableWidth = Math.max(260, containerWidth - 32);
      const fitScale = availableWidth / unscaledViewport.width;
      const effectiveScale = fitScale * zoom;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: effectiveScale });
      const renderViewport = page.getViewport({ scale: effectiveScale * dpr });

      canvas.width = Math.floor(renderViewport.width);
      canvas.height = Math.floor(renderViewport.height);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      renderTask = page.render({
        canvas,
        canvasContext: ctx,
        viewport: renderViewport,
      });

      await renderTask.promise;
    }

    renderPage().catch(() => {
      // Ignore cancellation errors during fast zoom/unmount
    });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, zoom, containerWidth]);

  return (
    <div className="flex justify-center">
      <canvas
        ref={canvasRef}
        aria-label={`PDF Page ${pageNumber}`}
        className="rounded-lg shadow-md bg-white max-w-full"
      />
    </div>
  );
}

export function PdfViewer({
  url,
  title = 'PDF Document Preview',
  heightClassName = 'h-[70vh]',
  downloadUrl,
  filename = 'document.pdf',
}: PdfViewerProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(720);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(Math.min(el.clientWidth, 860));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let activeTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    async function loadPdf() {
      setLoading(true);
      setError('');
      setPdfDoc(null);
      setNumPages(0);

      try {
        const res = await fetch(url, {
          credentials: 'same-origin',
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Unable to load PDF (${res.status}).`);
        }
        const buffer = await res.arrayBuffer();
        if (controller.signal.aborted) return;

        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        activeTask = loadingTask;
        const doc = await loadingTask.promise;
        if (controller.signal.aborted) {
          await loadingTask.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to preview PDF document.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      controller.abort();
      if (activeTask) {
        activeTask.destroy().catch(() => {});
      }
    };
  }, [url]);

  return (
    <div
      aria-label={title}
      className="flex flex-col bg-[var(--bg-secondary)] text-[var(--text-primary)]"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <FileText className="w-3.5 h-3.5 text-[var(--accent-terracotta)]" aria-hidden="true" />
          <span className="font-medium text-[var(--text-primary)] truncate max-w-[200px] sm:max-w-[300px]">
            {filename}
          </span>
          {numPages > 0 && (
            <span className="tabular-nums">
              · {numPages} {numPages === 1 ? 'page' : 'pages'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
            disabled={loading || !!error || zoom <= 0.75}
            aria-label="Zoom out"
            className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] inline-flex items-center justify-center hover:border-[var(--accent-terracotta)] disabled:opacity-40 transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <span className="text-[11px] font-medium tabular-nums min-w-[42px] text-center text-[var(--text-secondary)]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))))}
            disabled={loading || !!error || zoom >= 1.8}
            aria-label="Zoom in"
            className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] inline-flex items-center justify-center hover:border-[var(--accent-terracotta)] disabled:opacity-40 transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            disabled={loading || !!error || zoom === 1}
            aria-label="Reset zoom"
            className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] inline-flex items-center justify-center hover:border-[var(--accent-terracotta)] disabled:opacity-40 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          {downloadUrl && (
            <button
              type="button"
              onClick={() => triggerSafeDownload(downloadUrl, filename)}
              className="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-[11px] font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
            >
              <Download className="w-3 h-3" aria-hidden="true" />
              <span>Save PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Page Canvas Area */}
      <div
        ref={scrollContainerRef}
        className={`${heightClassName} overflow-y-auto p-4 space-y-4`}
      >
        {loading && (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center gap-3 text-[var(--text-secondary)]">
            <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-terracotta)]" aria-hidden="true" />
            <p className="text-xs font-medium">Rendering PDF preview…</p>
          </div>
        )}

        {!loading && error && (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-6 py-10">
            <FileText className="w-9 h-9 text-[var(--accent-terracotta)] mb-2" aria-hidden="true" />
            <p className="font-heading font-semibold text-sm text-[var(--text-primary)]">
              Preview unavailable inline
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-sm">
              {error}
            </p>
            {downloadUrl && (
              <button
                type="button"
                onClick={() => triggerSafeDownload(downloadUrl, filename)}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </button>
            )}
          </div>
        )}

        {!loading && !error && pdfDoc && (
          <>
            {Array.from({ length: numPages }, (_, idx) => (
              <PdfPageCanvas
                key={idx + 1}
                pdfDoc={pdfDoc}
                pageNumber={idx + 1}
                zoom={zoom}
                containerWidth={containerWidth}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
