import {
  MouseEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { ReferenceEntry } from '../data/caseStudyData';
import { useCitationContext } from '../lib/citationContext';

interface CitationChipProps {
  reference: ReferenceEntry;
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export default function CitationChip({ reference }: CitationChipProps) {
  const {
    jumpToRef,
    registerPopoverCloser,
    unregisterPopoverCloser,
    closeOtherPopovers,
  } = useCitationContext();

  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({
    top: -9999,
    left: -9999,
  });
  const [isTouch, setIsTouch] = useState(false);

  const chipRef = useRef<HTMLSpanElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverId = useId();
  const tooltipId = `cite-tooltip-${popoverId}`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: none)');
    setIsTouch(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeImmediate = useCallback(() => {
    clearTimers();
    setIsOpen(false);
  }, [clearTimers]);

  useEffect(() => {
    registerPopoverCloser(popoverId, closeImmediate);
    return () => {
      clearTimers();
      unregisterPopoverCloser(popoverId);
    };
  }, [clearTimers, closeImmediate, popoverId, registerPopoverCloser, unregisterPopoverCloser]);

  const scheduleOpen = useCallback(() => {
    clearTimers();
    openTimerRef.current = window.setTimeout(() => {
      closeOtherPopovers(popoverId);
      setIsOpen(true);
    }, 120);
  }, [clearTimers, closeOtherPopovers, popoverId]);

  const scheduleClose = useCallback(() => {
    clearTimers();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 100);
  }, [clearTimers]);

  const updatePosition = useCallback(() => {
    if (!chipRef.current || !cardRef.current) return;
    const triggerRect = chipRef.current.getBoundingClientRect();
    const cardRect = cardRef.current.getBoundingClientRect();
    const margin = 8;
    const gap = 8;

    let top = triggerRect.top - cardRect.height - gap;
    if (top < margin) {
      top = triggerRect.bottom + gap;
      if (top + cardRect.height > window.innerHeight - margin) {
        top = Math.max(margin, window.innerHeight - cardRect.height - margin);
      }
    }

    const centeredLeft = triggerRect.left + triggerRect.width / 2 - cardRect.width / 2;
    const left = Math.max(
      margin,
      Math.min(window.innerWidth - cardRect.width - margin, centeredLeft)
    );

    setCoords({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    updatePosition();
    const onScrollOrResize = () => updatePosition();
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeImmediate();
      }
    };

    const onOutsidePointer = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (chipRef.current?.contains(target) || cardRef.current?.contains(target)) {
        return;
      }
      closeImmediate();
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onOutsidePointer);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onOutsidePointer);
    };
  }, [closeImmediate, isOpen]);

  const handleTouchTap = (e: MouseEvent) => {
    if (!isTouch) return;
    e.preventDefault();
    e.stopPropagation();
    if (isOpen) {
      closeImmediate();
    } else {
      closeOtherPopovers(popoverId);
      setIsOpen(true);
    }
  };

  const domain = getDomain(reference.url);

  return (
    <>
      <span
        ref={chipRef}
        aria-describedby={isOpen ? tooltipId : undefined}
        onMouseEnter={!isTouch ? scheduleOpen : undefined}
        onMouseLeave={!isTouch ? scheduleClose : undefined}
        onFocus={!isTouch ? scheduleOpen : undefined}
        onBlur={!isTouch ? scheduleClose : undefined}
        className="inline-flex items-baseline px-1 py-0.5 text-[11px] leading-none font-semibold bg-[#FAF9F7] border border-[#E6E2DC] rounded-[2px] hover:border-[#17594A] transition-colors align-baseline"
      >
        <a
          href={`#ref-${reference.id}`}
          onClick={(e) => {
            if (isTouch) {
              handleTouchTap(e);
              return;
            }
            e.preventDefault();
            closeImmediate();
            jumpToRef(reference.id);
          }}
          aria-label={`Lihat referensi ${reference.id}: ${reference.citationLabel}`}
          className="text-[#17594A] hover:text-[#114438] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
        >
          [{reference.id}]
        </a>
      </span>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={cardRef}
            id={tooltipId}
            role="tooltip"
            onMouseEnter={!isTouch ? clearTimers : undefined}
            onMouseLeave={!isTouch ? scheduleClose : undefined}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
            }}
            className="z-50 w-[288px] max-w-[calc(100vw-16px)] bg-white border border-[#E6E2DC] rounded-[3px] shadow-[0_4px_16px_rgba(31,31,31,0.08)] px-[14px] py-[12px] text-left tooltip-fade"
          >
            <p className="text-[13px] font-semibold leading-snug text-[#1F1F1F]">
              {reference.title}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#595959]">
              {reference.publisher} · <span className="text-[#17594A]">{domain}</span>
            </p>
            <div className="mt-2 pt-2 border-t border-[#E6E2DC] flex items-center justify-between gap-3 text-[12px]">
              <a
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeImmediate()}
                className="editorial-link"
              >
                Buka sumber
              </a>
              <button
                type="button"
                onClick={() => {
                  closeImmediate();
                  jumpToRef(reference.id);
                }}
                className="editorial-link cursor-pointer bg-transparent border-0 p-0"
              >
                Lihat di Referensi
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
