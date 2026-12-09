import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAILURE_CASES, SUCCESS_HIGHLIGHTS } from '../data/caseStudyData';
import { prepareChapterRichArray, RichNodes } from '../lib/richText';
import EvidenceLink from './EvidenceLink';

const TRUST_PROSE = [
  'Ukuran skala seperti 10,9 juta Active Members, status emiten Nasdaq, maupun penyelesaian sanksi regulator belum cukup untuk membuktikan tingkat kepercayaan atau kepuasan pelanggan secara langsung.',
  'Karena itu, penilaian kepercayaan dan perlindungan konsumen perlu memisahkan enam indikator: (1) skala pengguna aktif internal perusahaan [R6]; (2) keterbukaan laporan keuangan SEC [R5]; (3) perlindungan simpanan lewat bank mitra anggota FDIC dengan syarat pass-through deposit insurance [R21][R22]; (4) riwayat penegakan hukum, termasuk sanksi DFPI California dan perintah CFPB terkait keterlambatan pengembalian dana [R19][R48]; (5) kualitas layanan operasional, termasuk laporan penutupan akun 2021 [R49][R50] dan ketersediaan jalur alih ke agen manusia pada Jade Support [R30]; serta (6) kepuasan pelanggan langsung—yang selain survei akademik umum [R3] dan liputan peran kepercayaan dalam persaingan AI fintech [R39]—tidak memiliki data survei independen khusus Chime dalam kajian ini.',
  'Secara praktis, jaminan FDIC pada bank mitra tidak menggantikan kepastian layanan aplikasi, sehingga risiko pemblokiran otomatis maupun keterlambatan sengketa tetap ada. Pengguna disarankan membagi simpanan dana darurat, memantau mutasi rekening secara berkala, serta memanfaatkan saluran pengaduan resmi ke CFPB apabila menghadapi sengketa pengembalian dana [R19][R24].',
];

const DROP_CAP =
  'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]';

export default function KeberhasilanPermasalahanSection() {
  const [expandedFailureIds, setExpandedFailureIds] = useState<string[]>(() =>
    FAILURE_CASES.map((c) => c.id)
  );

  useEffect(() => {
    const onExpandCase = (e: Event) => {
      const anchorId = (e as CustomEvent<string>).detail;
      const target = FAILURE_CASES.find((c) => c.anchorId === anchorId);
      if (target) {
        setExpandedFailureIds((prev) =>
          prev.includes(target.id) ? prev : [...prev, target.id]
        );
      }
    };
    window.addEventListener('chime:expand-case', onExpandCase);
    return () => window.removeEventListener('chime:expand-case', onExpandCase);
  }, []);

  const {
    successNodes,
    successLessonNodes,
    failureNodes,
    failureLessonNodes,
    trustNodes,
  } = useMemo(() => {
    const sDescs = SUCCESS_HIGHLIGHTS.map((item) => item.description);
    const sLessons = SUCCESS_HIGHLIGHTS.map((item) => item.lesson ?? '');
    const fDescs = FAILURE_CASES.map((item) => item.description);
    const fLessons = FAILURE_CASES.map((item) => item.lesson ?? '');

    const all = [...sDescs, ...sLessons, ...fDescs, ...fLessons, ...TRUST_PROSE];
    const prepared = prepareChapterRichArray(all, true);

    let offset = 0;
    const nSDescs = prepared.slice(offset, offset + sDescs.length);
    offset += sDescs.length;

    const nSLessons = prepared.slice(offset, offset + sLessons.length);
    offset += sLessons.length;

    const nFDescs = prepared.slice(offset, offset + fDescs.length);
    offset += fDescs.length;

    const nFLessons = prepared.slice(offset, offset + fLessons.length);
    offset += fLessons.length;

    const nTrust = prepared.slice(offset, offset + TRUST_PROSE.length);

    return {
      successNodes: nSDescs,
      successLessonNodes: nSLessons,
      failureNodes: nFDescs,
      failureLessonNodes: nFLessons,
      trustNodes: nTrust,
    };
  }, []);

  const toggleFailure = (id: string) => {
    setExpandedFailureIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const allFailureExpanded = expandedFailureIds.length === FAILURE_CASES.length;

  return (
    <section
      id="keberhasilan-permasalahan"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Keberhasilan, Risiko, dan Indikator <em className="italic font-normal text-[#17594A]">Kepercayaan Pengguna</em>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.8] text-[#1F1F1F]">
            Di luar laporan keuangan kuartalan, perjalanan Chime sepanjang 2022–2026 memperlihatkan pencapaian strategis sekaligus persoalan regulasi, risiko operasional, dan ketergantungan pada pihak ketiga.
          </p>
        </div>

        {/* Pencapaian Utama */}
        <div className="mt-10">
          <div className="max-w-[70ch] mx-auto mb-6">
            <h3
              id="kasus-kesuksesan"
              className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F]"
            >
              Pencapaian Utama <em className="italic font-normal text-[#17594A]">Chime</em> (2022–2026)
            </h3>
          </div>

          <div className="bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px] p-5 sm:p-8 max-w-[840px] mx-auto divide-y divide-[#E6E2DC]">
            {SUCCESS_HIGHLIGHTS.map((item, idx) => (
              <article
                key={item.id}
                id={item.anchorId}
                className="py-6 first:pt-0 last:pb-0 rounded-[2px] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#595959]">
                  <span className="font-semibold text-[#17594A] tabular-nums">
                    {item.code}
                  </span>
                  <span className="tabular-nums font-medium">{item.period}</span>
                </div>

                <h4 className="mt-1.5 font-serif-editorial text-xl font-semibold text-[#1F1F1F]">
                  {item.title}
                </h4>

                <p className="mt-2.5 text-[16.5px] leading-[1.78] text-[#1F1F1F] max-w-[70ch]">
                  <RichNodes nodes={successNodes[idx]} />
                  {item.lesson && (
                    <>
                      {' '}
                      <RichNodes nodes={successLessonNodes[idx]} />
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Permasalahan, Sanksi Regulator, dan Risiko */}
        <div className="mt-14">
          <div className="max-w-[70ch] mx-auto mb-6">
            <h3
              id="kasus-kegagalan"
              className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F]"
            >
              Permasalahan, Sanksi Regulator, dan <em className="italic font-normal text-[#17594A]">Risiko</em>
            </h3>
            <p className="mt-3 text-[16.5px] leading-[1.78] text-[#595959]">
              Catatan berikut memisahkan tindakan regulator yang telah berkekuatan hukum, sengketa gugatan yang belum terbukti di pengadilan, serta risiko entitas pihak ketiga.
            </p>
          </div>

          <div className="bg-white border border-[#E6E2DC] rounded-[3px] max-w-[840px] mx-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-[#E6E2DC] flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F7]">
              <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#1F1F1F]">
                Catatan Permasalahan dan Risiko ({FAILURE_CASES.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setExpandedFailureIds(
                    allFailureExpanded ? [] : FAILURE_CASES.map((c) => c.id)
                  )
                }
                className="text-xs font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
              >
                {allFailureExpanded ? 'Ringkas semua' : 'Buka semua'}
              </button>
            </div>

            <div className="divide-y divide-[#E6E2DC]">
              {FAILURE_CASES.map((item, idx) => {
                const isOpen = expandedFailureIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    id={item.anchorId}
                    className="p-5 sm:p-7 rounded-[2px] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFailure(item.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#595959]">
                          <span className="font-semibold text-[#17594A] tabular-nums">
                            {item.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.period}</span>
                        </div>
                        <h4 className="mt-1.5 font-serif-editorial text-xl font-semibold text-[#1F1F1F] leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <span className="mt-1 p-1 border border-[#E6E2DC] rounded-[2px] text-[#595959] shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-4">
                        <p className="text-[16.5px] leading-[1.78] text-[#1F1F1F] max-w-[70ch]">
                          <RichNodes nodes={failureNodes[idx]} />
                          {item.evidence && (
                            <EvidenceLink
                              src={item.evidence.src}
                              alt={item.evidence.alt}
                              caption={item.evidence.caption}
                              sourceUrl={item.evidence.sourceUrl}
                            />
                          )}
                          {item.lesson && (
                            <>
                              {' '}
                              <RichNodes nodes={failureLessonNodes[idx]} />
                            </>
                          )}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Indikator Kepercayaan dan Perlindungan Konsumen */}
        <div className="mt-14 max-w-[70ch] mx-auto">
          <h3
            id="kepercayaan"
            className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
          >
            Indikator Kepercayaan, Perlindungan Konsumen, dan <em className="italic font-normal text-[#17594A]">Kualitas Layanan</em>
          </h3>
          <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
            <p className={DROP_CAP}>
              <RichNodes nodes={trustNodes[0]} />
            </p>
            <p>
              <RichNodes nodes={trustNodes[1]} />
            </p>
            <p>
              <RichNodes nodes={trustNodes[2]} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
