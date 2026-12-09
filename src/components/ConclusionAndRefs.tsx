import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  REFERENCE_GROUPS,
  ReferenceGroup,
  REFERENCES,
} from '../data/caseStudyData';
import { prepareChapterRichTexts, RichNodes } from '../lib/richText';

const KESIMPULAN_TEXTS = {
  modelBisnis:
    'Model bisnis Chime berangkat dari rekening harian bebas biaya bulanan yang dimonetisasi lewat Payments revenue (termasuk interchange fees dan pos pembayaran lain) serta Platform-related revenue seperti MyPay dan Instant Loans [R5][R65]. Meski mencatat laba GAAP pada Q1–Q3 2026 dengan ARPAM US$270, margin laba bersihnya masih 6,1% akibat besarnya beban pemasaran dan operasional, sementara rencana akuisisi Central Service Corporation (induk Stride Bank) masih menunggu persetujuan regulator dan berpotensi mengurangi sebagian—bukan langsung seluruh—ketergantungan bank mitra [R5][R6][R9].',
  peranTeknologi:
    'Teknologi berperan utama menekan biaya operasional dan mengendalikan risiko. Komputasi awan, analitik streaming, dan Machine Learning menopang penyaringan transaksi serta penilaian batas kredit, sedangkan Jade Support, Amazon Bedrock pada peringkasan panggilan, dan ChimeCore diarahkan untuk efisiensi layanan dan fleksibilitas produk [R8][R16][R28][R29][R30]. Efektivitasnya tetap bergantung pada akurasi model, keterbukaan alasan keputusan otomatis, serta akses ke agen manusia [R1][R30].',
  risikoTantangan:
    'Tantangan utama Chime terletak pada kepatuhan perlindungan konsumen, ketergantungan pihak ketiga, dan kejelasan jaminan dana. Sanksi DFPI California, perintah CFPB atas keterlambatan pengembalian dana (civil penalty dan consumer redress), perkara privasi biometrik vendor Incode, serta gangguan situs dan klaim gugatan menunjukkan risiko hukum sekaligus reputasi [R19][R26][R48][R57]. Selain itu, pass-through deposit insurance FDIC hanya menjamin kegagalan bank anggota bila syarat pencatatan, kepemilikan, dan pengungkapan terpenuhi—bukan jaminan atas risiko operasional aplikasi fintech [R21][R22].',
  saran:
    'Manajemen Chime perlu menyeimbangkan efisiensi beban pemasaran, kedisiplinan pengembalian dana, transparansi biaya serta batas MyPay dan SpotMe, pengawasan vendor, serta kesiapan persetujuan akuisisi CSC di OCC dan Federal Reserve [R9][R19][R67]. Bagi pengguna, memahami status non-bank fintech, syarat perlindungan simpanan FDIC, serta jalur pengaduan resmi CFPB penting untuk mengelola risiko layanan keuangan digital [R21][R24].',
};

const DROP_CAP =
  'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]';

export function KesimpulanSection() {
  const rich = useMemo(() => prepareChapterRichTexts(KESIMPULAN_TEXTS, true), []);

  return (
    <section
      id="kesimpulan"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Kesimpulan dan <em className="italic font-normal text-[#17594A]">Saran</em>
          </h2>

          <div className="mt-7 space-y-6 text-[17px] leading-[1.8] text-[#1F1F1F]">
            <div>
              <h3 className="font-serif-editorial text-lg font-semibold text-[#17594A] mb-2">
                Model Bisnis Chime
              </h3>
              <p className={DROP_CAP}>
                <RichNodes nodes={rich.modelBisnis} />
              </p>
            </div>

            <div>
              <h3 className="font-serif-editorial text-lg font-semibold text-[#17594A] mb-2">
                Peran Teknologi dalam Layanan
              </h3>
              <p>
                <RichNodes nodes={rich.peranTeknologi} />
              </p>
            </div>

            <div>
              <h3 className="font-serif-editorial text-lg font-semibold text-[#17594A] mb-2">
                Risiko dan Tantangan yang Masih Dihadapi
              </h3>
              <p>
                <RichNodes nodes={rich.risikoTantangan} />
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#E6E2DC]">
            <h3
              id="saran"
              className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-3"
            >
              Saran
            </h3>
            <p className="text-[17px] leading-[1.8] text-[#1F1F1F]">
              <RichNodes nodes={rich.saran} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ReferencesSectionProps {
  highlightedRefId: number | null;
}

export function ReferencesSection({ highlightedRefId }: ReferencesSectionProps) {
  const [openGroups, setOpenGroups] = useState<ReferenceGroup[]>([]);

  useEffect(() => {
    if (highlightedRefId === null) return;
    const entry = REFERENCES.find((r) => r.id === highlightedRefId);
    if (!entry) return;
    setOpenGroups((prev) =>
      prev.includes(entry.group) ? prev : [...prev, entry.group]
    );
  }, [highlightedRefId]);

  const toggleGroup = (group: ReferenceGroup) => {
    setOpenGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    );
  };

  const allOpen = openGroups.length === REFERENCE_GROUPS.length;

  return (
    <section
      id="referensi"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[840px] mx-auto">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight text-[#1F1F1F]">
              Daftar <em className="italic font-normal text-[#17594A]">Pustaka</em>
            </h2>
            <button
              type="button"
              onClick={() =>
                setOpenGroups(allOpen ? [] : [...REFERENCE_GROUPS])
              }
              className="text-xs font-semibold text-[#17594A] hover:text-[#114438] underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
            >
              {allOpen ? 'Tutup semua kelompok' : 'Buka semua kelompok'}
            </button>
          </div>

          <p className="mt-3 text-sm text-[#595959] leading-relaxed">
            Seluruh rujukan berikut dikelompokkan berdasarkan jenis sumber dan tertaut langsung ke sitasi dalam artikel.
          </p>

          <div className="mt-8 bg-white border border-[#E6E2DC] rounded-[3px] divide-y divide-[#E6E2DC]">
            {REFERENCE_GROUPS.map((group) => {
              const items = REFERENCES.filter((r) => r.group === group);
              const isOpen = openGroups.includes(group);
              return (
                <div key={group} className="bg-white">
                  <button
                    type="button"
                    onClick={() => toggleGroup(group)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-[#FAF9F7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                  >
                    <span className="font-serif-editorial text-base sm:text-lg font-semibold text-[#1F1F1F]">
                      {group}{' '}
                      <span className="text-xs sm:text-sm font-sans font-medium text-[#595959] tabular-nums">
                        ({items.length} sumber)
                      </span>
                    </span>
                    <span className="p-1 border border-[#E6E2DC] rounded-[2px] text-[#595959] shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <ol className="px-4 sm:px-6 pb-6 pt-2 space-y-3 divide-y divide-[#E6E2DC] border-t border-[#E6E2DC]">
                      {items.map((ref) => {
                        const isHighlighted = highlightedRefId === ref.id;
                        return (
                          <li
                            key={ref.id}
                            id={`ref-${ref.id}`}
                            className={`pt-3 first:pt-2 rounded-[2px] transition-colors ${
                              isHighlighted ? 'ref-flash' : ''
                            }`}
                          >
                            <div className="flex items-start gap-3 text-[15px] leading-[1.7]">
                              <span className="text-xs font-semibold text-[#17594A] mt-1 shrink-0 tabular-nums w-9">
                                [R{ref.id}]
                              </span>
                              <div className="text-[#595959] min-w-0">
                                <span className="font-medium text-[#1F1F1F]">
                                  {ref.title}
                                </span>{' '}
                                <span>({ref.publisher}). </span>
                                <a
                                  href={ref.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 editorial-link break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                                >
                                  <span>{ref.url}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                </a>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
