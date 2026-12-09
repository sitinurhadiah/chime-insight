import { useMemo } from 'react';
import { SUBJECTIVE_OPINIONS } from '../data/caseStudyData';
import { prepareChapterRichArray, RichNodes } from '../lib/richText';

export default function OpiniSection() {
  const opinionNodes = useMemo(
    () =>
      prepareChapterRichArray(
        SUBJECTIVE_OPINIONS.map((op) => op.analysis),
        true
      ),
    []
  );

  return (
    <section
      id="opini"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Catatan Kritis <em className="italic font-normal text-[#17594A]">Penulis</em>
          </h2>
          <p className="mt-3 text-[15px] text-[#595959]">
            Penilaian analitis penulis atas kekuatan dan kelemahan Chime berdasarkan temuan di atas.
          </p>

          <div className="mt-8 space-y-6">
            {SUBJECTIVE_OPINIONS.map((op, idx) => (
              <article
                key={op.id}
                className="bg-white border border-[#E6E2DC] rounded-[3px] p-5 sm:p-8"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#17594A] font-semibold tabular-nums">
                  Penilaian {op.number} · Opini Penulis
                </p>
                <h3 className="mt-2 font-serif-editorial text-xl sm:text-2xl font-semibold leading-snug text-[#1F1F1F]">
                  “{op.title}”
                </h3>
                <p
                  className={`mt-4 text-[17px] leading-[1.8] text-[#1F1F1F] ${
                    idx === 0
                      ? 'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]'
                      : ''
                  }`}
                >
                  <RichNodes nodes={opinionNodes[idx]} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
