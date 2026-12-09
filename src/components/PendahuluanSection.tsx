import { useMemo } from 'react';
import { prepareChapterRichTexts, RichNodes } from '../lib/richText';

const CHAPTER_TEXTS = {
  p1: 'Layanan keuangan kini banyak diakses langsung dari aplikasi ponsel tanpa kantor cabang fisik. Kajian ini menelaah Chime Financial di Amerika Serikat sebagai contoh perusahaan fintech yang menghadirkan rekening harian digital melalui kerja sama dengan bank mitra berlisensi [R5][R8].',
  p2: 'Di pasar konsumen AS, Chime melaporkan 10,9 juta Active Members pada kuartal III 2026 [R5][R6], bersaing dengan aplikasi seperti Dave dan Cash App yang memakai definisi pengguna aktif berbeda [R17][R18]. Daya tariknya bertumpu pada rekening tanpa biaya bulanan, fasilitas overdraft bersyarat SpotMe, serta kredit kecil MyPay [R5][R64][R65].',
  p3: 'Rentang 2022–2026 dipilih karena memperlihatkan capaian bisnis sekaligus tekanan operasionalnya: Chime melantai di Nasdaq pada Juni 2025, mencatat laba bersih GAAP pada 2026, menerapkan AI, dan menyepakati rencana akuisisi induk bank mitranya [R42][R5][R9], tetapi juga menghadapi sanksi regulator, koreksi valuasi, dua gelombang PHK, serta gugatan terkait vendor pihak ketiga [R19][R48][R35][R36][R44].',
  rumusan:
    'Kajian ini menjawab lima pertanyaan pokok: bagaimana posisi kemitraan bank dan izinnya; bagaimana struktur pendapatan, biaya, dan posisinya dibanding fintech sejenis; teknologi apa yang dipakai beserta manfaat dan risikonya; apa capaian dan persoalan regulasinya; serta indikator apa yang relevan untuk menilai perlindungan konsumen.',
  metode:
    'Tujuan kajian adalah menyajikan telaah yang objektif dengan cakupan kasus Chime Financial di Amerika Serikat sepanjang 2022–2026. Metode yang digunakan berupa studi kasus kualitatif berbasis dokumen sekunder—terdiri atas pelaporan resmi SEC, tindakan penegakan regulator, literatur akademik, dan laporan media industri—dengan memisahkan secara tegas antara fakta terverifikasi, klaim perusahaan, dan analisis penulis.',
};

const DROP_CAP =
  'first-letter:font-serif-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.9] first-letter:text-[#17594A]';

export default function PendahuluanSection() {
  const rich = useMemo(() => prepareChapterRichTexts(CHAPTER_TEXTS, true), []);

  return (
    <section
      id="pendahuluan"
      className="py-12 sm:py-20 px-4 sm:px-6 border-b border-[#E6E2DC] bg-white"
    >
      <div className="mx-auto max-w-[960px]">
        <div className="max-w-[70ch] mx-auto">
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-[#1F1F1F]">
            Pendahuluan
          </h2>

          <div className="mt-8 space-y-10">
            <div>
              <h3
                id="latar-belakang"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Latar <em className="italic font-normal text-[#17594A]">Belakang</em>
              </h3>
              <div className="space-y-5 text-[17px] leading-[1.8] text-[#1F1F1F]">
                <p className={DROP_CAP}>
                  <RichNodes nodes={rich.p1} />
                </p>
                <p>
                  <RichNodes nodes={rich.p2} />
                </p>
                <p>
                  <RichNodes nodes={rich.p3} />
                </p>
              </div>
            </div>

            <div>
              <h3
                id="rumusan-masalah"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Fokus <em className="italic font-normal text-[#17594A]">Pertanyaan Kajian</em>
              </h3>
              <p className="text-[17px] leading-[1.8] text-[#1F1F1F]">
                <RichNodes nodes={rich.rumusan} />
              </p>
            </div>

            <div>
              <h3
                id="tujuan-metode"
                className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#1F1F1F] mb-4"
              >
                Tujuan, Ruang Lingkup, dan{' '}
                <em className="italic font-normal text-[#17594A]">Metode</em>
              </h3>
              <p className="text-[17px] leading-[1.8] text-[#1F1F1F]">
                <RichNodes nodes={rich.metode} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
