import { useMemo } from 'react';
import { TIMELINE_ITEMS } from '../data/caseStudyData';
import { prepareChapterRichArray, RichNodes } from '../lib/richText';
import EvidenceLink from './EvidenceLink';

const TEORI_PARAGRAPHS = [
  // Profil & Pembagian Peran (0..1)
  'Chime Financial, Inc. didirikan di Delaware pada 2012 dengan kantor pusat di San Francisco oleh Chris Britt dan Ryan King, lalu meluncurkan aplikasinya ke publik pada 15 April 2014 [R5][R8]',
  'Chime bukanlah bank berizin, melainkan perusahaan teknologi yang membangun antarmuka aplikasi, pengelolaan pengalaman pengguna, layanan dukungan, serta pemodelan risiko. Sementara itu, pembukaan rekening resmi, penyimpanan dana, dan kewajiban izin perbankan dijalankan oleh bank mitra berlisensi anggota FDIC, yakni The Bancorp Bank, N.A. dan Stride Bank, N.A. [R8].',

  // Layanan Utama & Segmen Pasar (2..5)
  'Produk inti Chime meliputi rekening transaksi (checking) tanpa biaya bulanan dan tanpa saldo minimum dengan kartu debit Visa, rekening tabungan, serta kartu kredit berjaminan (secured credit card) bernama Credit Builder atau Chime Card yang memakai dana setoran sebagai batas belanja untuk membantu pengguna membangun riwayat kredit [R8][R33][R64]. Perusahaan juga menawarkan pinjaman cicilan jangka pendek Instant Loans dengan APR hingga sekitar 36% [R65] serta tingkat keanggotaan Chime+ (Maret 2025) dan Chime Prime (April 2026) bagi penerima setoran gaji memenuhi syarat [R14].',
  'Dua fitur likuiditas yang paling dikenal memiliki syarat kelayakan khusus sehingga tidak seluruh pengguna memperoleh limit yang sama. Pertama, SpotMe merupakan fasilitas overdraft tanpa biaya bagi anggota yang memenuhi persyaratan tertentu, termasuk qualifying direct deposit; batas awal dapat dimulai dari US$20 dan meningkat sesuai kelayakan, baik melalui skema SpotMe on Debit (untuk transaksi kartu debit) maupun SpotMe on Credit (untuk transaksi kartu berjaminan sesuai ketentuan) [R5][R8].',
  'Kedua, MyPay merupakan fasilitas kredit—bukan sekadar fitur pencairan gaji lebih awal—dengan batas kredit US$20 hingga US$1.000 bergantung pada kelayakan masing-masing anggota dan ketentuan yang berlaku [R5]. Pengiriman dana standar tersedia tanpa biaya dalam waktu hingga 24 jam, sedangkan pencairan instan dikenai biaya 3% dengan batas minimum US$2 dan maksimum US$5 [R5][R65].',
  'Dalam dokumen Form S-1, Chime menyatakan menyasar rumah tangga berpenghasilan hingga US$100.000 per tahun yang diperkirakan mencakup sekitar 75% rumah tangga AS, dengan taksiran peluang pendapatan tahunan sekitar US$86 miliar hingga US$426 miliar bila menjangkau segmen berpenghasilan hingga US$200.000 (klaim perusahaan) [R46][R47][R8].',

  // Status Izin, Pengawasan, dan FDIC Pass-Through (6..8)
  'Dari sisi hukum penyimpanan dana, Federal Deposit Insurance Corporation (FDIC) menjamin simpanan di bank yang menjadi anggota FDIC—bukan menjamin perusahaan fintech secara langsung [R21][R22]. Lembaga ini berbeda sama sekali dengan FCC yang membidangi telekomunikasi. Kepesertaan bank mitra Chime dapat diverifikasi melalui basis data publik FDIC BankFind dengan nomor sertifikat 35444 untuk The Bancorp Bank dan 4091 untuk Stride Bank [R23], serta pengungkapan resmi di SEC EDGAR [R5][R8].',
  'Dana nasabah di bank mitra dapat memperoleh pass-through deposit insurance hingga batas umum US$250.000 per deposan, per bank yang diasuransikan, per kategori kepemilikan, sepanjang syarat kepemilikan, pengungkapan, dan pencatatan terpenuhi [R21][R22]. Perlindungan ini menanggung kegagalan bank mitra, bukan risiko operasional fintech—seperti pelajaran kasus perusahaan lain bernama Synapse pada 2024 ketika kekacauan pencatatan perantara menghambat akses dana pengguna [R66][R24].',
  'Sebagai emiten di Nasdaq, Chime diawasi kewajiban pelaporan SEC [R5], sementara perlindungan konsumennya berada dalam jangkauan CFPB dan regulator negara bagian seperti DFPI California [R19][R48].',

  // Bank Mitra dan Akuisisi CSC / Stride (9..11)
  'The Bancorp Bank, N.A. merupakan mitra jangka panjang yang memperpanjang kontraknya pada 2023 [R13]; ketergantungan pasar terlihat saat kabar rencana akuisisi bank lain oleh Chime sempat menurunkan saham The Bancorp lebih dari 20% dalam sehari [R56].',
  'Mitra kedua, Stride Bank, N.A. di Enid, Oklahoma (berdiri 1913, aset sekitar US$5,4 miliar) menjadi bagian dari kesepakatan 8 September 2026 ketika Chime mengumumkan rencana akuisisi induknya, Central Service Corporation (CSC), senilai sekitar US$590 juta tunai [R9][R45][R54].',
  'Jika disetujui regulator terkait—termasuk OCC dan Federal Reserve—dengan target paruh pertama 2027, CSC direncanakan menjadi anak perusahaan penuh Chime dan Stride Bank berubah nama menjadi Chime Bank, N.A. [R9]. Karena transaksi belum selesai, Chime belum berstatus bank holding company; bila rampung kelak, langkah ini berpotensi mengurangi sebagian ketergantungan pada bank sponsor [R9][R54].',

  // Strategi & Digitalisasi Layanan Keuangan (12..15)
  'Lynn dkk. mencatat evolusi teknologi keuangan sejak dekade 1950-an hingga era komputasi awan, AI, dan Machine Learning; dalam buku yang sama, Aziz dan Dowling mengingatkan risiko model "kotak hitam" (black box) pada penilaian risiko kredit ketika alasan keputusan sulit dijelaskan [R1].',
  'Meier dkk. menguraikan bagaimana digitalisasi memecah rantai nilai perbankan sehingga fintech dapat bermitra dengan bank berizin [R2]. Dalam ekosistem ini dikenal konsep Banking as a Service (BaaS) serta gagasan seperti embedded finance dan open banking [R2]; Chime sendiri beroperasi melalui kemitraan bank tanpa bukti cukup bahwa seluruh modelnya menerapkan konsep open banking atau embedded finance secara penuh.',
  'Survei Carbó-Valverde dkk. terhadap 2.100 nasabah di Spanyol menemukan bahwa investasi teknologi meningkatkan persepsi inovasi dan kepuasan, sedangkan pengurangan cabang (de-branching) tidak menurunkan kepuasan rata-rata—kecuali bagi pengguna berliterasi digital rendah yang tetap butuh pendampingan [R3].',
  'Sementara itu, studi Shanti dkk. atas tujuh bank di Indonesia (2016–2023) menunjukkan kurva efisiensi berbentuk huruf U: profitabilitas sempat tertekan biaya teknologi sebelum membaik setelah sekitar lima belas bulan [R4]. Karena studi ini meneliti bank berizin, konteksnya bersifat pembanding tidak langsung atas fase investasi awal Chime.',

  // Pengantar Garis Waktu (16)
  'Perkembangan utama Chime dari pendirian pada 2012 hingga pengumuman kesepakatan akuisisi CSC/Stride Bank pada 2026 dirangkum pada linimasa berikut.',
];

const CHIME_P1_TAIL =
  '. Pembagian peran ini membuat seluruh pengalaman harian terasa berada di satu aplikasi meski rekening hukumnya berada pada bank mitra.';

const DROP_CAP =
  'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]';

export default function TeoriSection() {
  const { paragraphNodes, tailNodes, timelineNodes } = useMemo(() => {
    const allTexts = [
      ...TEORI_PARAGRAPHS,
      CHIME_P1_TAIL,
      ...TIMELINE_ITEMS.map((item) => item.description),
    ];
    const prepared = prepareChapterRichArray(allTexts, true);
    const pLen = TEORI_PARAGRAPHS.length;
    return {
      paragraphNodes: prepared.slice(0, pLen),
      tailNodes: prepared[pLen],
      timelineNodes: prepared.slice(pLen + 1),
    };
  }, []);

  return (
    <section
      id="teori"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-[#FAF9F7]"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Profil Chime Financial dan{' '}
            <em className="italic font-normal text-[#17594A]">
              Strategi Digitalisasi
            </em>{' '}
            Layanan Keuangan
          </h2>

          {/* Profil Perusahaan & Layanan */}
          <div className="mt-8 space-y-9">
            <div>
              <h3
                id="profil-chime"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Profil Chime Financial dan{' '}
                <em className="italic font-normal text-[#17594A]">Pembagian Peran</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p className={DROP_CAP}>
                  <RichNodes nodes={paragraphNodes[0]} />
                  <EvidenceLink
                    src="/images/bukti-01-chime-bukan-bank.png"
                    alt="Tangkapan layar pengungkapan Chime bahwa layanan rekening disediakan bank mitra"
                    caption="Pengungkapan resmi Chime bahwa layanan rekening disediakan oleh bank mitra anggota FDIC."
                    sourceUrl="https://www.sec.gov/Archives/edgar/data/1795586/000162828025025059/chimefinancialinc-sx1wq1da.htm"
                  />
                  <RichNodes nodes={tailNodes} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[1]} />
                </p>
              </div>
            </div>

            <div>
              <h3
                id="produk-pasar"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Layanan Utama dan{' '}
                <em className="italic font-normal text-[#17594A]">Segmen Pasar</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p>
                  <RichNodes nodes={paragraphNodes[2]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[3]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[4]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[5]} />
                </p>
              </div>
            </div>

            <div>
              <h3
                id="izin-pengawasan"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Status Izin, Pengawasan, dan{' '}
                <em className="italic font-normal text-[#17594A]">Jaminan FDIC</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p>
                  <RichNodes nodes={paragraphNodes[6]} />
                  <EvidenceLink
                    src="/images/bukti-02-fdic-bancorp.png"
                    alt="Bukti data FDIC BankFind untuk The Bancorp Bank"
                    caption="Catatan FDIC BankFind untuk The Bancorp Bank, N.A. (sertifikat 35444)."
                    sourceUrl="https://banks.data.fdic.gov/bankfind-suite/bankfind"
                    label="lihat bukti The Bancorp Bank"
                  />
                  <EvidenceLink
                    src="/images/bukti-03-fdic-stride.png"
                    alt="Bukti data FDIC BankFind untuk Stride Bank"
                    caption="Catatan FDIC BankFind untuk Stride Bank, N.A. (sertifikat 4091)."
                    sourceUrl="https://banks.data.fdic.gov/bankfind-suite/bankfind"
                    label="lihat bukti Stride Bank"
                  />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[7]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[8]} />
                </p>
              </div>
            </div>

            <div>
              <h3
                id="stride-bank"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Bank Mitra dan Rencana Akuisisi{' '}
                <em className="italic font-normal text-[#17594A]">Central Service Corporation</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p>
                  <RichNodes nodes={paragraphNodes[9]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[10]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[11]} />
                  <EvidenceLink
                    src="/images/bukti-06-stride-8k.png"
                    alt="Kutipan dokumen Form 8-K akuisisi CSC/Stride Bank"
                    caption="Pengungkapan SEC Form 8-K mengenai kesepakatan akuisisi Central Service Corporation (induk Stride Bank) oleh Chime."
                    sourceUrl="https://www.sec.gov/Archives/edgar/data/0001795586/000119312526385383/d948605dex991.htm"
                  />
                </p>
              </div>
            </div>

            {/* Strategi & Digitalisasi Layanan Keuangan */}
            <div>
              <h3
                id="digitalisasi-kemitraan"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Digitalisasi Layanan Keuangan dan{' '}
                <em className="italic font-normal text-[#17594A]">Model Kemitraan Bank</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p>
                  <RichNodes nodes={paragraphNodes[12]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[13]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[14]} />
                </p>
                <p>
                  <RichNodes nodes={paragraphNodes[15]} />
                </p>
              </div>
            </div>

            {/* Jejak Sejarah */}
            <div>
              <h3
                id="garis-waktu"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-3"
              >
                Jejak Sejarah Chime (2012–2026)
              </h3>
              <p className="text-[17px] leading-[1.8] text-[#1F1F1F] mb-6">
                <RichNodes nodes={paragraphNodes[16]} />
              </p>

              <div className="bg-white border border-[#E6E2DC] rounded-[3px] p-5 sm:p-8">
                <ol className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[#E6E2DC]">
                  {TIMELINE_ITEMS.map((item, idx) => (
                    <li key={item.year} className="relative pl-7 sm:pl-8">
                      <span
                        aria-hidden="true"
                        className="absolute left-[2px] top-1.5 w-[11px] h-[11px] rounded-[2px] bg-[#17594A]"
                      />
                      <div className="pb-5 border-b border-[#E6E2DC] last:border-b-0 last:pb-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#17594A] tabular-nums">
                          {item.label}
                        </p>
                        <p className="mt-1.5 text-[16px] leading-[1.75] text-[#1F1F1F]">
                          <RichNodes nodes={timelineNodes[idx]} />
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
