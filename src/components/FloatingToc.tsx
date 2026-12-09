import { useEffect, useRef, useState } from 'react';
import { List, X } from 'lucide-react';
import { TOC_LINKS } from '../data/caseStudyData';

interface FloatingTocProps {
  activeSection: string;
  reducedMotion: boolean;
}

export default function FloatingToc({
  activeSection,
  reducedMotion,
}: FloatingTocProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const onOutsidePointer = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target || containerRef.current?.contains(target)) return;
      setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutsidePointer);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutsidePointer);
    };
  }, [open]);

  const handleSelect = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end"
    >
      {open && (
        <nav
          id="floating-mini-toc"
          aria-label="Daftar isi cepat"
          className="mb-2 w-[216px] sm:w-[244px] max-h-[65vh] overflow-y-auto bg-white border border-[#E6E2DC] rounded-[3px] shadow-[0_6px_24px_rgba(31,31,31,0.12)] p-2.5 sm:p-3 tooltip-fade"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E6E2DC]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#595959]">
              Daftar Isi
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup daftar isi"
              className="p-1 text-[#595959] hover:text-[#17594A] rounded-[2px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-0.5">
            {TOC_LINKS.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="w-full text-left px-2.5 py-1.5 text-[12.5px] sm:text-[13px] rounded-[2px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                    style={{
                      backgroundColor: isActive ? '#FAF9F7' : 'transparent',
                      color: isActive ? '#17594A' : '#1F1F1F',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="floating-mini-toc"
        aria-label={open ? 'Tutup daftar isi' : 'Buka daftar isi'}
        className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-2 text-xs font-semibold text-[#1F1F1F] bg-white/95 backdrop-blur-xs border border-[#E6E2DC] rounded-[3px] shadow-[0_4px_14px_rgba(31,31,31,0.1)] hover:border-[#17594A] hover:text-[#17594A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
      >
        {open ? (
          <X className="w-3.5 h-3.5 text-[#17594A]" aria-hidden="true" />
        ) : (
          <List className="w-3.5 h-3.5 text-[#17594A]" aria-hidden="true" />
        )}
        <span>Daftar Isi</span>
      </button>
    </div>
  );
}
