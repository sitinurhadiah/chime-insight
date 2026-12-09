export interface GlossaryEntry {
  id: string;
  label: string;
  aliases: string[];
  definition: string;
  context?: string;
  refIds?: number[];
  anchor?: string;
  manualOnly?: boolean;
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    id: 'fintech',
    label: 'Fintech',
    aliases: ['fintech'],
    definition:
      'Perusahaan teknologi keuangan yang memanfaatkan perangkat lunak dan sistem digital untuk menghadirkan layanan keuangan baru.',
    context: 'Chime beroperasi sebagai perusahaan fintech, bukan bank berizin.',
    refIds: [1, 8],
  },
  {
    id: 'digitalisasi-perbankan',
    label: 'Digitalisasi perbankan',
    aliases: ['digitalisasi perbankan'],
    definition:
      'Peralihan layanan perbankan dari kantor cabang fisik ke kanal elektronik dan aplikasi digital.',
    refIds: [2, 3],
  },
  {
    id: 'de-branching',
    label: 'De-branching',
    aliases: ['de-branching'],
    definition:
      'Pengurangan jumlah kantor cabang fisik bank seiring meningkatnya penggunaan layanan digital.',
    refIds: [3],
  },
  {
    id: 'bank-mitra',
    label: 'Bank mitra (Sponsor bank)',
    aliases: ['bank mitra', 'bank sponsor', 'sponsor bank'],
    definition:
      'Bank berizin resmi yang menerbitkan rekening dan menyimpan dana nasabah bagi perusahaan fintech yang tidak memegang lisensi bank.',
    context: 'Bank mitra Chime adalah The Bancorp Bank, N.A. dan Stride Bank, N.A.',
    refIds: [8],
  },
  {
    id: 'baas',
    label: 'Banking as a Service (BaaS)',
    aliases: ['Banking as a Service', 'BaaS'],
    definition:
      'Skema penyediaan infrastruktur dan lisensi perbankan oleh bank berizin agar pihak ketiga dapat menawarkan produk keuangan kepada penggunanya.',
    refIds: [2],
  },
  {
    id: 'embedded-finance',
    label: 'Embedded finance',
    aliases: ['embedded finance'],
    definition:
      'Penyematan layanan keuangan (seperti pembayaran atau pinjaman) ke dalam aplikasi atau ekosistem non-keuangan.',
    refIds: [2],
  },
  {
    id: 'open-banking',
    label: 'Open banking',
    aliases: ['open banking'],
    definition:
      'Konsep pembukaan akses data dan layanan perbankan kepada pihak ketiga melalui antarmuka aman atas persetujuan nasabah.',
    refIds: [2],
  },
  {
    id: 'api',
    label: 'API (Application Programming Interface)',
    aliases: ['API'],
    definition:
      'Antarmuka pemrograman yang memungkinkan dua sistem perangkat lunak bertukar data dan instruksi secara terstruktur.',
  },
  {
    id: 'fdic',
    label: 'FDIC (Federal Deposit Insurance Corporation)',
    aliases: ['FDIC'],
    definition:
      'Lembaga pemerintah Amerika Serikat yang mengasuransikan simpanan di bank anggotanya hingga batas ketentuan yang berlaku. Berbeda dengan FCC yang mengawasi sektor telekomunikasi.',
    context: 'FDIC menjamin simpanan di bank mitra, bukan menjamin perusahaan fintech secara langsung.',
    refIds: [21, 22],
  },
  {
    id: 'pass-through',
    label: 'Pass-through deposit insurance',
    aliases: ['pass-through deposit insurance', 'pass-through'],
    definition:
      'Skema perlindungan simpanan FDIC yang diteruskan kepada pemilik dana sebenarnya apabila dana ditempatkan melalui pihak ketiga, dengan syarat ketentuan kepemilikan, pengungkapan, dan pencatatan terpenuhi.',
    context:
      'Batas umumnya US$250.000 per deposan, per bank yang diasuransikan, per kategori kepemilikan, dan berlaku atas kegagalan bank—bukan jaminan terhadap semua risiko operasional fintech.',
    refIds: [21, 22],
  },
  {
    id: 'interchange',
    label: 'Interchange fees',
    aliases: ['interchange fees', 'interchange'],
    definition:
      'Biaya antarpihak dalam transaksi kartu yang dibayarkan oleh pihak pedagang/acquirer melalui jaringan kartu kepada bank penerbit kartu.',
    context: 'Menjadi salah satu komponen utama dalam kategori Payments revenue Chime.',
    refIds: [5, 54],
  },
  {
    id: 'direct-deposit',
    label: 'Direct deposit',
    aliases: ['direct deposit', 'setoran gaji'],
    definition:
      'Penyaluran gaji atau dana berkala secara elektronik langsung ke rekening penerima melalui jalur transfer antarbank.',
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence (AI)',
    aliases: ['Artificial Intelligence', 'kecerdasan buatan', 'AI'],
    definition:
      'Cabang ilmu komputer yang merancang sistem agar mampu meniru kemampuan kognitif manusia seperti memahami bahasa, mengenali pola, dan mengambil keputusan.',
    refIds: [1],
  },
  {
    id: 'machine-learning',
    label: 'Machine Learning',
    aliases: ['Machine Learning', 'pembelajaran mesin'],
    definition:
      'Bagian dari AI yang melatih model komputer mempelajari pola langsung dari data historis untuk memprediksi risiko atau membuat keputusan tanpa aturan statis sepenuhnya.',
    context: 'Dipakai dalam pemodelan deteksi penipuan dan penilaian kelayakan kredit kecil.',
    refIds: [1, 29],
  },
  {
    id: 'active-members',
    label: 'Active Members',
    aliases: ['Active Members'],
    definition:
      'Metrik internal Chime untuk menghitung anggota yang melakukan transaksi perpindahan uang melalui platform Chime pada bulan kalender terakhir dalam periode pelaporan.',
    context: 'Tidak otomatis setara dengan metrik pengguna aktif milik perusahaan fintech lain.',
    refIds: [5, 6],
  },
  {
    id: 'gaap',
    label: 'GAAP',
    aliases: ['GAAP'],
    definition:
      'Generally Accepted Accounting Principles: standar akuntansi resmi di Amerika Serikat yang mencakup seluruh beban operasional dan non-kas seperti kompensasi berbasis saham.',
    refIds: [5],
  },
  {
    id: 'sec',
    label: 'SEC (Securities and Exchange Commission)',
    aliases: ['SEC', 'SEC EDGAR', 'EDGAR'],
    definition:
      'Otoritas pengawas pasar modal Amerika Serikat; EDGAR adalah basis data publiknya yang memuat laporan resmi emiten seperti Form S-1, 10-K, 10-Q, dan 8-K.',
    refIds: [5, 8],
  },
  {
    id: 'cfpb',
    label: 'CFPB',
    aliases: ['CFPB'],
    definition:
      'Consumer Financial Protection Bureau: lembaga federal Amerika Serikat yang menegakkan perlindungan konsumen di sektor jasa keuangan.',
    refIds: [19, 20],
  },
  {
    id: 'dfpi',
    label: 'DFPI',
    aliases: ['DFPI'],
    definition:
      'Department of Financial Protection and Innovation: regulator layanan keuangan negara bagian California.',
    refIds: [48],
  },
  {
    id: 'occ',
    label: 'OCC',
    aliases: ['OCC'],
    definition:
      'Office of the Comptroller of the Currency: regulator federal AS yang menerbitkan izin dan mengawasi bank nasional berakhiran N.A.',
    refIds: [9],
  },
  {
    id: 'federal-reserve',
    label: 'Federal Reserve',
    aliases: ['Federal Reserve'],
    definition:
      'Bank sentral Amerika Serikat yang juga berwenang mengawasi dan memberi persetujuan atas akuisisi oleh bank holding company.',
    refIds: [9],
  },
  {
    id: 'bhc',
    label: 'Bank holding company',
    aliases: ['bank holding company'],
    definition:
      'Perusahaan induk yang memiliki atau mengendalikan satu atau lebih bank di Amerika Serikat sehingga tunduk pada pengawasan Federal Reserve.',
    refIds: [9],
  },
  {
    id: 'na',
    label: 'N.A. (National Association)',
    aliases: ['N.A.'],
    definition:
      'Penanda status bank nasional di Amerika Serikat yang memperoleh izin charter dan pengawasan langsung dari OCC.',
  },
  {
    id: 'ssn',
    label: 'Social Security Number (SSN)',
    aliases: ['Social Security Number', 'SSN'],
    definition:
      'Nomor identifikasi jaminan sosial di Amerika Serikat; tidak otomatis dimiliki seluruh penduduk AS, tetapi menjadi syarat pendaftaran akun Chime.',
    refIds: [64],
  },
  {
    id: 'overdraft',
    label: 'Overdraft',
    aliases: ['overdraft'],
    definition:
      'Kondisi ketika transaksi keluar melebihi saldo tersedia di rekening sehingga saldo menjadi minus untuk sementara waktu.',
  },
  {
    id: 'spotme',
    label: 'SpotMe',
    aliases: ['SpotMe', 'SpotMe on Debit', 'SpotMe on Credit'],
    definition:
      'Fasilitas overdraft tanpa biaya bagi anggota Chime yang memenuhi syarat tertentu (termasuk qualifying direct deposit). Limit awal dimulai dari US$20 dan dapat meningkat sesuai kelayakan, dengan skema SpotMe on Debit maupun SpotMe on Credit.',
    refIds: [5, 64],
  },
  {
    id: 'mypay',
    label: 'MyPay',
    aliases: ['MyPay'],
    definition:
      'Fasilitas kredit dari Chime dengan batas kredit US$20–US$1.000 bergantung pada kelayakan dan ketentuan yang berlaku. Pengiriman standar tersedia tanpa biaya hingga 24 jam, sedangkan pencairan instan dikenai biaya 3% (min US$2, maks US$5).',
    refIds: [5, 65],
  },
  {
    id: 'apr',
    label: 'APR (Annual Percentage Rate)',
    aliases: ['APR'],
    definition:
      'Ukuran biaya pinjaman tahunan yang distandarkan (mencakup bunga dan biaya terkait tertentu), bukan sekadar sinonim suku bunga nominal biasa.',
    refIds: [65],
  },
  {
    id: 'credit-builder',
    label: 'Credit Builder (Chime Card)',
    aliases: ['Credit Builder', 'Chime Card', 'secured credit card'],
    definition:
      'Kartu kredit berjaminan (secured credit card) dari Chime yang menggunakan dana setoran sebagai batas belanja untuk membantu membangun riwayat kredit—bukan sekadar kartu debit biasa.',
    refIds: [33],
  },
  {
    id: 'chimecore',
    label: 'ChimeCore',
    aliases: ['ChimeCore'],
    definition:
      'Platform pemrosesan transaksi inti yang dikembangkan internal oleh Chime untuk menyatukan pengelolaan produk dan pencatatan transaksinya.',
    refIds: [16],
  },
  {
    id: 'jade',
    label: 'Jade',
    aliases: ['Jade Support', 'Jade Personal Finance Agent', 'Jade'],
    definition:
      'Dua layanan berbasis AI milik Chime dengan fungsi berbeda: Jade Support untuk otomatisasi layanan pelanggan, dan Jade Personal Finance Agent untuk tanya jawab pengeluaran pribadi serta pengelolaan langganan.',
    refIds: [30, 31, 51],
  },
  {
    id: 'bedrock',
    label: 'Amazon Bedrock',
    aliases: ['Amazon Bedrock'],
    definition:
      'Platform layanan AI generatif terkelola milik Amazon Web Services (AWS) yang dipublikasikan digunakan Chime untuk kasus tertentu seperti peringkasan panggilan layanan pelanggan.',
    refIds: [28],
  },
  {
    id: 'aws',
    label: 'AWS (Amazon Web Services)',
    aliases: ['AWS'],
    definition:
      'Penyedia layanan komputasi awan yang digunakan Chime untuk infrastruktur analitik streaming dan pemrosesan layanan digital.',
    refIds: [28, 29],
  },
  {
    id: 'komputasi-awan',
    label: 'Komputasi awan',
    aliases: ['komputasi awan'],
    definition:
      'Pemanfaatan kapasitas server, penyimpanan, dan basis data melalui internet sesuai kebutuhan tanpa membangun pusat data fisik sendiri.',
  },
  {
    id: 'analitik-streaming',
    label: 'Analitik streaming',
    aliases: ['analitik streaming'],
    definition:
      'Pemrosesan dan evaluasi aliran data secara berkelanjutan saat transaksi berlangsung untuk mendeteksi pola atau anomali dalam hitungan detik.',
    refIds: [29],
  },
  {
    id: 'class-action',
    label: 'Class action',
    aliases: ['class action'],
    definition:
      'Gugatan perdata yang diajukan oleh satu atau beberapa penggugat mewakili sekelompok besar pihak dengan keluhan serupa.',
  },
  {
    id: 'synapse',
    label: 'Synapse',
    aliases: ['Synapse'],
    definition:
      'Perusahaan perantara BaaS lain yang mengalami kegagalan operasional pada 2024—bukan kegagalan Chime—dan sering dijadikan contoh risiko koordinasi pencatatan dana dalam ekosistem kemitraan bank.',
    refIds: [66],
  },
  {
    id: 'incode',
    label: 'Incode',
    aliases: ['Incode'],
    definition:
      'Vendor teknologi verifikasi identitas pihak ketiga (entitas terpisah dari Chime) yang menjadi tergugat dan menyepakati penyelesaian perkara privasi biometrik Aspel v. Incode.',
    refIds: [26, 58],
  },
  {
    id: 'durbin',
    label: 'Durbin Amendment',
    aliases: ['Durbin Amendment', 'aturan Durbin'],
    definition:
      'Ketentuan hukum AS yang membatasi tarif interchange kartu debit bagi bank penerbit dengan total aset US$10 miliar atau lebih—berkaitan dengan aset bank penerbit, bukan semata aset perusahaan fintech induknya.',
    refIds: [67],
  },
  {
    id: 'warn',
    label: 'WARN Act',
    aliases: ['WARN Act', 'WARN'],
    definition:
      'Worker Adjustment and Retraining Notification Act: undang-undang AS yang mewajibkan pemberi kerja tertentu menyampaikan pemberitahuan tertulis sebelum PHK massal atau penutupan fasilitas.',
    refIds: [69],
  },
  {
    id: 'ebitda',
    label: 'EBITDA',
    aliases: ['EBITDA'],
    definition:
      'Earnings Before Interest, Taxes, Depreciation, and Amortization: ukuran kinerja operasi sebelum bunga, pajak, penyusutan, dan amortisasi.',
    refIds: [17],
  },
  {
    id: 'valuasi',
    label: 'Valuasi',
    aliases: ['valuasi'],
    definition:
      'Taksiran nilai ekonomi suatu perusahaan berdasarkan putaran pendanaan swasta atau harga saham di bursa publik.',
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryEntry> = Object.fromEntries(
  GLOSSARY.map((entry) => [entry.id, entry])
);
