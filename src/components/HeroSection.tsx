import { useEffect, useRef, useState } from 'react';
import { ARTICLE_META, REFERENCES_BY_ID, STATS_ITEMS } from '../data/caseStudyData';
import { renderRich } from '../lib/richText';
import CitationChip from './CitationChip';

interface HeroSectionProps {
  reducedMotion: boolean;
}

const SUBTITLE_TEXT =
  'Chime adalah perusahaan teknologi keuangan (fintech) di San Francisco yang menyediakan aplikasi rekening harian di ponsel: menerima setoran gaji, berbelanja dengan kartu, menabung, dan mengakses fasilitas kredit kecil tanpa kantor cabang. Layanan simpanan dan rekening resminya dijalankan melalui kerja sama dengan bank mitra berlisensi anggota FDIC. [R8][R5]';

export default function HeroSection({ reducedMotion }: HeroSectionProps) {
  const [statsVisible, setStatsVisible] = useState(reducedMotion);
  const [counts, setCounts] = useState<number[]>(
    STATS_ITEMS.map((s) => (reducedMotion ? s.numericTarget : 0))
  );
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setStatsVisible(true);
      setCounts(STATS_ITEMS.map((s) => s.numericTarget));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (statsRef.current) observer.observe(statsRef.current);

    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!statsVisible || reducedMotion) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const animate = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCounts(STATS_ITEMS.map((s) => s.numericTarget * eased));
      if (p < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        setCounts(STATS_ITEMS.map((s) => s.numericTarget));
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [statsVisible, reducedMotion]);

  const formatStatValue = (idx: number, val: number) => {
    const item = STATS_ITEMS[idx];
    if (item.decimals > 0) {
      return `${item.prefix}${val.toFixed(item.decimals).replace('.', ',')}${item.suffix}`;
    }
    return `${item.prefix}${Math.round(val)}${item.suffix}`;
  };

  return (
    <section
      id="beranda"
      className="bg-[#FAF9F7] border-b border-[#E6E2DC] py-10 sm:py-16 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[78ch] mx-auto">
          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold leading-[1.2] tracking-tight text-[#1F1F1F] text-balance text-center">
            Analisis Bisnis Chime Financial:{' '}
            <em className="italic font-normal text-[#17594A]">
              Strategi, Teknologi, dan Risiko
            </em>{' '}
            dalam Layanan Keuangan Digital
          </h1>

          {/* Identitas Penulis (Kiri) dan Tanggal Publikasi (Kanan) */}
          <div className="mt-5 pt-4 border-t border-[#E6E2DC] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 text-[13.5px] leading-[1.65] text-[#595959]">
            <p className="text-[#1F1F1F]">
              <span className="text-[#595959]">Oleh </span>
              <span className="font-semibold">Cornelia Gisela Thealova</span>{' '}
              <span className="tabular-nums text-[#595959]">(322410003)</span>
              <span className="mx-1.5 text-[#595959]">·</span>
              <span className="font-semibold">Siti Nur Hadiah</span>{' '}
              <span className="tabular-nums text-[#595959]">(322410015)</span>
            </p>

            <p className="text-[13px] text-[#595959] sm:text-right shrink-0">
              Dipublikasi{' '}
              <time dateTime={ARTICLE_META.publishedISO}>
                {ARTICLE_META.publishedLabel}
              </time>
            </p>
          </div>
        </div>

        {/* Gambar Hero (maksimum 640px, rasio 4:3, tanpa crop) */}
        <figure className="mt-8 sm:mt-10 mx-auto max-w-[640px]">
          <img
            src="/images/chime-hero.png"
            width={640}
            height={480}
            loading="eager"
            alt="Tampilan aplikasi Chime Prime dan kartu Visa Signature"
            className="w-full h-auto border border-[#E6E2DC] rounded-[3px] block bg-white"
          />
          <figcaption className="mt-2.5 text-xs leading-relaxed text-[#595959]">
            Tampilan aplikasi Chime Prime dan kartu Visa Signature.{' '}
            <a
              href="https://www.chime.com/mobile-only-feature/"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
            >
              Sumber: Chime
            </a>
            .
          </figcaption>
        </figure>

        {/* Pengantar singkat tepat setelah gambar */}
        <div className="mt-8 max-w-[70ch] mx-auto">
          <p className="text-[17px] leading-[1.8] text-[#1F1F1F]">
            {renderRich(SUBTITLE_TEXT, { autoGlossary: false })}
          </p>
        </div>

        {/* Strip Angka Kunci (4 Kartu) */}
        <div ref={statsRef} className="mt-10 bg-white border border-[#E6E2DC] rounded-[3px] p-5 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS_ITEMS.map((item, idx) => {
              const refEntry = REFERENCES_BY_ID[item.refId];
              return (
                <div key={item.id} className="space-y-1.5">
                  <p className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#17594A] tabular-nums">
                    {formatStatValue(idx, counts[idx])}
                  </p>
                  <p className="text-sm font-medium text-[#595959] leading-snug">
                    {item.label}{' '}
                    {refEntry && (
                      <sup className="ml-0.5 align-baseline">
                        <CitationChip reference={refEntry} />
                      </sup>
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
