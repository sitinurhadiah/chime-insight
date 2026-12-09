import { useEffect, useMemo, useRef, useState } from 'react';
import { prepareChapterRichArray, renderRich, RichNodes } from '../lib/richText';
import EvidenceLink from './EvidenceLink';

interface PembahasanSectionProps {
  reducedMotion: boolean;
}

const PEMBAHASAN_PROSE = [
  // Pendapatan & Struktur Monetisasi (0..3)
  'Rekening bebas biaya bulanan berfungsi sebagai pintu masuk untuk memperluas basis pengguna. Monetisasi Chime bertumpu pada transaksi kartu serta layanan kredit dan transfer di aplikasi, yang pada kuartal III 2026 menghasilkan pendapatan US$718,0 juta atau tumbuh 32% secara tahunan [R5][R6].',
  'Dalam Form 10-Q kuartal III 2026, total pendapatan US$718,0 juta terbagi ke dalam dua pos akuntansi yang berbeda dari istilah interchange fees. Pertama, Payments revenue sebesar US$444,4 juta (61,9%) mencakup pendapatan aktivitas pembayaran—termasuk interchange fees serta komponen lain—sehingga seluruh angka tersebut tidak dapat disamakan sebagai pendapatan interchange semata [R5]; analis Truist memperkirakan porsi debit interchange sekitar 39% dari proyeksi pendapatan 2026 [R54]. Kedua, Platform-related revenue sebesar US$273,6 juta (38,1%) mencakup pendapatan piutang MyPay US$136,4 juta (19,0%), bunga Instant Loans hingga sekitar 36% APR, dan biaya transfer keluar instan sekitar 1,75% [R5][R64][R65].',
  'Manajemen mengeklaim biaya layanan per akunnya sekitar sepertiga bank besar dan seperlima bank regional (klaim perusahaan) [R16]. Rencana akuisisi Central Service Corporation (induk Stride Bank) juga diproyeksikan menghasilkan sinergi bersih di atas US$100 juta per tahun dari penghematan biaya bank sponsor, meski realisasinya masih bergantung pada penyelesaian transaksi dan persetujuan regulator [R9].',
  'Profitabilitas perusahaan tetap perlu dibedakan antara laba operasi dan laba bersih. Pada kuartal III 2026, Chime membukukan operating income sebesar US$34,3 juta (4,8% pendapatan, setelah total beban operasional US$611,7 juta), sedangkan net income GAAP mencapai US$43,7 juta (6,1%) [R5]. Capaian ini menandai tiga kuartal beruntun laba GAAP pada 2026—setelah US$53,5 juta (Q1) dan US$27,9 juta (Q2)—meski perusahaan masih mencatat defisit akumulasi historis US$3,25 miliar serta rugi US$965 juta pada sembilan bulan pertama 2025 akibat beban kompensasi saham saat IPO [R5][R10]. Manajemen juga menyoroti risiko kerugian transaksi dan potensi penyempitan margin [R7].',

  // Pembanding Industri: Dave & Cash App (4..6)
  'Sebagai pembanding di segmen konsumen AS, Chime melaporkan 10,9 juta Active Members pada kuartal III 2026—anggota yang melakukan transaksi perpindahan uang pada bulan kalender terakhir periode—dengan Average Revenue per Active Member (ARPAM) tahunan US$270 [R5][R6]. Di sisi lain, Dave mencatat pendapatan US$197,7 juta, net income US$63,8 juta (margin bersih sekitar 32%), dan 3,15 juta transacting members (biaya akuisisi anggota US$22 dan margin EBITDA disesuaikan 41%) [R17][R61], sedangkan Block melaporkan metrik Cash App berupa gross profit US$2.070 juta (+27%) dengan 60 juta transacting actives (9,4 juta di antaranya primary banking actives) [R18].',
  'Perbandingan antarkompetitor harus berhati-hati karena metrik pelaporannya tidak seragam: revenue Chime dan Dave tidak setara dengan gross profit Cash App, sebagaimana Active Members Chime berbeda definisinya dari transacting members Dave maupun transacting actives Cash App. Menggunakan perhitungan sederhana penulis pada Dave—(US$197,7 juta × 4) ÷ 3,15 juta transacting members—diperoleh rasio sekitar US$251 per anggota yang disetahunkan, sedikit di bawah ARPAM resmi Chime US$270 [R6][R17]. Keterbatasannya, ilustrasi kasar dengan definisi pengguna berbeda ini tidak membuktikan tingkat monetisasi maupun keterlibatan pengguna keduanya setara.',
  'Perbedaan yang lebih jelas tampak pada bauran pendapatan dan beban. Dave memperoleh sekitar 85% pendapatan (US$169,0 juta dari US$197,7 juta) dari biaya fitur uang muka ExtraCash dengan struktur pemasaran lebih ramping [R62], sedangkan Chime bertumpu pada Payments revenue (61,9%) dan menanggung beban Sales and marketing 23,5% dari pendapatan (US$168,5 juta) [R5]. Sementara itu, pertumbuhan Cash App banyak ditopang produk kredit kecil seperti Borrow dengan volume pinjaman konsumen naik 40% menjadi US$19,0 miliar [R18][R63].',
];

const REVENUE_BARS = [
  { year: '2023', value: 1.28, display: 'US$1,28 miliar [R8]', highlight: false },
  { year: '2024', value: 1.67, display: 'US$1,67 miliar [R8]', highlight: false },
  { year: '2025 (hitung kuartalan)', value: 2.19, display: 'sekitar US$2,19 miliar*', highlight: false },
  { year: '2026 (panduan)', value: 2.77, display: 'US$2,76–2,77 miliar [R6]', highlight: true },
];

const DROP_CAP =
  'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]';

export default function PembahasanSection({
  reducedMotion,
}: PembahasanSectionProps) {
  const [barsVisible, setBarsVisible] = useState(reducedMotion);
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (chartRef.current) observer.observe(chartRef.current);

    return () => observer.disconnect();
  }, [reducedMotion]);

  const proseNodes = useMemo(
    () => prepareChapterRichArray(PEMBAHASAN_PROSE, true),
    []
  );

  return (
    <section
      id="pembahasan"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Analisis Kinerja Keuangan dan <em className="italic font-normal text-[#17594A]">Posisi Industri</em>
          </h2>
        </div>

        {/* Strategi Bisnis, Pendapatan & Biaya */}
        <div className="mt-8">
          <div className="max-w-[70ch] mx-auto">
            <h3
              id="sumber-untung"
              className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
            >
              Struktur Pendapatan, Biaya Operasional, dan <em className="italic font-normal text-[#17594A]">Profitabilitas</em>
            </h3>
            <p className={`text-[17px] leading-[1.8] text-[#1F1F1F] ${DROP_CAP}`}>
              <RichNodes nodes={proseNodes[0]} />
            </p>
          </div>

          {/* Tabel 1: Pendapatan dan Biaya Operasional Q3 2026 */}
          <div className="mt-6 editorial-box p-4 sm:p-8 max-w-[760px] mx-auto">
            <div className="pb-4 border-b border-[#E6E2DC] flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-serif-editorial text-lg sm:text-xl font-semibold text-[#1F1F1F]">
                Rincian Pendapatan, Beban Operasional, dan Laba Kuartal III 2026
              </h4>
              <span className="text-xs text-[#595959]">
                Sumber: {renderRich('[R5]', { autoGlossary: false })}
              </span>
            </div>

            <div className="mt-4 overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[360px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E6E2DC] text-xs uppercase tracking-[0.08em] text-[#595959]">
                    <th className="py-2.5 pr-4 font-semibold">Pos Laporan (Form 10-Q)</th>
                    <th className="py-2.5 px-3 font-semibold text-right">US$ juta</th>
                    <th className="py-2.5 pl-3 font-semibold text-right">% Total Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2DC] text-[#1F1F1F] tabular-nums">
                  <tr className="bg-[#FAF9F7]">
                    <td colSpan={3} className="py-2 px-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#17594A]">
                      Bagian 1 — Komponen Pendapatan
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Payments revenue</td>
                    <td className="py-2.5 px-3 text-right font-medium">444,4</td>
                    <td className="py-2.5 pl-3 text-right">61,9%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Platform-related revenue</td>
                    <td className="py-2.5 px-3 text-right font-medium">273,6</td>
                    <td className="py-2.5 pl-3 text-right">38,1%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 pl-4 text-[#595959]">
                      di dalamnya: pendapatan piutang MyPay
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#595959]">136,4</td>
                    <td className="py-2.5 pl-3 text-right text-[#595959]">19,0%</td>
                  </tr>
                  <tr className="font-semibold bg-[#FAF9F7]">
                    <td className="py-2.5 pr-4">Total revenue</td>
                    <td className="py-2.5 px-3 text-right text-[#17594A]">718,0</td>
                    <td className="py-2.5 pl-3 text-right text-[#17594A]">100,0%</td>
                  </tr>

                  <tr className="bg-[#FAF9F7]">
                    <td colSpan={3} className="py-2 px-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#17594A]">
                      Bagian 2 — Laba Kotor, Beban Operasional, dan Laba
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">Gross profit (setelah cost of revenue US$71,9 juta)</td>
                    <td className="py-2.5 px-3 text-right font-medium">646,1</td>
                    <td className="py-2.5 pl-3 text-right">90,0%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Transaction and risk losses</td>
                    <td className="py-2.5 px-3 text-right">115,6</td>
                    <td className="py-2.5 pl-3 text-right">16,1%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Customer support</td>
                    <td className="py-2.5 px-3 text-right">104,8</td>
                    <td className="py-2.5 pl-3 text-right">14,6%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Sales and marketing</td>
                    <td className="py-2.5 px-3 text-right">168,5</td>
                    <td className="py-2.5 pl-3 text-right">23,5%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Technology and development</td>
                    <td className="py-2.5 px-3 text-right">119,4</td>
                    <td className="py-2.5 pl-3 text-right">16,6%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">General and administrative</td>
                    <td className="py-2.5 px-3 text-right">98,7</td>
                    <td className="py-2.5 pl-3 text-right">13,7%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">Depreciation and amortization</td>
                    <td className="py-2.5 px-3 text-right">4,7</td>
                    <td className="py-2.5 pl-3 text-right">0,7%</td>
                  </tr>
                  <tr className="font-semibold bg-[#FAF9F7]">
                    <td className="py-2.5 pr-4">Total operating expenses</td>
                    <td className="py-2.5 px-3 text-right">611,7</td>
                    <td className="py-2.5 pl-3 text-right">85,2%</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">Operating income</td>
                    <td className="py-2.5 px-3 text-right font-medium">34,3</td>
                    <td className="py-2.5 pl-3 text-right">4,8%</td>
                  </tr>
                  <tr className="font-semibold">
                    <td className="py-2.5 pr-4 text-[#17594A]">Net income (GAAP)</td>
                    <td className="py-2.5 px-3 text-right text-[#17594A]">43,7</td>
                    <td className="py-2.5 pl-3 text-right text-[#17594A]">6,1%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-xs text-[#595959] leading-relaxed">
              Catatan: Selisih 0,1 antara gross profit dikurangi total operating expenses (US$646,1 − US$611,7 = US$34,4 juta) dan operating income terlapor (US$34,3 juta) berasal dari pembulatan desimal dalam laporan Form 10-Q. Net income lebih tinggi dari operating income karena pos pendapatan non-operasional bersih [R5].
            </p>

            <div className="mt-3">
              <EvidenceLink
                src="/images/bukti-04-sec-10q-pendapatan.png"
                alt="Kutipan laporan keuangan Form 10-Q kuartal III 2026"
                caption="Kutipan rincian pendapatan dan beban dari laporan Form 10-Q kuartal III 2026 di SEC EDGAR."
                sourceUrl="https://www.sec.gov/Archives/edgar/data/1795586/000179558626000056/chym-20260930.htm"
                inlineParens={false}
              />
            </div>
          </div>

          <div className="mt-6 max-w-[70ch] mx-auto space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
            <p>
              <RichNodes nodes={proseNodes[1]} />
            </p>
            <p>
              <RichNodes nodes={proseNodes[2]} />
            </p>
            <p>
              <RichNodes nodes={proseNodes[3]} />
            </p>
          </div>

          {/* Grafik Pendapatan Tahunan */}
          <div
            ref={chartRef}
            className="mt-8 editorial-box p-5 sm:p-8 max-w-[760px] mx-auto"
          >
            <div className="pb-5 border-b border-[#E6E2DC]">
              <h4 className="font-serif-editorial text-xl font-semibold tracking-tight text-[#1F1F1F]">
                Pendapatan Tahunan Chime (US$ miliar)
              </h4>
              <p className="mt-1 text-xs text-[#595959]">
                Data 2023–2024 bersumber dari Form S-1 [R8]; angka 2026 merupakan panduan manajemen kuartal III [R6].
              </p>
            </div>

            <div
              role="img"
              aria-label="Grafik batang pendapatan tahunan Chime dalam miliar dolar AS dari 2023 hingga panduan 2026"
              className="mt-6 space-y-4"
            >
              {REVENUE_BARS.map((bar) => {
                const pct = (bar.value / 2.85) * 100;
                return (
                  <div
                    key={bar.year}
                    className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4"
                  >
                    <span className="sm:col-span-3 text-sm font-semibold text-[#1F1F1F] tabular-nums">
                      {bar.year}
                    </span>
                    <div className="sm:col-span-5 h-7 bg-[#FAF9F7] border border-[#E6E2DC] rounded-[2px] overflow-hidden p-1">
                      <div
                        className="h-full rounded-[1px] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left"
                        style={{
                          width: `${pct}%`,
                          transform: barsVisible ? 'scaleX(1)' : 'scaleX(0.05)',
                          backgroundColor: bar.highlight ? '#17594A' : '#595959',
                        }}
                      />
                    </div>
                    <span className="sm:col-span-4 text-xs sm:text-sm font-semibold sm:text-right text-[#17594A] tabular-nums">
                      {renderRich(bar.display, { autoGlossary: false })}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 pt-3 border-t border-[#E6E2DC] text-xs text-[#595959] leading-relaxed">
              *Catatan perhitungan penulis untuk 2025: akumulasi pendapatan sembilan bulan pertama 2025 pada Form 10-Q ditambah pendapatan kuartal IV 2025 sebesar US$596 juta menghasilkan sekitar US$2,19 miliar {renderRich('[R5][R11]', { autoGlossary: false })}.
            </p>
          </div>
        </div>

        {/* Posisi di Antara Fintech Sejenis */}
        <div className="mt-14">
          <div className="max-w-[70ch] mx-auto">
            <h3
              id="posisi-sejenis"
              className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
            >
              Posisi di Antara <em className="italic font-normal text-[#17594A]">Fintech Sejenis</em> (Chime, Dave, dan Cash App)
            </h3>
            <p className="text-[17px] leading-[1.8] text-[#1F1F1F]">
              <RichNodes nodes={proseNodes[4]} />
            </p>
          </div>

          {/* Tabel 2: Pembanding */}
          <div className="mt-6 editorial-box p-4 sm:p-8 max-w-[840px] mx-auto">
            <div className="pb-4 border-b border-[#E6E2DC] flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-serif-editorial text-lg sm:text-xl font-semibold text-[#1F1F1F]">
                Ringkasan Metrik Terlapor Kuartal III 2026: Chime, Dave, dan Cash App
              </h4>
              <span className="text-xs text-[#595959]">
                Sumber: {renderRich('[R5][R6][R17][R62][R18]', { autoGlossary: false })}
              </span>
            </div>

            <div className="mt-4 overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[540px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E6E2DC] text-xs uppercase tracking-[0.08em] text-[#595959]">
                    <th className="py-2.5 pr-4 font-semibold">Dimensi Pelaporan</th>
                    <th className="py-2.5 px-3 font-semibold text-[#17594A]">Chime</th>
                    <th className="py-2.5 px-3 font-semibold">Dave</th>
                    <th className="py-2.5 pl-3 font-semibold">Cash App (Block)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2DC] text-[#1F1F1F] tabular-nums align-top">
                  <tr>
                    <td className="py-3 pr-4 font-medium">
                      Metrik hasil utama Q3 2026
                    </td>
                    <td className="py-3 px-3">Total revenue US$718,0 juta (Gross profit US$646,1 juta)</td>
                    <td className="py-3 px-3">Total revenue US$197,7 juta</td>
                    <td className="py-3 pl-3">Gross profit US$2.070 juta (dilaporkan sebagai laba kotor)</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Net income Q3 2026</td>
                    <td className="py-3 px-3">US$43,7 juta (6,1% dari revenue)</td>
                    <td className="py-3 px-3">US$63,8 juta (sekitar 32% dari revenue)</td>
                    <td className="py-3 pl-3 text-[#595959]">
                      Tidak dipisahkan per produk; dilaporkan di tingkat induk Block
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Metrik pengguna aktif (definisi berbeda)</td>
                    <td className="py-3 px-3">10,9 juta Active Members (transaksi perpindahan uang di bulan terakhir)</td>
                    <td className="py-3 px-3">3,15 juta transacting members</td>
                    <td className="py-3 pl-3">
                      60 juta transacting actives (9,4 juta primary banking actives)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Metrik pendapatan per anggota / penopang utama</td>
                    <td className="py-3 px-3">ARPAM resmi US$270; Payments revenue 61,9%, MyPay 19,0%</td>
                    <td className="py-3 px-3">Biaya layanan ExtraCash sekitar 85% pendapatan</td>
                    <td className="py-3 pl-3">Volume kredit Borrow dan produk komersial</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-xs text-[#595959] leading-relaxed">
              Peringatan perbandingan: definisi pengguna aktif, pelaporan revenue vs gross profit, serta cakupan produk tiap perusahaan tidak setara. Tabel di atas merangkum angka sesuai istilah resmi masing-masing emiten.
            </p>
          </div>

          <div className="mt-6 max-w-[70ch] mx-auto space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
            <p>
              <RichNodes nodes={proseNodes[5]} />
            </p>
            <p>
              <RichNodes nodes={proseNodes[6]} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
