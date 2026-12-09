import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PendahuluanSection from './components/PendahuluanSection';
import TeoriSection from './components/TeoriSection';
import TeknologiSection from './components/TeknologiSection';
import PembahasanSection from './components/PembahasanSection';
import KeberhasilanPermasalahanSection from './components/KeberhasilanPermasalahanSection';
import OpiniSection from './components/OpiniSection';
import { KesimpulanSection, ReferencesSection } from './components/ConclusionAndRefs';
import FloatingToc from './components/FloatingToc';
import Reveal from './components/Reveal';
import { CitationProvider } from './lib/citationContext';

const OBSERVED_SECTIONS = [
  'beranda',
  'pendahuluan',
  'teori',
  'teknologi',
  'pembahasan',
  'keberhasilan-permasalahan',
  'opini',
  'kesimpulan',
  'referensi',
];

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeArchLayer, setActiveArchLayer] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [highlightedRefId, setHighlightedRefId] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleJumpToRef = useCallback(
    (refId: number) => {
      setHighlightedRefId(refId);
      window.setTimeout(() => {
        const el = document.getElementById(`ref-${refId}`);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
      }, 80);
      window.setTimeout(() => {
        setHighlightedRefId((prev) => (prev === refId ? null : prev));
      }, 2400);
    },
    [reducedMotion]
  );

  return (
    <CitationProvider onJumpToRef={handleJumpToRef} reducedMotion={reducedMotion}>
      <div className="min-h-screen bg-white text-[#1F1F1F]">
        <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

        <main>
          <article>
            <HeroSection reducedMotion={reducedMotion} />
            <Reveal reducedMotion={reducedMotion}>
              <PendahuluanSection />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <TeoriSection />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <TeknologiSection
                activeArchLayer={activeArchLayer}
                onActiveArchLayerChange={setActiveArchLayer}
              />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <PembahasanSection reducedMotion={reducedMotion} />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <KeberhasilanPermasalahanSection />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <OpiniSection />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <KesimpulanSection />
            </Reveal>
            <Reveal reducedMotion={reducedMotion}>
              <ReferencesSection highlightedRefId={highlightedRefId} />
            </Reveal>
          </article>
        </main>

        <footer className="border-t border-[#E6E2DC] py-7 px-4 sm:px-6 bg-white">
          <div className="mx-auto max-w-[1120px] text-center">
            <p className="text-xs text-[#595959]">
              © 2026 chimeinsight.my.id. All rights reserved.
            </p>
          </div>
        </footer>

        <FloatingToc activeSection={activeSection} reducedMotion={reducedMotion} />
      </div>
    </CitationProvider>
  );
}
