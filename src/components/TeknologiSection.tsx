import { useMemo, useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { ARCHITECTURE_LAYERS, FLOW_STEPS } from '../data/caseStudyData';
import { prepareChapterRichArray, renderRich, RichNodes } from '../lib/richText';

interface TeknologiSectionProps {
  activeArchLayer: number | null;
  onActiveArchLayerChange: (index: number | null) => void;
}

const TECH_PROSE = [
  // 1. Komputasi awan & analitik streaming (0..1)
  'Pada infrastruktur data, studi kasus resmi bersama AWS menjelaskan bahwa Chime memakai komputasi awan dan analitik streaming untuk memproses lebih dari satu juta peristiwa transaksi per detik dengan jeda di bawah lima belas detik [R29]. Model Machine Learning di lapisan ini dipakai untuk menyaring transaksi mencurigakan serta menilai batas risiko pada SpotMe, MyPay, dan Instant Loans berdasarkan riwayat arus kas serta data biro kredit [R8][R7].',
  'Laporan Form S-1 mencatat penurunan kerugian penipuan sebesar 29% sepanjang 2022–Maret 2025, kerugian kredit MyPay di bawah 1,75% (Juli 2024–kuartal I 2025), dan kerugian SpotMe di bawah 0,40% pada 2022–2024 [R8]. Keterbatasannya, sistem deteksi otomatis berisiko memicu pemblokiran keliru bila tidak diimbangi penyelesaian sengketa yang cepat, sebagaimana terlihat pada keluhan penutupan akun 2021 [R49][R50].',

  // 2. ChimeCore (2)
  'Untuk pemrosesan inti, Chime membangun ChimeCore guna menyatukan pencatatan transaksi dan pengelolaan produknya [R16]. Manajemen menyatakan platform ini dirancang guna mempercepat peluncuran fitur dan menekan biaya pemrosesan [R16], meski rincian teknis serta cakupan migrasi tiap modul tidak diungkapkan penuh di laporan publik.',

  // 3. Jade Support, Jade Personal Finance Agent, Amazon Bedrock, & Produktivitas (3..5)
  'Pada layanan nasabah, Chime memisahkan dua fungsi AI bermerek Jade. Jade Support menangani sekitar 70% interaksi dukungan secara otomatis—menaikkan tingkat penyelesaian di atas 40 poin persentase dan menekan biaya layanan hingga 60% [R30][R31]. Sementara itu, Jade Personal Finance Agent (2026) membantu tanya-jawab pengeluaran serta penghentian langganan bagi sebagian pengguna, disertai catatan bahwa sistem dapat keliru dan bukan penasihat pajak, hukum, investasi, maupun pinjaman [R31][R51].',
  'Khusus peringkasan panggilan pelanggan, studi kasus AWS mencatat penggunaan platform AI generatif Amazon Bedrock yang diklaim menghemat lebih dari 250.000 jam kerja per tahun [R28]—penerapan pada kasus tertentu yang tidak berarti seluruh sistem AI Chime dibangun di atas Bedrock. Selain itu, manajemen melaporkan sekitar 84% kode yang dirilis pada Maret 2026 berbantuan AI [R60][R15] serta pemanfaatan AI generatif pada produksi iklan [R32].',
  'Tantangan utama penerapan Jade tetap berada pada kepercayaan pengguna sehingga Chime menjaga opsi beralih ke agen manusia [R30], sekaligus mengaitkan penyesuaian sekitar 10% tenaga kerjanya pada Juli 2026 dengan efisiensi dan pemanfaatan AI [R44][R53].',
];

const DROP_CAP =
  'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]';

export default function TeknologiSection({
  activeArchLayer,
  onActiveArchLayerChange,
}: TeknologiSectionProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const proseNodes = useMemo(
    () => prepareChapterRichArray(TECH_PROSE, true),
    []
  );

  return (
    <section
      id="teknologi"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Teknologi yang Dimanfaatkan dalam{' '}
            <em className="italic font-normal text-[#17594A]">Layanan Chime</em>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.8] text-[#1F1F1F]">
            Bagian ini menelaah fungsi, manfaat, keterbatasan, dan batas bukti sumber dari teknologi yang dipublikasikan Chime.
          </p>

          <div className="mt-8 space-y-8">
            <div>
              <h3
                id="teknologi-aws"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Komputasi Awan, Analitik Streaming, dan{' '}
                <em className="italic font-normal text-[#17594A]">Penilaian Risiko</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p className={DROP_CAP}>
                  <RichNodes nodes={proseNodes[0]} />
                </p>
                <p>
                  <RichNodes nodes={proseNodes[1]} />
                </p>
              </div>
            </div>

            <div>
              <h3
                id="teknologi-chimecore"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Platform Pemrosesan Inti{' '}
                <em className="italic font-normal text-[#17594A]">(ChimeCore)</em>
              </h3>
              <p className="text-[17px] leading-[1.8] text-[#1F1F1F]">
                <RichNodes nodes={proseNodes[2]} />
              </p>
            </div>

            <div>
              <h3
                id="teknologi-jade-ai"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Jade Support, Personal Finance Agent, dan{' '}
                <em className="italic font-normal text-[#17594A]">Amazon Bedrock</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p>
                  <RichNodes nodes={proseNodes[3]} />
                </p>
                <p>
                  <RichNodes nodes={proseNodes[4]} />
                </p>
                <p>
                  <RichNodes nodes={proseNodes[5]} />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ilustrasi Konseptual Alur Transaksi & Arsitektur */}
        <div className="mt-14">
          <div className="max-w-[70ch] mx-auto">
            <h3
              id="cara-kerja"
              className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-3"
            >
              Ilustrasi Alur Layanan dan{' '}
              <em className="italic font-normal text-[#17594A]">
                Pemisahan Jalur Transaksi
              </em>
            </h3>
            <p className="text-[15.5px] leading-[1.75] text-[#595959]">
              Diagram ini merupakan ilustrasi sederhana berdasarkan konsep layanan fintech, bukan dokumentasi arsitektur internal Chime. Jalur pemrosesan dipisahkan antara transaksi kartu melalui jaringan Visa dan transfer antarbank maupun setoran gaji melalui jalur kliring seperti ACH.
            </p>
          </div>

          {/* Alur 5 langkah (interaktif) */}
          <div className="mt-6 editorial-paper p-4 sm:p-8">
            <div className="pb-4 border-b border-[#E6E2DC]">
              <h4 className="font-serif-editorial text-xl font-semibold tracking-tight text-[#1F1F1F]">
                Alur Konseptual Layanan dan Transaksi
              </h4>
              <p className="mt-1 text-xs text-[#595959]">
                Ilustrasi konseptual fintech (bukan dokumentasi internal Chime). Pilih tahap untuk melihat ringkasan proses.
              </p>
            </div>

            <div
              role="region"
              aria-label="Diagram alur konseptual layanan fintech"
              className="mt-5 grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch"
            >
              {FLOW_STEPS.map((step, idx) => {
                const isSelected = idx === activeStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    aria-pressed={isSelected}
                    className="text-left p-4 rounded-[3px] border transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                    style={{
                      backgroundColor: isSelected ? '#17594A' : '#FFFFFF',
                      borderColor: isSelected ? '#17594A' : '#E6E2DC',
                      color: isSelected ? '#FFFFFF' : '#1F1F1F',
                    }}
                  >
                    <div>
                      <span
                        className="text-xs font-semibold uppercase tracking-[0.08em] tabular-nums"
                        style={{ color: isSelected ? '#E6E2DC' : '#17594A' }}
                      >
                        Tahap {step.stepNumber}
                      </span>
                      <p
                        className="mt-2 text-sm font-semibold leading-snug"
                        style={{ color: isSelected ? '#FFFFFF' : '#1F1F1F' }}
                      >
                        {step.title}
                      </p>
                    </div>
                    {idx < FLOW_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden md:block w-4 h-4 mt-4 self-end"
                        style={{ color: isSelected ? '#FFFFFF' : '#595959' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 p-5 bg-white border border-[#E6E2DC] rounded-[3px]">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17594A] tabular-nums">
                Tahap {FLOW_STEPS[activeStepIdx].stepNumber}: {FLOW_STEPS[activeStepIdx].title}
              </p>
              <p className="mt-2 text-[16px] leading-[1.75] text-[#1F1F1F] max-w-[70ch]">
                {renderRich(FLOW_STEPS[activeStepIdx].detail, { autoGlossary: false })}
              </p>
            </div>
          </div>

          {/* 5 Lapisan Arsitektur Konseptual */}
          <div className="mt-8 editorial-box p-4 sm:p-8">
            <div className="flex items-start gap-2.5 pb-4 border-b border-[#E6E2DC]">
              <Layers className="w-5 h-5 text-[#17594A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h4 className="font-serif-editorial text-xl font-semibold tracking-tight text-[#1F1F1F]">
                  Lapisan Konseptual Ekosistem Layanan
                </h4>
                <p className="text-xs sm:text-sm text-[#595959] mt-0.5">
                  Diagram ini merupakan ilustrasi sederhana berdasarkan konsep layanan fintech, bukan dokumentasi arsitektur internal Chime.
                </p>
              </div>
            </div>

            <ol className="mt-5 space-y-2.5">
              {ARCHITECTURE_LAYERS.map((layer, idx) => {
                const isActive = activeArchLayer === idx;
                return (
                  <li key={layer.id}>
                    <button
                      type="button"
                      onMouseEnter={() => onActiveArchLayerChange(idx)}
                      onMouseLeave={() => onActiveArchLayerChange(null)}
                      onFocus={() => onActiveArchLayerChange(idx)}
                      onBlur={() => onActiveArchLayerChange(null)}
                      onClick={() => onActiveArchLayerChange(isActive ? null : idx)}
                      className="w-full text-left p-4 rounded-[3px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                      style={{
                        backgroundColor: isActive ? '#FAF9F7' : '#FFFFFF',
                        borderColor: isActive ? '#17594A' : '#E6E2DC',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[15px] font-semibold text-[#1F1F1F]">
                          <span className="text-xs font-semibold text-[#17594A] mr-2 tabular-nums">
                            0{layer.level}.
                          </span>
                          {layer.name}
                        </span>
                        <span className="text-xs font-medium text-[#17594A]">
                          {layer.owner}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[14px] leading-[1.65] text-[#595959]">
                        {layer.role}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
