export interface ArticleMeta {
  publishedISO: string;
  publishedLabel: string;
}

export const ARTICLE_META: ArticleMeta = {
  publishedISO: '2026-12-09',
  publishedLabel: '9 Desember 2026',
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Pendahuluan', href: '#pendahuluan' },
  { label: 'Profil & Strategi', href: '#teori' },
  { label: 'Teknologi', href: '#teknologi' },
  { label: 'Kinerja', href: '#pembahasan' },
  { label: 'Capaian & Risiko', href: '#keberhasilan-permasalahan' },
  { label: 'Opini', href: '#opini' },
  { label: 'Kesimpulan', href: '#kesimpulan' },
];

export const TOC_LINKS: NavLinkItem[] = [
  ...NAV_LINKS,
  { label: 'Daftar Pustaka', href: '#referensi' },
];

export interface StatItem {
  id: string;
  numericTarget: number;
  prefix: string;
  suffix: string;
  decimals: number;
  displayFallback: string;
  label: string;
  refId: number;
}

export const STATS_ITEMS: StatItem[] = [
  {
    id: 'founded',
    numericTarget: 2012,
    prefix: '',
    suffix: '',
    decimals: 0,
    displayFallback: '2012',
    label: 'Tahun berdiri',
    refId: 5,
  },
  {
    id: 'members',
    numericTarget: 10.9,
    prefix: '',
    suffix: ' juta',
    decimals: 1,
    displayFallback: '10,9 juta',
    label: 'Active Members, Q3 2026',
    refId: 6,
  },
  {
    id: 'revenue',
    numericTarget: 718,
    prefix: 'US$',
    suffix: ' juta',
    decimals: 0,
    displayFallback: 'US$718 juta',
    label: 'Pendapatan Q3 2026, naik 32%',
    refId: 6,
  },
  {
    id: 'gaap',
    numericTarget: 3,
    prefix: '',
    suffix: ' kuartal',
    decimals: 0,
    displayFallback: '3 kuartal',
    label: 'Laba bersih GAAP berturut-turut, Q1-Q3 2026',
    refId: 5,
  },
];

export interface TimelineItem {
  year: string;
  label: string;
  description: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: '2012',
    label: '2012',
    description:
      'Chris Britt dan Ryan King mendirikan Chime sebagai alternatif layanan keuangan tradisional [R8].',
  },
  {
    year: '2014',
    label: '15 April 2014',
    description:
      'Aplikasi diluncurkan ke publik tanpa biaya bulanan dan tanpa saldo minimum.',
  },
  {
    year: '2015',
    label: '2015',
    description: 'Fitur Pay Anyone diluncurkan untuk berkirim uang tanpa biaya.',
  },
  {
    year: '2019',
    label: '2019',
    description:
      'SpotMe (fasilitas overdraft tanpa biaya bagi anggota memenuhi syarat) diperkenalkan; valuasi perusahaan dilaporkan sekitar US$5,8 miliar.',
  },
  {
    year: '2020',
    label: '2020',
    description:
      'Kartu kredit berjaminan Credit Builder diluncurkan bersama Stride Bank [R33], dengan valuasi mencapai sekitar US$14,5 miliar [R37].',
  },
  {
    year: '2021',
    label: '2021',
    description:
      'Putaran pendanaan Seri G sebesar US$750 juta dipimpin Sequoia Capital Global Equities dengan valuasi sekitar US$25 miliar [R36].',
  },
  {
    year: '2022',
    label: 'November 2022',
    description:
      'Rencana IPO ditunda dan sekitar 160 karyawan (12% tenaga kerja) diberhentikan [R35].',
  },
  {
    year: '2023',
    label: '2023',
    description:
      'Kemitraan dengan The Bancorp Bank diperpanjang [R13]; pendapatan tercatat sekitar US$1,28 miliar dengan rugi bersih US$203 juta [R8].',
  },
  {
    year: '2024-reg',
    label: 'Februari & Mei 2024',
    description:
      'DFPI California menjatuhkan denda US$2,5 juta pada Februari [R48]; pada Mei CFPB menetapkan civil penalty US$3,25 juta dan kewajiban consumer redress minimal US$1,3 juta [R19].',
  },
  {
    year: '2024-mypay',
    label: 'Mei & Tahun 2024',
    description:
      'Fasilitas kredit MyPay diumumkan pada Mei [R40]; sepanjang 2024 total pendapatan mencapai sekitar US$1,67 miliar [R8].',
  },
  {
    year: '2025-chime-plus',
    label: '31 Maret 2025',
    description: 'Tingkat keanggotaan Chime+ diluncurkan bagi penerima setoran gaji memenuhi syarat [R14].',
  },
  {
    year: '2025-ipo',
    label: '12 Juni 2025',
    description:
      'IPO di Nasdaq dengan kode saham CHYM pada harga US$27 per saham, naik lebih dari 37% pada hari pertama perdagangan [R42].',
  },
  {
    year: '2026-feb',
    label: '25 Februari 2026',
    description:
      'Hasil kuartal IV/FY2025 dan panduan pendapatan 2026 di atas perkiraan pasar memicu kenaikan harga saham [R43].',
  },
  {
    year: '2026-apr-1',
    label: '1 April 2026',
    description:
      'Terjadi gangguan layanan yang disusul tiga gugatan class action berisi klaim peretasan; ketiga gugatan tersebut kemudian dicabut sukarela pada Mei–Juni 2026 [R57][R59][R27].',
  },
  {
    year: '2026-apr-2',
    label: '2 April 2026',
    description:
      'Chime Prime diluncurkan untuk anggota dengan setoran gaji memenuhi syarat minimal US$3.000 dalam 34 hari [R14].',
  },
  {
    year: '2026-may',
    label: '6 Mei 2026',
    description:
      'Laporan kuartal I mencatat total pendapatan US$647 juta dan net income US$53,5 juta [R10][R5].',
  },
  {
    year: '2026-jul',
    label: '31 Juli 2026',
    description:
      'Chime mengaitkan pemangkasan sekitar 150 orang (sekitar 10% dari ~1.500 karyawan) dengan upaya efisiensi dan pemanfaatan teknologi AI [R44][R53]. Pelacak pihak ketiga mencatat angka sekitar 1.519 staf dan 135 pekerja San Francisco berdasarkan pemberitahuan WARN Act yang belum dikonfirmasi dokumen SEC [R69].',
  },
  {
    year: '2026-sep',
    label: '8 September 2026',
    description:
      'Chime mengumumkan kesepakatan mengakuisisi Central Service Corporation (CSC), perusahaan induk Stride Bank, N.A., senilai sekitar US$590 juta tunai [R9][R54].',
  },
  {
    year: '2026-nov',
    label: '4 November 2026',
    description:
      'Laporan kuartal III mencatat total pendapatan US$718,0 juta dan 10,9 juta Active Members, dengan target penyelesaian akuisisi CSC/Stride Bank pada paruh pertama 2027 menunggu persetujuan OCC dan Federal Reserve [R6][R9].',
  },
];

export interface FlowStep {
  id: string;
  stepNumber: number;
  title: string;
  shortDesc: string;
  detail: string;
}

export const FLOW_STEPS: FlowStep[] = [
  {
    id: 'daftar',
    stepNumber: 1,
    title: 'Daftar lewat aplikasi',
    shortDesc: 'Pembukaan akun dimulai dari ponsel.',
    detail:
      'Calon anggota berusia minimal 18 tahun mengunduh aplikasi Chime dan mengisi data identitas seperti Social Security Number (SSN), surel, dan alamat di Amerika Serikat [R64].',
  },
  {
    id: 'ekyc',
    stepNumber: 2,
    title: 'Verifikasi identitas & kelayakan',
    shortDesc: 'Pemeriksaan identitas secara elektronik.',
    detail:
      'Dalam alur umum layanan fintech, sistem melakukan verifikasi identitas elektronik (e-KYC) dan penyaringan risiko sebelum akun diaktifkan (alur teknis internal spesifik tidak dipublikasikan rinci oleh Chime).',
  },
  {
    id: 'rekening',
    stepNumber: 3,
    title: 'Bank mitra menerbitkan rekening',
    shortDesc: 'The Bancorp Bank atau Stride Bank sebagai penerbit.',
    detail:
      'Bank mitra berlisensi anggota FDIC (The Bancorp Bank, N.A. atau Stride Bank, N.A.) menerbitkan rekening resmi dan menyimpan dana sesuai pembagian peran kemitraan [R8].',
  },
  {
    id: 'transaksi',
    stepNumber: 4,
    title: 'Pemrosesan transaksi sesuai jalur',
    shortDesc: 'Kartu lewat Visa; transfer bank lewat jalur kliring.',
    detail:
      'Saat kartu debit/kredit digunakan, otorisasi transaksi berjalan melalui jaringan kartu Visa bersama sistem Chime dan bank mitra. Sebaliknya, transfer antarbank dan setoran gaji diproses melalui jalur kliring perbankan seperti ACH, bukan lewat jaringan Visa.',
  },
  {
    id: 'notifikasi',
    stepNumber: 5,
    title: 'Pembaruan saldo & notifikasi',
    shortDesc: 'Aplikasi menampilkan ringkasan transaksi.',
    detail:
      'Setelah transaksi tercatat pada sistem, aplikasi memperbarui tampilan saldo serta mengirimkan notifikasi kepada pengguna.',
  },
];

export interface ArchitectureLayer {
  id: string;
  level: number;
  name: string;
  role: string;
  owner: string;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'antarmuka',
    level: 1,
    name: 'Antarmuka (aplikasi)',
    role: 'Menyajikan tampilan saldo, kartu, notifikasi, dan interaksi harian pengguna.',
    owner: 'Chime Financial',
  },
  {
    id: 'logika',
    level: 2,
    name: 'Logika bisnis',
    role: 'Mengatur aturan produk seperti SpotMe, Credit Builder, MyPay, dan penilaian risiko di atas ChimeCore.',
    owner: 'Chime Financial',
  },
  {
    id: 'integrasi',
    level: 3,
    name: 'Integrasi (API)',
    role: 'Menghubungkan aplikasi Chime dengan sistem inti bank mitra secara terstruktur.',
    owner: 'Lapisan penghubung',
  },
  {
    id: 'infrastruktur',
    level: 4,
    name: 'Infrastruktur bank (bank mitra)',
    role: 'Mengelola penerbitan rekening resmi, penyimpanan dana, dan kepatuhan regulasi FDIC.',
    owner: 'The Bancorp Bank & Stride Bank',
  },
  {
    id: 'jaringan',
    level: 5,
    name: 'Jaringan pembayaran dan kliring',
    role: 'Menyalurkan otorisasi dan penyelesaian transaksi kartu melalui jaringan Visa serta transfer antarbank dan setoran gaji melalui jalur kliring seperti ACH.',
    owner: 'Jaringan Visa & sistem kliring ACH',
  },
];

export interface CaseHighlightItem {
  id: string;
  anchorId: string;
  code: string;
  period: string;
  title: string;
  description: string;
  lesson?: string;
  evidence?: {
    src: string;
    alt: string;
    caption: string;
    sourceUrl: string;
  };
}

export const SUCCESS_HIGHLIGHTS: CaseHighlightItem[] = [
  {
    id: 'aws-fraud',
    anchorId: 'kasus-s1',
    code: 'S1',
    period: '2022–2025',
    title: 'Infrastruktur awan dan deteksi penipuan berbasis analitik streaming',
    description:
      'Melalui publikasi studi kasus bersama AWS, Chime memproses lebih dari satu juta peristiwa transaksi per detik dengan jeda di bawah lima belas detik menggunakan analitik streaming [R29]. Model Machine Learning di lapisan risiko tersebut dilaporkan ikut berkontribusi menurunkan kerugian penipuan hingga 29% pada periode 2022–Maret 2025 (berdasarkan data perusahaan di Form S-1) [R8].',
    lesson:
      'Pelajaran: pemanfaatan Machine Learning memberikan dampak paling terukur ketika diarahkan pada pencegahan penipuan dan pengendalian risiko kredit.',
  },
  {
    id: 'ai-jade',
    anchorId: 'kasus-s2',
    code: 'S2',
    period: '2025–2026',
    title: 'Otomatisasi layanan pelanggan melalui Jade Support dan Amazon Bedrock',
    description:
      'Chime menerapkan Jade Support untuk melayani sekitar 70% interaksi pelanggan secara otomatis—dilaporkan menaikkan tingkat penyelesaian masalah lebih dari 40 poin persentase dan menekan biaya layanan hingga 60%, dengan jalur alih ke agen manusia tetap tersedia [R30][R31]. Pada kasus penggunaan spesifik peringkasan panggilan layanan pelanggan, Chime memanfaatkan Amazon Bedrock dan mengklaim penghematan lebih dari 250.000 jam kerja per tahun [R28], sementara tim pemasaran juga memakai AI generatif untuk produksi iklan [R32].',
    lesson:
      'Pelajaran: efisiensi layanan otomatis lebih diterima apabila jalur eskalasi ke staf manusia tetap dibuka [R30].',
  },
  {
    id: 'mypay-bancorp',
    anchorId: 'kasus-s3',
    code: 'S3',
    period: '2023–2026',
    title: 'Ekspansi produk kredit kecil dan jenjang keanggotaan',
    description:
      'Setelah memperpanjang kemitraan dengan The Bancorp Bank pada 2023 [R13], Chime meluncurkan fasilitas kredit MyPay pada Mei 2024 [R40] serta jenjang keanggotaan Chime+ (2025) dan Chime Prime (2026) untuk mendorong aktivitas setoran gaji [R14]. Dalam rilis resminya, Chime mengklaim pencapaian pembukaan rekening baru teratas di pasarnya (klaim pemasaran perusahaan) [R11][R14], melanjutkan fondasi kartu kredit berjaminan Credit Builder sejak 2020 [R33] dan ekspansi awal pascapendanaan 2017 [R34][R37][R38].',
    lesson:
      'Pelajaran: layanan rekening tanpa biaya bulanan sangat bergantung pada frekuensi transaksi dan pemanfaatan produk kredit pendamping agar menghasilkan pendapatan.',
  },
  {
    id: 'ipo-nasdaq',
    anchorId: 'kasus-s4',
    code: 'S4',
    period: '2025–2026',
    title: 'Pencatatan saham di Nasdaq dan capaian profitabilitas GAAP 2026',
    description:
      'Penawaran saham perdana pada 12 Juni 2025 di harga US$27 per saham menguat lebih dari 37% pada hari pertama perdagangan, dengan nilai penawaran sekitar US$864 juta—sementara laporan lain mencatat total nilai penawaran sekitar US$993,6 juta (termasuk opsi penjatahan tambahan) dan penerimaan bersih sekitar US$700 juta [R42][R41][R12]. Pada 2026, Chime mencatatkan net income GAAP beruntun pada kuartal I–III (US$53,5 juta; US$27,9 juta; dan US$43,7 juta) dengan panduan pendapatan 2026 di atas perkiraan awal pasar [R10][R5][R43].',
    lesson:
      'Pelajaran: peralihan dari fase ekspansi berbiaya tinggi menuju profitabilitas GAAP membutuhkan skala pendapatan dan pengendalian beban yang konsisten.',
  },
  {
    id: 'stride-acquisition',
    anchorId: 'kasus-s5',
    code: 'S5',
    period: '8 September 2026',
    title: 'Kesepakatan rencana akuisisi Central Service Corporation (induk Stride Bank)',
    description:
      'Chime mengumumkan kesepakatan akuisisi Central Service Corporation (CSC), perusahaan induk Stride Bank, N.A., senilai sekitar US$590 juta tunai [R9][R45][R54]. Jika disetujui oleh regulator (termasuk OCC dan Federal Reserve) dengan target penyelesaian paruh pertama 2027, CSC direncanakan menjadi anak perusahaan penuh Chime disertai rencana perubahan nama Stride Bank menjadi Chime Bank, N.A., yang berpotensi mengubah struktur kemitraan dan mengurangi sebagian ketergantungan pada bank sponsor [R9].',
    lesson:
      'Pelajaran: perusahaan fintech berskala besar kerap mempertimbangkan kepemilikan entitas bank berlisensi untuk meningkatkan kendali produk dan struktur biaya, meski tetap bergantung pada izin regulator.',
  },
];

export const FAILURE_CASES: CaseHighlightItem[] = [
  {
    id: 'phk-2022',
    anchorId: 'kasus-f1',
    code: 'F1',
    period: 'November 2022',
    title: 'Gelombang PHK pertama dan penundaan IPO',
    description:
      'Pada November 2022 Chime memberhentikan sekitar 160 karyawan (12% tenaga kerja) dan menunda rencana penawaran saham perdana di tengah pengetatan kondisi pasar pendanaan teknologi [R35].',
    lesson:
      'Pelajaran: ekspansi cepat perusahaan fintech tetap sensitif terhadap perubahan iklim pendanaan.',
  },
  {
    id: 'penutupan-akun-2021',
    anchorId: 'kasus-f2',
    code: 'F2',
    period: '2021',
    title: 'Penutupan akun mendadak dan keluhan dana tertahan',
    description:
      'Investigasi ProPublica pada 2021 melaporkan sejumlah akun pengguna ditutup mendadak disertai keterlambatan pengembalian saldo, dengan 920 keluhan tercatat di CFPB sejak April 2020; Chime menyatakan penutupan tersebut berkaitan dengan sistem pencegahan penipuan [R49][R50]. Temuan ini mendorong Senator Sherrod Brown meminta pengawasan lebih ketat dari CFPB [R25].',
  },
  {
    id: 'dfpi-2024',
    anchorId: 'kasus-f3',
    code: 'F3',
    period: 'Februari 2024',
    title: 'Sanksi regulator California (DFPI) atas penanganan keluhan',
    description:
      'Department of Financial Protection and Innovation (DFPI) California mengenakan denda US$2,5 juta terhadap Chime pada Februari 2024 terkait kelemahan prosedur penanganan keluhan pelanggan [R48].',
  },
  {
    id: 'cfpb-2024',
    anchorId: 'kasus-f4',
    code: 'F4',
    period: '7 Mei 2024',
    title: 'Tindakan penegakan CFPB terkait keterlambatan pengembalian dana',
    description:
      'Pada 7 Mei 2024 CFPB mengeluarkan perintah penegakan hukum yang mewajibkan Chime membayar civil penalty (denda perdata) sebesar US$3,25 juta dan menyediakan consumer redress (ganti rugi kepada konsumen yang dirugikan) sekurang-kurangnya US$1,3 juta terkait keterlambatan pengembalian dana rekening yang ditutup melewati batas janji 14 hari—termasuk kasus yang tertunda lebih dari 90 hari. Pihak perusahaan mengaitkan persoalan teknis tersebut dengan vendor pihak ketiga [R19][R20][R52][R55].',
    lesson:
      'Pelajaran: keandalan tata kelola pengembalian dana dan pengawasan vendor menjadi bagian penting kepatuhan konsumen.',
    evidence: {
      src: '/images/bukti-05-cfpb-order.png',
      alt: 'Kutipan perintah penegakan hukum CFPB terhadap Chime Financial',
      caption:
        'Bukti tindakan penegakan hukum CFPB terhadap Chime Financial atas keterlambatan pengembalian dana rekening tertutup (7 Mei 2024).',
      sourceUrl: 'https://www.consumerfinance.gov/enforcement/actions/chime-financial-inc/',
    },
  },
  {
    id: 'valuasi-ipo-2025',
    anchorId: 'kasus-f5',
    code: 'F5',
    period: 'Juni 2025',
    title: 'Koreksi valuasi lebih dari separuh dibandingkan puncak 2021',
    description:
      'Saat pencatatan saham pada Juni 2025, valuasi Chime berada di kisaran US$11 miliar, turun lebih dari 50% dibandingkan puncak valuasi swasta sekitar US$25 miliar pada 2021 [R36].',
  },
  {
    id: 'keterbatasan-baas',
    anchorId: 'kasus-f6',
    code: 'F6',
    period: 'Mei 2025–September 2026',
    title: 'Ketergantungan struktural dan batas regulasi kemitraan bank',
    description:
      'Dalam Form S-1, Chime mengungkapkan bahwa ketergantungan pada bank mitra dapat memperlambat peluncuran produk serta menambah kerumitan kepatuhan [R8], yang ikut melatarbelakangi rencana akuisisi CSC/Stride Bank [R54]. Pola risiko ketergantungan antarperusahaan ini sejalan dengan kerangka Meier dkk. [R2]. Dalam diskusi industri mengenai Durbin Amendment, pengecualian batas tarif interchange kartu debit bergantung pada batas aset di bawah US$10 miliar pada bank penerbit kartu debit yang memenuhi persyaratan regulasi—bukan semata-mata total aset perusahaan fintech induknya—dan implikasi penuhnya setelah akuisisi masih bergantung pada struktur serta persetujuan regulator [R67][R54].',
  },
  {
    id: 'biometrik-incode',
    anchorId: 'kasus-f7',
    code: 'F7',
    period: '2023–2024',
    title: 'Perkara privasi biometrik pada vendor verifikasi identitas (Incode)',
    description:
      'Incode merupakan vendor teknologi verifikasi identitas pihak ketiga (entitas terpisah dari Chime). Dalam perkara class action Aspel v. Incode, penggugat menuduh Incode memindai data biometrik wajah pendaftar bagi kliennya termasuk pendaftar Chime tanpa persetujuan tertulis sesuai hukum Illinois; pihak tergugat dalam gugatan tersebut adalah Incode—bukan Chime—yang kemudian menyepakati penyelesaian senilai US$4 juta pada 2024 [R58][R26].',
    lesson:
      'Pelajaran: meskipun bukan pihak tergugat, praktik kepatuhan vendor teknologi pihak ketiga tetap menimbulkan risiko reputasi bagi platform fintech.',
  },
  {
    id: 'gangguan-layanan-2026',
    anchorId: 'kasus-f8',
    code: 'F8',
    period: 'April–Oktober 2026',
    title: 'Gangguan situs layanan dan klaim peretasan dalam gugatan yang dicabut',
    description:
      "Pada 1 April 2026 terjadi gangguan layanan yang disusul tiga gugatan class action antara 3–17 April; gugatan tersebut mengklaim telah terjadi peretasan atau kebocoran data oleh pihak bernama 'Team 313' [R57]. Juru bicara Chime membantah klaim kebocoran data nasabah dan menyatakan insiden hanya menyentuh situs pemasaran [R59]. Berdasarkan ringkasan docket, ketiga gugatan tersebut dicabut secara sukarela pada Mei–Juni 2026 [R27], sehingga tidak ada putusan pengadilan yang membuktikan klaim kebocoran data tersebut. Pemantau pihak ketiga juga mencatat gangguan teknis lain pada September–Oktober 2026 yang belum dikonfirmasi perusahaan [R68].",
  },
  {
    id: 'phk-ai-2026',
    anchorId: 'kasus-f9',
    code: 'F9',
    period: '31 Juli 2026',
    title: 'Penyesuaian tenaga kerja yang dikaitkan perusahaan dengan efisiensi dan AI',
    description:
      'Pada 31 Juli 2026, laporan media mengutip keterangan perusahaan bahwa Chime memangkas sekitar 150 posisi (sekitar 10% dari ~1.500 karyawan); Chime mengaitkan perubahan struktur tenaga kerja tersebut dengan upaya peningkatan efisiensi dan pemanfaatan teknologi AI [R44][R53]. Di luar rilis perusahaan, pelacak pihak ketiga mencatat perkiraan basis staf 1.519 orang [R69]. Pada kuartal III 2026, beban transaction and risk losses tercatat US$115,6 juta (16,1% dari pendapatan) [R5].',
  },
];

export interface SubjectiveOpinionItem {
  id: string;
  number: string;
  title: string;
  analysis: string;
}

export const SUBJECTIVE_OPINIONS: SubjectiveOpinionItem[] = [
  {
    id: 'opini-biaya',
    number: '01',
    title: 'Tantangan margin Chime lebih banyak dipengaruhi struktur biaya operasional dibandingkan kemampuan menghasilkan pendapatan per anggota.',
    analysis:
      'Berdasarkan metrik resmi kuartal III 2026, Chime mencatat Average Revenue per Active Member (ARPAM) tahunan sebesar US$270 dengan total pendapatan US$718,0 juta, sedangkan margin laba bersih GAAP baru sekitar 6,1% (US$43,7 juta) karena total beban operasional mencapai US$611,7 juta (85,2% pendapatan), termasuk beban Sales and marketing sebesar 23,5% (US$168,5 juta) dan Technology and development 16,6% (US$119,4 juta) [R5][R6]. Sebagai ilustrasi analitis penulis (bukan proyeksi resmi), pengurangan beban pemasaran sebesar 8 poin persentase dari pendapatan kuartal III 2026 (rumus: 8% × US$718,0 juta ≈ US$57,4 juta per kuartal) setara lebih dari total net income kuartal tersebut. Meski belanja pemasaran wajar untuk mempertahankan skala, margin bersih 6,1% menyisakan penyangga yang tipis apabila pertumbuhan melambat.',
  },
  {
    id: 'opini-pinjaman-kecil',
    number: '02',
    title:
      'Ketergantungan industri pada fasilitas kredit jangka pendek menuntut keterbukaan biaya dan kejelasan penentuan kelayakan.',
    analysis:
      'Pada kuartal III 2026, pendapatan terkait piutang MyPay mencapai US$136,4 juta (19,0% dari total pendapatan Chime) [R5], sementara di segmen serupa Dave mengandalkan biaya layanan ExtraCash [R62] dan Cash App mencatat pertumbuhan fitur Borrow [R18][R63]. Penulis menilai rangkaian sanksi DFPI dan tindakan penegakan CFPB (civil penalty US$3,25 juta dan consumer redress minimal US$1,3 juta) menunjukkan bahwa reputasi layanan berbiaya rendah sangat mudah tergerus oleh keterlambatan pengembalian dana dan penanganan keluhan [R19][R48]. Karena penetapan batas kredit fasilitas seperti MyPay dan SpotMe melibatkan pemodelan risiko berbasis data [R8], kejelasan informasi biaya serta mekanisme bantuan manusia menjadi faktor krusial bagi perlindungan konsumen.',
  },
  {
    id: 'opini-izin-bank',
    number: '03',
    title:
      'Rencana akuisisi CSC/Stride Bank merupakan langkah strategis jangka panjang yang hasilnya tetap bergantung pada persetujuan regulator.',
    analysis:
      'Dengan nilai kesepakatan sekitar US$590 juta tunai untuk mengakuisisi Central Service Corporation (induk Stride Bank) dan target sinergi bersih yang disampaikan manajemen di atas US$100 juta per tahun [R9], secara perhitungan sederhana penulis (rumus: US$590 juta ÷ US$100 juta per tahun ≈ 5,9 tahun, belum memperhitungkan biaya integrasi dan kepatuhan regulasi), pengembalian modalnya bersifat jangka menengah-panjang. Meskipun Chime sudah mampu membukukan net income GAAP tanpa memiliki bank sendiri [R5], rencana akuisisi tersebut baru dapat terealisasi apabila memperoleh izin resmi dari OCC dan Federal Reserve pada target paruh pertama 2027 serta tetap menjaga keseimbangan kepatuhan dan struktur aset bank penerbit terkait ketentuan Durbin Amendment [R9][R67].',
  },
];

export type ReferenceGroup =
  | 'Literatur Akademik'
  | 'Dokumen Resmi Perusahaan & Regulator'
  | 'Media, Studi Kasus Teknologi, & Riset Industri';

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  'Literatur Akademik',
  'Dokumen Resmi Perusahaan & Regulator',
  'Media, Studi Kasus Teknologi, & Riset Industri',
];

export interface ReferenceEntry {
  id: number;
  citationLabel: string;
  title: string;
  publisher: string;
  url: string;
  group: ReferenceGroup;
}

export const REFERENCES: ReferenceEntry[] = [
  // Literatur Akademik (1–4)
  {
    id: 1,
    citationLabel: 'Lynn dkk., 2019',
    title:
      'Lynn, T., Mooney, J. G., Rosati, P., & Cummins, M. (Eds.). (2019). Disrupting Finance: FinTech and Strategy in the 21st Century (Bab 3 oleh Aziz & Dowling, hlm. 33–48)',
    publisher: 'Palgrave Macmillan',
    url: 'https://doi.org/10.1007/978-3-030-02330-0',
    group: 'Literatur Akademik',
  },
  {
    id: 2,
    citationLabel: 'Meier dkk., 2023',
    title:
      'Meier, H. B., Marthinsen, J. E., Gantenbein, P. A., & Weber, S. S. (2023). Swiss Finance: Banking, Finance, and Digitalization (2nd ed., Bab 11, hlm. 527–548)',
    publisher: 'Springer',
    url: 'https://doi.org/10.1007/978-3-031-23194-0',
    group: 'Literatur Akademik',
  },
  {
    id: 3,
    citationLabel: 'Carbó-Valverde dkk., 2024',
    title:
      'Carbó-Valverde, S., Cuadros-Solas, P. J., Rodríguez-Fernández, F., & Sánchez-Béjar, J. J. (2024). Digital innovation and de-branching in the banking industry: Customer perception and satisfaction',
    publisher: 'Global Policy, 15(S1), 8–20',
    url: 'https://doi.org/10.1111/1758-5899.13313',
    group: 'Literatur Akademik',
  },
  {
    id: 4,
    citationLabel: 'Shanti dkk., 2024',
    title:
      "Shanti, R., Siregar, H., Zulbainarni, N., & Tony. (2024). Revolutionizing Banking: Neobanks' Digital Transformation for Enhanced Efficiency",
    publisher: 'Journal of Risk and Financial Management, 17(5), 188',
    url: 'https://doi.org/10.3390/jrfm17050188',
    group: 'Literatur Akademik',
  },

  // Dokumen Resmi Perusahaan & Regulator (5–27)
  {
    id: 5,
    citationLabel: 'Chime, 10-Q Q3 2026',
    title: 'Form 10-Q kuartal III 2026',
    publisher: 'SEC EDGAR',
    url: 'https://www.sec.gov/Archives/edgar/data/1795586/000179558626000056/chym-20260930.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 6,
    citationLabel: 'Chime, 8-K Q3 2026',
    title: 'Chime Reports Third Quarter 2026 Financial Results (8-K Ex. 99.1)',
    publisher: 'SEC EDGAR, 4 Nov 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/0001795586/000179558626000052/ex991q326.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 7,
    citationLabel: 'Chime, 10-K 2025',
    title: 'Form 10-K tahun 2025',
    publisher: 'SEC EDGAR, 6 Mar 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/1795586/000179558626000013/chym-20251231.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 8,
    citationLabel: 'Chime, S-1 2025',
    title: 'Form S-1 Registration Statement',
    publisher: 'SEC EDGAR, Mei 2025',
    url: 'https://www.sec.gov/Archives/edgar/data/1795586/000162828025025059/chimefinancialinc-sx1wq1da.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 9,
    citationLabel: 'Chime, 8-K Stride 2026',
    title: 'Chime Announces Agreement to Acquire Stride Bank (8-K Ex. 99.1)',
    publisher: 'SEC EDGAR, 8 Sep 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/0001795586/000119312526385383/d948605dex991.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 10,
    citationLabel: 'Chime, 8-K Q1 2026',
    title: 'Chime Reports First Quarter 2026 Financial Results',
    publisher: 'SEC EDGAR, 6 Mei 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/0001795586/000179558626000035/ex991q126.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 11,
    citationLabel: 'Chime, 8-K Q4 2025',
    title: 'Chime Reports Fourth Quarter and Full Year 2025 Results',
    publisher: 'SEC EDGAR, Feb 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/1795586/000179558626000004/ex991q425.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 12,
    citationLabel: 'Chime, prospektus 2025',
    title: 'Prospektus IPO (Form 424B4)',
    publisher: 'SEC EDGAR, Jun 2025',
    url: 'https://www.sec.gov/Archives/edgar/data/1795586/000162828025030855/chimefinancialinc-finalpro.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 13,
    citationLabel: 'The Bancorp, 2023',
    title: 'The Bancorp and Chime Extend Partnership',
    publisher: 'The Bancorp, 2023',
    url: 'https://investors.thebancorp.com/press-releases/news-details/2023/The-Bancorp-and-Chime-Extend-Partnership/default.aspx',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 14,
    citationLabel: 'Business Wire, Prime 2026',
    title: "America's #1 Choice for Banking Expands Its Lead with the Launch of Chime Prime",
    publisher: 'Business Wire, 2 Apr 2026',
    url: 'https://www.businesswire.com/news/home/20260402114526/en/',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 15,
    citationLabel: 'Business Wire, Q1 2026',
    title: 'Chime Reports First Quarter 2026 Financial Results',
    publisher: 'Business Wire, 6 Mei 2026',
    url: 'https://www.businesswire.com/news/home/20260506235948/en/',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 16,
    citationLabel: 'Business Wire, Q4 2025',
    title: 'Chime Reports Fourth Quarter and Full Year 2025 Financial Results',
    publisher: 'Business Wire, 25 Feb 2026',
    url: 'https://www.businesswire.com/news/home/20260225339741/en',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 17,
    citationLabel: 'Dave, 8-K Q3 2026',
    title: 'Dave Reports Third Quarter 2026 Financial Results (8-K Ex. 99.1)',
    publisher: 'SEC EDGAR, 4 Nov 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/0001841408/000119312526447333/dave-ex99_1.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 18,
    citationLabel: 'Block, 2026',
    title: 'Surat pemegang saham Q3 2026',
    publisher: 'Block, Inc. (SEC EDGAR), Nov 2026',
    url: 'https://www.sec.gov/Archives/edgar/data/0001512673/000162828026069513/q32026shareholderletter.htm',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 19,
    citationLabel: 'CFPB, 2024',
    title: 'CFPB Takes Action Against Chime Financial for Illegally Delaying Consumer Refunds',
    publisher: 'CFPB, 7 Mei 2024',
    url: 'https://www.consumerfinance.gov/about-us/newsroom/cfpb-takes-action-against-chime-financial-for-illegally-delaying-consumer-refunds',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 20,
    citationLabel: 'CFPB, enforcement',
    title: 'Enforcement Action: Chime Financial, Inc.',
    publisher: 'CFPB',
    url: 'https://www.consumerfinance.gov/enforcement/actions/chime-financial-inc/',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 21,
    citationLabel: 'FDIC, 2024',
    title: 'Banking With Third-Party Apps',
    publisher: 'FDIC Consumer News, Jun 2024',
    url: 'https://www.fdic.gov/consumer-resource-center/2024-06/banking-third-party-apps',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 22,
    citationLabel: 'FDIC, 2023',
    title: 'Is My Money Insured by the FDIC?',
    publisher: 'FDIC, Jul 2023',
    url: 'https://www.fdic.gov/consumer-resource-center/2023-07/my-money-insured-fdic',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 23,
    citationLabel: 'FDIC, BankFind',
    title: 'BankFind Suite',
    publisher: 'FDIC',
    url: 'https://banks.data.fdic.gov/bankfind-suite/bankfind',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 24,
    citationLabel: 'CFA, FDIC',
    title: 'Komentar Consumer Federation of America kepada FDIC tentang pengungkapan pass-through',
    publisher: 'FDIC',
    url: 'https://fdic.gov/media/175621',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 25,
    citationLabel: 'Senat AS, 2021',
    title: 'Brown Presses CFPB to Address Risks to Consumers from Fintechs Like Chime',
    publisher: 'US Senate Banking Committee, 27 Jul 2021',
    url: 'https://www.banking.senate.gov/newsroom/majority/brown-presses-cfpb-to-address-risks-to-consumers-from-fintechs-like-chime',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 26,
    citationLabel: 'Aspel v. Incode',
    title: 'Aspel v. Incode Technologies, Inc. (Dokumen Gugatan)',
    publisher: 'ClassAction.org',
    url: 'https://www.classaction.org/media/aspel-v-incode-technologies-inc.pdf',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },
  {
    id: 27,
    citationLabel: 'USAComplaints, 2026',
    title: 'Chime Complaints and Reviews (Ringkasan Docket Gugatan April 2026)',
    publisher: 'USAComplaints',
    url: 'https://usacomplaints.com/company/chime/',
    group: 'Dokumen Resmi Perusahaan & Regulator',
  },

  // Media, Studi Kasus Teknologi, & Riset Industri (28–69)
  {
    id: 28,
    citationLabel: 'AWS, studi kasus',
    title: 'Chime Financial Case Study',
    publisher: 'AWS Case Studies',
    url: 'https://aws.amazon.com/id/solutions/case-studies/chime-financial-case-study/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 29,
    citationLabel: 'AWS, blog data',
    title: 'How Chime Financial Uses AWS to Build a Serverless Stream Analytics Platform and Defeat Fraudsters',
    publisher: 'AWS Big Data Blog',
    url: 'https://aws.amazon.com/id/blogs/big-data/how-chime-financial-uses-aws-to-build-a-serverless-stream-analytics-platform-and-defeat-fraudsters/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 30,
    citationLabel: 'Banking Dive, 2026',
    title: 'How Chime Overcame Trust Challenges Deploying AI Agent Jade',
    publisher: 'Banking Dive, 8 Mei 2026',
    url: 'https://www.bankingdive.com/news/how-chime-overcame-trust-challenges-deploying-ai-agent-jade/819673/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 31,
    citationLabel: 'CX Dive, 2026',
    title: 'How Chime overcame trust challenges deploying AI agent Jade',
    publisher: 'CX Dive',
    url: 'https://customerexperiencedive.com/news/how-chime-overcame-trust-challenges-deploying-ai-agent-jade/819651/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 32,
    citationLabel: 'Business Insider, 2025',
    title: 'Chime CMO on Using AI to Speed Up Ad Production and Reduce Agency Costs',
    publisher: 'Business Insider, Nov 2025',
    url: 'https://www.businessinsider.com/chime-cmo-ai-speed-up-ad-production-reduce-agency-costs-2025-11',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 33,
    citationLabel: 'TechCrunch, 2020',
    title: 'U.S. Challenger Bank Chime Launches Credit Builder, a Credit Card That Works More Like Debit',
    publisher: 'TechCrunch, 30 Jun 2020',
    url: 'https://techcrunch.com/2020/06/30/u-s-challenger-bank-chime-launches-credit-builder-a-credit-card-that-works-more-like-debit/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 34,
    citationLabel: 'TechCrunch, 2017',
    title: 'Chime Raises $18 Million for Mobile Banking Without the Fees',
    publisher: 'TechCrunch, 27 Sep 2017',
    url: 'https://techcrunch.com/2017/09/27/chime-raises-18-million-for-mobile-banking-without-the-fees/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 35,
    citationLabel: 'TechCrunch, 2022',
    title: 'Digital Bank Chime Is Cutting Costs Across the Board - Including 12% of Staff',
    publisher: 'TechCrunch, 2 Nov 2022',
    url: 'https://techcrunch.com/2022/11/02/digital-bank-chime-is-cutting-costs-across-the-board-including-12-of-staff/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 36,
    citationLabel: 'TechCrunch, 2025',
    title: 'Chime, Last Valued at $25B, Aims for $11B in Upcoming IPO',
    publisher: 'TechCrunch, 2 Jun 2025',
    url: 'https://techcrunch.com/2025/06/02/chime-last-valued-at-25b-aims-for-11b-in-upcoming-ipo/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 37,
    citationLabel: 'Forbes, 2020',
    title: 'How $14 Billion Chime Is Dominating Digital Banking-And All Of Banking',
    publisher: 'Forbes, 16 Nov 2020',
    url: 'http://forbes.com/sites/ronshevlin/2020/11/16/how-14-billion-chime-is-dominating-digital-banking-and-all-of-banking/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 38,
    citationLabel: 'Forbes Australia',
    title: "Inside Chime: America's Biggest Digital Bank",
    publisher: 'Forbes Australia',
    url: 'https://www.forbes.com.au/news/investing/inside-chime-americas-biggest-digital-bank/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 39,
    citationLabel: 'Forbes, 2026',
    title: 'The AI Race in Fintech Comes Down to One Thing: Trust',
    publisher: 'Forbes, 25 Jun 2026',
    url: 'https://www.forbes.com/sites/nicolecasperson/2026/06/25/the-ai-race-in-fintech-comes-down-to-one-thing-trust/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 40,
    citationLabel: 'Reuters, 2024',
    title: 'Digital Bank Chime Debuts Advance-Wage Product Ahead of Anticipated IPO',
    publisher: 'Reuters, 14 Mei 2024',
    url: 'https://www.reuters.com/business/finance/digital-bank-chime-debuts-advance-wage-product-ahead-anticipated-ipo-2024-05-14/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 41,
    citationLabel: 'Reuters, Mei 2025',
    title: 'Digital Banking Startup Chime Files for US IPO',
    publisher: 'Reuters, 13 Mei 2025',
    url: 'https://www.reuters.com/business/digital-banking-startup-chime-files-us-ipo-2025-05-13',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 42,
    citationLabel: 'Reuters, Jun 2025',
    title: 'Chime Set for Long-Awaited Market Debut After $864 Million US IPO',
    publisher: 'Reuters, 12 Jun 2025',
    url: 'https://www.reuters.com/business/finance/chime-set-long-awaited-market-debut-after-864-million-us-ipo-2025-06-12/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 43,
    citationLabel: 'Reuters, Feb 2026',
    title: 'Fintech Chime Sees 2026 Revenue Above Estimates on Strong Demand, Shares Surge',
    publisher: 'Reuters, 25 Feb 2026',
    url: 'https://www.reuters.com/business/finance/fintech-chime-sees-2026-revenue-above-estimates-strong-demand-shares-surge-2026-02-25/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 44,
    citationLabel: 'Reuters, PHK 2026',
    title: 'Chime to cut 10% of total workforce on AI driven efficiencies',
    publisher: 'Reuters (via The Star), 31 Jul 2026',
    url: 'https://www.thestar.com.my/tech/tech-news/2026/07/31/chime-to-cut-10-of-total-workforce-or-about-140-jobs-source-says',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 45,
    citationLabel: 'Reuters, Sep 2026',
    title: 'Chime Surges 11% as Stride Deal Puts Fintech on Path to Bank Charter',
    publisher: 'Reuters, 9 Sep 2026',
    url: 'https://www.reuters.com/legal/transactional/chime-surges-11-stride-deal-puts-fintech-path-bank-charter-2026-09-09/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 46,
    citationLabel: 'The Financial Brand, 2025',
    title: "4 Nuggets for Banks in Fintech Chime's IPO Filing",
    publisher: 'The Financial Brand, 2025',
    url: 'https://thefinancialbrand.com/news/fintech-banking/4-nuggets-for-banks-in-fintech-chimes-ipo-filing-189226',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 47,
    citationLabel: 'PYMNTS, 2025',
    title: 'Chime Sets Sights on the Affluent Consumer and an $86 Billion Revenue Opportunity',
    publisher: 'PYMNTS, 2025',
    url: 'https://www.pymnts.com/?p=2700853',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 48,
    citationLabel: 'Fortune, 2024',
    title: 'Chime agrees to pay $2.5 million fine linked to customer complaints',
    publisher: 'Fortune, 28 Feb 2024',
    url: 'https://fortune.com/2024/02/28/chime-fine-customer-service-complaints-covid',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 49,
    citationLabel: 'ProPublica, 2021',
    title: "A Banking App Has Been Suddenly Closing Accounts, Sometimes Not Returning Customers' Money",
    publisher: 'ProPublica, Jul 2021',
    url: 'https://www.propublica.org/article/chime',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 50,
    citationLabel: 'American Banker, 2021',
    title: 'Backlash over Chime account closings highlights risks in fraud detection',
    publisher: 'American Banker, 2021',
    url: 'https://www.americanbanker.com/news/backlash-over-chime-account-closings-highlights-risks-in-fraud-detection',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 51,
    citationLabel: 'American Banker, agen AI',
    title: 'Chime puts out the welcome mat for external AI agents',
    publisher: 'American Banker',
    url: 'https://www.americanbanker.com/payments/news/chime-puts-out-the-welcome-mat-for-external-ai-agents',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 52,
    citationLabel: 'Banking Dive, 2024',
    title: 'Chime dinged by CFPB for delayed customer refunds',
    publisher: 'Banking Dive, 7 Mei 2024',
    url: 'https://www.bankingdive.com/news/chime-dinged-cfpb-delayed-customer-refunds-enforcement-action-penalty/715395/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 53,
    citationLabel: 'Banking Dive, PHK 2026',
    title: 'Chime to cut 10% of workforce, citing AI',
    publisher: 'Banking Dive, Jul 2026',
    url: 'https://www.bankingdive.com/news/chime-cut-workforce-10-percent-150-employees-ai-smaller-teams-chris-britt/826730/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 54,
    citationLabel: 'Banking Dive, Stride 2026',
    title: 'Chime buys Stride Bank for $590M',
    publisher: 'Banking Dive, 8 Sep 2026',
    url: 'https://www.bankingdive.com/news/chime-buys-stride-bank-590m-acquisition-fintech/829857/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 55,
    citationLabel: 'NBC News, 2024',
    title: 'Biden administration orders online banker Chime to pay $4.55 million over delayed refunds to customers',
    publisher: 'NBC News, Mei 2024',
    url: 'https://www.nbcnews.com/business/consumer/chime-online-bank-fined-4point5-million-over-delayed-refunds-rcna151053',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 56,
    citationLabel: 'TNW, 2026',
    title: 'Chime is paying $590m for its own sponsor bank',
    publisher: 'The Next Web, Sep 2026',
    url: 'https://thenextweb.com/news/chime-stride-bank-590m-acquisition',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 57,
    citationLabel: 'ClassAction.org, 2026',
    title: 'Chime Data Breach Lawsuit Says April 2026 Incident Could Have Been Prevented',
    publisher: 'ClassAction.org, 14 Apr 2026',
    url: 'https://www.classaction.org/news/chime-data-breach-lawsuit-says-april-2026-incident-could-have-been-prevented',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 58,
    citationLabel: 'ClassAction.org, Incode',
    title: 'Incode Technologies Settlement: BIPA Class Action Lawsuit Resolved for $4 Million',
    publisher: 'ClassAction.org, 22 Nov 2024',
    url: 'https://www.classaction.org/news/incode-technologies-settlement-bipa-class-action-lawsuit-resolved-for-4-million',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 59,
    citationLabel: 'Tech Times, 2026',
    title: 'Chime Layoffs: 150 Jobs Cut While Breach Lawsuit Targets App-Only Banking Customers',
    publisher: 'Tech Times, 31 Jul 2026',
    url: 'https://www.techtimes.com/articles/322499/20260731/chime-layoffs-150-jobs-cut-while-breach-lawsuit-targets-app-only-banking-customers.htm',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 60,
    citationLabel: 'Motley Fool, 2026',
    title: 'Transkrip panggilan pendapatan Q1 2026',
    publisher: 'Motley Fool, 7 Mei 2026',
    url: 'https://www.fool.com/earnings/call-transcripts/2026/05/07/chime-chym-q1-2026-earnings-call-transcript/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 61,
    citationLabel: 'MarketBeat, Dave 2026',
    title: 'Transcript: Dave Q3 Earnings Call Highlights',
    publisher: 'MarketBeat, 4 Nov 2026',
    url: 'https://marketbeat.com/instant-alerts/transcript-dave-q3-earnings-call-highlights-2026-11-04/?amp=',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 62,
    citationLabel: 'GuruFocus, Dave 2026',
    title: 'Dave Inc Reports Q3 Earnings: Revenue Hits $198 Million',
    publisher: 'GuruFocus, Nov 2026',
    url: 'https://www.gurufocus.com/news/9171117/dave-inc-reports-q3-earnings-revenue-hits-198-million-eps-at-330-misses-estimates',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 63,
    citationLabel: 'Investing.com, Block 2026',
    title: 'Earnings call transcript: Block lifts 2026 outlook after strong Q3 2026 profit growth',
    publisher: 'Investing.com, Nov 2026',
    url: 'https://ca.investing.com/news/stock-market-news/earnings-call-transcript-block-lifts-2026-outlook-after-strong-q3-2026-profit-growth-93CH-4927403',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 64,
    citationLabel: 'Moneywise, 2026',
    title: 'Chime Review 2026',
    publisher: 'Moneywise',
    url: 'https://moneywise.com/banking/banking-reviews/chime-bank',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 65,
    citationLabel: 'Finpresso, 2026',
    title: 'Chime Review 2026: Fees, Plus and Prime Tiers',
    publisher: 'Finpresso, Okt 2026',
    url: 'https://finpresso.com/reviews/chime-review',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 66,
    citationLabel: 'MoneyCrashers, Synapse',
    title: 'Money app FDIC insurance (kasus Synapse)',
    publisher: 'MoneyCrashers',
    url: 'https://www.moneycrashers.com/money-app-fdic-insurance/',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 67,
    citationLabel: 'Fintech Takes, 2025',
    title: 'The Chime Test',
    publisher: 'Fintech Takes',
    url: 'https://fintechtakes.com/p/the-chime-test',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 68,
    citationLabel: 'HostTracker (pihak ketiga)',
    title: 'Chime Outage Incident Log (September-Oktober 2026)',
    publisher: 'HostTracker',
    url: 'https://www.host-tracker.com/en/is-chime-down/incidents/2026-09-23-0811',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
  {
    id: 69,
    citationLabel: 'AI Layoffs (pelacak pihak ketiga)',
    title: 'Chime Layoffs 2026: Was AI the Reason?',
    publisher: 'ailayoffs.org',
    url: 'https://ailayoffs.org/companies/chime',
    group: 'Media, Studi Kasus Teknologi, & Riset Industri',
  },
];

export const REFERENCES_BY_ID: Record<number, ReferenceEntry> = Object.fromEntries(
  REFERENCES.map((ref) => [ref.id, ref])
);

// Referensi lama atau tautan chime.com yang tidak dipakai/dikeluarkan (disimpan untuk verifikasi, tidak ditampilkan)
export const OLD_REFERENCES_TO_VERIFY = [
  {
    oldId: 5,
    title: 'Chime reports third quarter 2026 financial results.',
    publisher: 'Chime Newsroom (2026, November 4)',
    url: 'https://www.chime.com/newsroom/chime-reports-third-quarter-2026-financial-results/',
  },
  {
    oldId: 6,
    title: 'About us.',
    publisher: 'Chime',
    url: 'https://www.chime.com/about-us/',
  },
  {
    oldId: 7,
    title: 'Chime $993.6 million IPO.',
    publisher: 'Davis Polk (2025)',
    url: 'https://www.davispolk.com/experience/chime-9936-million-ipo',
  },
  {
    oldId: 8,
    title: 'How banking app Chime went from broke to IPO billions.',
    publisher: 'Entrepreneur (2025)',
    url: 'https://www.entrepreneur.com/business-news/how-banking-app-chime-went-from-broke-to-ipo-billions/493263',
  },
  {
    oldId: 9,
    title: 'Chime jumps 37% in Nasdaq debut after raising $700M in IPO.',
    publisher: 'SiliconANGLE (2025, June 12)',
    url: 'https://siliconangle.com/2025/06/12/chime-closes-37-nasdaq-debut-raising-700m-ipo/',
  },
  {
    oldId: 27,
    title: 'CFPB Takes Action Against Chime Financial for Delaying Consumer Refunds.',
    publisher: 'Retail Banker International (2024, May 7)',
    url: 'https://www.retailbankerinternational.com/news/cfpb-takes-action-against-chime-financial-for-delaying-consumer-refunds/',
  },
  {
    oldId: 28,
    title: 'Chime to Pay California Regulator $2.5M Over Customer Service Flaws.',
    publisher: 'Banking Dive (2024, February 28)',
    url: 'https://www.bankingdive.com/news/chime-california-dfpi-2-5-million-customer-service-2021/708723/',
  },
  {
    oldId: 29,
    title: 'Chime Financial to Pay Fine, Improve Customer Service Standards.',
    publisher: "California's Credit Unions (2024, March 13)",
    url: 'https://www.californiascreditunions.org/compliance-corner/chime-financial-to-pay-fine-improve-customer-service-standards/',
  },
  {
    oldId: 30,
    title: 'Chime Ordered to Pay $2.5 Million for Poor Complaint Handling.',
    publisher: 'Dodd Frank Update (2024, March 19)',
    url: 'https://www.doddfrankupdate.com/dfu/articlesdfu/chime-ordered-to-pay-25-million-for-poor-complaint-90898.aspx',
  },
  {
    oldId: 32,
    title: 'Digital Bank Chime Cuts 12% of Workforce.',
    publisher: 'Banking Dive (2022, November 2)',
    url: 'https://www.bankingdive.com/news/digital-bank-chime-cuts-12-of-workforce/635635/',
  },
  {
    oldId: 34,
    title: 'Chime Gears Up for 2025 IPO: A Closer Look at the Fintech Pioneer.',
    publisher: 'FNEX Institutional Research (2025, January 13)',
    url: 'https://fnex.com/chime-gears-up-for-2025-ipo-a-closer-look-at-the-fintech-pioneer/',
  },
  {
    oldId: 36,
    title: 'Chime Files for IPO.',
    publisher: 'Banking Dive (2025, May 14)',
    url: 'https://www.bankingdive.com/news/chime-files-for-ipo-sec-nasdaq-chym/748152/',
  },
  {
    oldId: 38,
    title: 'Bank Layoffs 2026: Notices and Announcements by Date.',
    publisher: 'BankingNewsAI Layoffs Monitor (2026, November 30)',
    url: 'https://www.bankingnewsai.com/layoffs/2026',
  },
  {
    oldId: 39,
    title: "Chime Applicants' Face-Scan Suit Against ID Vendor Incode.",
    publisher: 'BankingNewsAI Incident & Regulatory Tracker (2026, October 21)',
    url: 'https://www.bankingnewsai.com/ai-incidents/chime-2023-incode-bipa-face-scan-suit',
  },
  {
    oldId: 40,
    title: 'Chime AI Strategy (2026): Use Cases, Regulatory Oversight & Model Risk.',
    publisher: 'BankingNewsAI Risk & Strategy Brief (2026, November 11)',
    url: 'https://www.bankingnewsai.com/fintech/chime',
  },
  {
    oldId: 'R27',
    title: 'Chime Announces Agreement to Acquire Stride Bank (salinan terbuka)',
    publisher: 'Morningstar/Business Wire, 8 Sep 2026',
    url: 'https://www.morningstar.com/news/business-wire/20260908076531/chime-announces-agreement-to-acquire-stride-bank',
  },
  {
    oldId: 'R29',
    title: 'Disclosures',
    publisher: 'Chime (tidak dapat diakses dari luar AS)',
    url: 'https://www.chime.com/disclosures/',
  },
  {
    oldId: 'R46',
    title: 'Chime to buy longtime partner Stride Bank for $590 million',
    publisher: 'American Banker, 8 Sep 2026',
    url: 'https://www.americanbanker.com/payments/news/chime-to-buy-longtime-partner-stride-bank-for-590-million',
  },
  {
    oldId: 'R55',
    title: 'What is Jade Personal Finance Agent?',
    publisher: 'Chime Help Center (tidak dapat diakses dari luar AS)',
    url: 'https://help.chime.com/manage-money-56350c4d/jade-personal-finance-agent-09a6e8e3/what-is-jadetm-personal-finance-agent-d9c77341',
  },
  {
    oldId: 'R60',
    title: 'Prepared remarks kuartal IV 2025',
    publisher: 'Chime Investor Relations (tidak dapat diakses dari luar AS)',
    url: 'https://investors.chime.com/static-files/4fa9cfa3-5cf6-432c-817f-85f374209377',
  },
];
