# Analisis Bisnis Chime Financial: Strategi, Teknologi, dan Risiko dalam Layanan Keuangan Digital

![React](https://img.shields.io/badge/React-19.0-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)

Aplikasi web artikel editorial satu halaman (*single-page editorial web application*) yang menyajikan studi kasus komprehensif mengenai **Chime Financial (2022–2026)**. Proyek ini membedah model bisnis *neobank* non-bank, strategi monetisasi berbasis pembayaran dan platform, pemanfaatan infrastruktur *cloud* dan *Artificial Intelligence*, hingga tantangan kepatuhan regulasi serta perlindungan konsumen di Amerika Serikat.

---

## Sorotan Fitur Aplikasi

* **Desain Editorial Interaktif:** Mengusung tipografi *Playfair Display* dan *Plus Jakarta Sans* dengan palet warna hangat yang dioptimalkan untuk kenyamanan membaca artikel riset panjang.
* **Sistem Sitasi & Glosarium Terintegrasi:**
  * *Inline Citation Chips* (`[R1]`, `[R2]`, dst.) yang dapat diklik untuk melompat langsung dan menyorot (*highlight*) sumber rujukan di bagian Daftar Pustaka[cite: 1].
  * *Interactive Glossary Terms* yang menampilkan definisi istilah teknis keuangan dan teknologi secara kontekstual[cite: 1].
* **Navigasi Cerdas & Indikator Progres:** Dilengkapi *top navbar*, *floating Table of Contents (TOC)* yang melacak bagian aktif secara *real-time* menggunakan `IntersectionObserver`, serta bilah progres baca (*scroll progress bar*)[cite: 1].
* **Visualisasi Data & Arsitektur:** Menampilkan penghitung metrik utama dengan animasi (*animated stats counter*), linimasa perkembangan perusahaan (2012–2026), eksplorasi lapisan arsitektur teknologi, serta ringkasan kinerja kuartalan[cite: 1].
* **Aksesibilitas (*Reduced Motion*):** Mendukung preferensi sistem `prefers-reduced-motion` untuk menonaktifkan animasi transisi secara otomatis bagi pengguna yang sensitif terhadap gerakan[cite: 1].

---

## Ringkasan Materi Kajian

1. **Pendahuluan & Latar Belakang:** Evolusi layanan perbankan digital dan posisi Chime sebagai penyedia rekening harian berbasis aplikasi seluler tanpa kantor cabang[cite: 1].
2. **Profil & Strategi Bisnis:** Model kemitraan dengan bank berlisensi anggota FDIC (*The Bancorp Bank* dan *Stride Bank*), struktur biaya, serta rencana akuisisi *Central Service Corporation* (CSC)[cite: 1].
3. **Arsitektur Teknologi & AI:** Pemanfaatan komputasi awan, analitik *streaming*, *Machine Learning* untuk penilaian batas kredit (*SpotMe* & *MyPay*), *Jade Support*, *Amazon Bedrock*, dan sistem inti *ChimeCore*[cite: 1].
4. **Kinerja Keuangan:** Analisis pertumbuhan *Active Members* (10,9 juta pada Q3 2026), pendapatan kuartalan (US$718 juta), ARPAM, serta pencapaian laba bersih GAAP selama tiga kuartal berturut-turut (Q1–Q3 2026)[cite: 1].
5. **Capaian & Risiko Regulasi:** Tinjauan kepatuhan hukum (sanksi DFPI California, perintah CFPB terkait pengembalian dana, isu privasi vendor biometrik, dan batasan skema *pass-through deposit insurance* FDIC)[cite: 1].
6. **Opini, Kesimpulan & Daftar Pustaka:** Sintesis evaluatif bagi manajemen perusahaan dan mitigasi risiko bagi pengguna layanan *fintech*, dilengkapi daftar referensi yang terkelompokkan berdasarkan kategori sumber[cite: 1].

---

## Teknologi yang Digunakan

* **Framework Utama:** React 19 + TypeScript[cite: 1]
* **Build Tool:** Vite 8[cite: 1]
* **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)[cite: 1]
* **Ikon:** Lucide React[cite: 1]

---

## Struktur Direktori

```text
├── public/
│   ├── favicon.png                 # Ikon situs
│   └── images/
│       └── chime-hero.png          # Ilustrasi utama pada bagian Hero
├── src/
│   ├── components/
│   │   ├── CitationChip.tsx        # Komponen lencana sitasi interaktif
│   │   ├── ConclusionAndRefs.tsx   # Bagian Kesimpulan & Daftar Pustaka terfilter
│   │   ├── EvidenceLink.tsx        # Tautan bukti/referensi eksternal
│   │   ├── FloatingToc.tsx         # Daftar isi melayang (Table of Contents)
│   │   ├── HeroSection.tsx         # Bagian pembuka & statistik utama
│   │   ├── KeberhasilanPermasalahanSection.tsx
│   │   ├── Navbar.tsx              # Navigasi atas & indikator progres baca
│   │   ├── OpiniSection.tsx        # Bagian analisis opini
│   │   ├── PembahasanSection.tsx   # Bagian kinerja bisnis & keuangan
│   │   ├── PendahuluanSection.tsx  # Bagian pendahuluan studi kasus
│   │   ├── Reveal.tsx              # Wrapper animasi kemunculan elemen
│   │   ├── TeknologiSection.tsx    # Bagian eksplorasi arsitektur teknologi & AI
│   │   ├── TeoriSection.tsx        # Bagian profil perusahaan & kerangka strategi
│   │   └── Term.tsx                # Komponen tooltip istilah glosarium
│   ├── data/
│   │   ├── caseStudyData.ts        # Data konten utama, metrik, linimasa, dan referensi
│   │   └── glossary.ts             # Kamus istilah keuangan & teknologi
│   ├── lib/
│   │   ├── citationContext.tsx     # State management untuk navigasi sitasi
│   │   └── richText.tsx            # Parser teks kaya untuk menyisipkan sitasi & istilah
│   ├── App.tsx                     # Root komponen & pelacakan bagian aktif
│   ├── index.css                   # Konfigurasi gaya global & tipografi
│   └── main.tsx                    # Entry point aplikasi
├── index.html                      # Metadata SEO, Open Graph, dan konfigurasi font
├── package.json
├── tsconfig.json
└── vite.config.ts
