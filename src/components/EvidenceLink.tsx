import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Image as ImageIcon, X } from 'lucide-react';

interface EvidenceLinkProps {
  src: string;
  alt: string;
  caption: string;
  sourceUrl: string;
  label?: string;
  inlineParens?: boolean;
}

export default function EvidenceLink({
  src,
  alt,
  caption,
  sourceUrl,
  label = 'lihat bukti',
  inlineParens = true,
}: EvidenceLinkProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    const img = new window.Image();
    img.onload = () => {
      if (active && img.naturalWidth > 0) {
        setStatus('ready');
      } else if (active) {
        setStatus('error');
      }
    };
    img.onerror = () => {
      if (active) setStatus('error');
    };
    img.src = src;

    return () => {
      active = false;
    };
  }, [src]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  if (status !== 'ready') {
    return null;
  }

  const trigger = (
    <button
      type="button"
      onClick={() => setModalOpen(true)}
      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#17594A] hover:text-[#114438] underline underline-offset-4 decoration-1 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
    >
      <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );

  return (
    <>
      {inlineParens ? (
        <span className="inline-flex items-baseline gap-0.5 text-[13px] text-[#595959]">
          {' '}
          ({trigger})
        </span>
      ) : (
        trigger
      )}

      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="bg-white border border-[#E6E2DC] rounded-[3px] max-w-2xl w-full p-5 sm:p-7 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup gambar bukti"
                className="absolute top-4 right-4 w-9 h-9 bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px] flex items-center justify-center text-[#1F1F1F] hover:border-[#17594A] hover:text-[#17594A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10">
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-auto border border-[#E6E2DC] rounded-[3px] block"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#595959]">
                {caption}
              </p>

              <div className="mt-3 pt-3 border-t border-[#E6E2DC]">
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm editorial-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  <span>Buka sumber resmi</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
