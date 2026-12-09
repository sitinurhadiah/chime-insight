import {
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { REFERENCES_BY_ID } from '../data/caseStudyData';
import { GlossaryEntry } from '../data/glossary';
import { useCitationContext } from '../lib/citationContext';

interface TermProps {
  entry: GlossaryEntry;
  children: ReactNode;
}

export default function Term({ entry, children }: TermProps) {
  const {
    jumpToRef,
    jumpToAnchor,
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

  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverId = useId();
  const tooltipId = `term-tooltip-${popoverId}`;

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
    if (!triggerRef.current || !cardRef.current) return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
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

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeImmediate();
      }
    };

    const onOutsidePointer = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (
        triggerRef.current?.contains(target) ||
        cardRef.current?.contains(target)
      ) {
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

  const handleClick = (e: MouseEvent<HTMLSpanElement>) => {
    if (isTouch) {
      e.preventDefault();
      e.stopPropagation();
      if (isOpen) {
        closeImmediate();
      } else {
        closeOtherPopovers(popoverId);
        setIsOpen(true);
      }
      return;
    }

    if (entry.anchor) {
      e.preventDefault();
      closeImmediate();
      jumpToAnchor(entry.anchor);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (isTouch) {
        e.preventDefault();
        if (isOpen) {
          closeImmediate();
        } else {
          closeOtherPopovers(popoverId);
          setIsOpen(true);
        }
      } else if (entry.anchor && e.key === 'Enter') {
        e.preventDefault();
        closeImmediate();
        jumpToAnchor(entry.anchor);
      }
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      closeImmediate();
    }
  };

  const validRefs = (entry.refIds ?? [])
    .map((id) => REFERENCES_BY_ID[id])
    .filter(Boolean);

  const anchorLabel = entry.anchor?.startsWith('kasus-')
    ? 'Lihat kasus'
    : 'Lihat bagian';

  return (
    <>
      <span
        ref={triggerRef}
        tabIndex={0}
        role={isTouch || entry.anchor ? 'button' : undefined}
        aria-describedby={isOpen ? tooltipId : undefined}
        aria-expanded={isTouch ? isOpen : undefined}
        onMouseEnter={!isTouch ? scheduleOpen : undefined}
        onMouseLeave={!isTouch ? scheduleClose : undefined}
        onFocus={!isTouch ? scheduleOpen : undefined}
        onBlur={!isTouch ? scheduleClose : undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="term-trigger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
      >
        {children}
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
            <p className="text-[13px] font-semibold leading-snug text-[#17594A]">
              {entry.label}
            </p>
            <p className="mt-1 text-[13.5px] leading-[1.6] text-[#1F1F1F]">
              {entry.definition}
            </p>
            {entry.context && (
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#595959]">
                {entry.context}
              </p>
            )}

            {(validRefs.length > 0 || entry.anchor) && (
              <div className="mt-2 pt-2 border-t border-[#E6E2DC] text-[12px] text-[#595959] flex flex-wrap items-center gap-x-2 gap-y-1">
                {validRefs.length > 0 && (
                  <span className="inline-flex flex-wrap items-center gap-1">
                    <span>Sumber:</span>
                    {validRefs.map((ref) => (
                      <span
                        key={ref.id}
                        className="inline-flex items-baseline gap-1 px-1.5 py-0.5 text-[11px] font-medium bg-[#FAF9F7] border border-[#E6E2DC] rounded-[2px]"
                      >
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#17594A] hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                        >
                          {ref.citationLabel}
                        </a>
                        <a
                          href={`#ref-${ref.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            closeImmediate();
                            jumpToRef(ref.id);
                          }}
                          aria-label={`Lihat referensi ${ref.id}: ${ref.citationLabel}`}
                          className="text-[#1F1F1F] font-semibold hover:text-[#17594A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                        >
                          [{ref.id}]
                        </a>
                      </span>
                    ))}
                  </span>
                )}

                {entry.anchor && (
                  <a
                    href={`#${entry.anchor}`}
                    onClick={(e) => {
                      e.preventDefault();
                      closeImmediate();
                      jumpToAnchor(entry.anchor!);
                    }}
                    className="editorial-link text-[12px] ml-auto"
                  >
                    {anchorLabel}
                  </a>
                )}
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
