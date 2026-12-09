import { createContext, ReactNode, useCallback, useContext, useRef } from 'react';

interface CitationContextValue {
  jumpToRef: (refId: number) => void;
  jumpToAnchor: (anchorId: string) => void;
  registerPopoverCloser: (id: string, closeFn: () => void) => void;
  unregisterPopoverCloser: (id: string) => void;
  closeOtherPopovers: (exceptId: string) => void;
}

const CitationContext = createContext<CitationContextValue | null>(null);

interface CitationProviderProps {
  onJumpToRef: (refId: number) => void;
  reducedMotion: boolean;
  children: ReactNode;
}

export function CitationProvider({
  onJumpToRef,
  reducedMotion,
  children,
}: CitationProviderProps) {
  const closersRef = useRef<Map<string, () => void>>(new Map());
  const flashTimeoutRef = useRef<number | null>(null);

  const registerPopoverCloser = useCallback((id: string, closeFn: () => void) => {
    closersRef.current.set(id, closeFn);
  }, []);

  const unregisterPopoverCloser = useCallback((id: string) => {
    closersRef.current.delete(id);
  }, []);

  const closeOtherPopovers = useCallback((exceptId: string) => {
    closersRef.current.forEach((closeFn, id) => {
      if (id !== exceptId) {
        closeFn();
      }
    });
  }, []);

  const jumpToRef = useCallback(
    (refId: number) => {
      closeOtherPopovers('');
      onJumpToRef(refId);
    },
    [closeOtherPopovers, onJumpToRef]
  );

  const jumpToAnchor = useCallback(
    (anchorId: string) => {
      closeOtherPopovers('');
      window.dispatchEvent(new CustomEvent('chime:expand-case', { detail: anchorId }));
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (!el) return;

        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });

        el.classList.remove('ref-flash');
        void el.offsetWidth;
        el.classList.add('ref-flash');

        if (flashTimeoutRef.current !== null) {
          window.clearTimeout(flashTimeoutRef.current);
        }
        flashTimeoutRef.current = window.setTimeout(() => {
          el.classList.remove('ref-flash');
        }, 2300);
      }, 40);
    },
    [closeOtherPopovers, reducedMotion]
  );

  return (
    <CitationContext.Provider
      value={{
        jumpToRef,
        jumpToAnchor,
        registerPopoverCloser,
        unregisterPopoverCloser,
        closeOtherPopovers,
      }}
    >
      {children}
    </CitationContext.Provider>
  );
}

export function useCitationContext(): CitationContextValue {
  const ctx = useContext(CitationContext);
  if (!ctx) {
    throw new Error('useCitationContext must be used within CitationProvider');
  }
  return ctx;
}
