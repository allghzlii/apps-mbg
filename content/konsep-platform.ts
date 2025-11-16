export type KonsepSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
};

export const konsepPlatform: KonsepSection[] = [
  {
    id: "1-ringkasan-eksekutif",
    title: "1. Ringkasan Eksekutif",
    paragraphs: [
      "Program Makan Bergizi Gratis (MBG) berpotensi meningkatkan status gizi anak Indonesia, menggerakkan ekonomi lokal, dan memperkuat kepercayaan publik melalui pelayanan sosial yang dirasakan langsung.",
      "APPS MBG mengusulkan pembentukan asosiasi ekosistem pelaksana (dapur, tenaga kerja, pemasok), pengembangan Platform Nasional Pengaduan & Aspirasi MBG, serta kemitraan strategis dengan mitra analis nasional untuk sosialisasi, analisis pola risiko, dan penguatan sistem early warning.",
      "Fokus awal: memanfaatkan platform berbasis web sebagai kanal pelaporan terpadu. Data laporan dihimpun dan diolah menjadi laporan berkala dua mingguan yang dapat disampaikan kepada BGN dan pemangku kepentingan terkait.",
    ],
    bullets: [
      "Meningkatkan status gizi & kesehatan anak melalui MBG.",
      "Menggerakkan ekonomi lokal: petani, peternak, nelayan, UMKM, koperasi, logistik.",
      "Membangun kepercayaan publik lewat asosiasi yang dapat dimintai akuntabilitas, transparansi alur pangan & pembiayaan, serta kanal pengaduan yang jelas.",
    ],
  },
  {
    id: "2-latar-belakang",
    title: "2. Latar Belakang dan Masalah Kunci",
    subsections: [
      {
        title: "2.1 Skala dan Kompleksitas Program",
        paragraphs: [
          "MBG melibatkan anggaran besar, jutaan penerima manfaat, serta ribuan dapur dan pemasok di berbagai daerah.",
          "Tanpa tata kelola baik dan pengawasan partisipatif, kesalahan operasional hingga penyimpangan dapat membesar dengan cepat.",
        ],
      },
      {
        title: "2.2 Fragmentasi Saluran Pengaduan",
        paragraphs: [
          "Keluhan saat ini tersebar di media sosial, grup percakapan tertutup, dan kanal informal yang sulit diverifikasi.",
          "Akibatnya verifikasi fakta, penarikan pola nasional, dan tindak lanjut sistematis menjadi sulit.",
        ],
      },
      {
        title: "2.3 Pelaku Ekosistem yang Belum Terorganisir",
        paragraphs: [
          "Pengusaha dapur, pekerja, dan pemasok sering berjalan sendiri tanpa standar bersama, forum penyelesaian masalah, atau mekanisme peningkatan kapasitas berbasis data.",
        ],
      },
      {
        title: "2.4 Kebutuhan Mitra Strategis Nasional",
        paragraphs: [
          "Diperlukan mitra strategis yang mampu membaca pola nasional, peka terhadap potensi gangguan stabilitas, dan memberi masukan untuk intervensi dini.",
          "Mitra strategis nasional dapat berperan di belakang layar untuk membantu negara menjaga program MBG berjalan baik dan dipercaya publik.",
        ],
      },
    ],
  },
  {
    id: "3-tujuan",
    title: "3. Tujuan Program",
    subsections: [
      {
        title: "3.1 Tujuan Umum",
        paragraphs: [
          "Membangun ekosistem MBG yang transparan, akuntabel, berpihak pada anak, dan didukung data lapangan melalui asosiasi ekosistem, platform pengaduan nasional, serta kemitraan strategis dengan mitra analis nasional.",
        ],
      },
      {
        title: "3.2 Tujuan Khusus",
        bullets: [
          "Membentuk Asosiasi Pengusaha, Pekerja, dan Supplier MBG Indonesia sebagai wadah resmi pelaku ekosistem.",
          "Menghadirkan Platform Nasional Pengaduan & Aspirasi MBG yang mudah diakses di seluruh Indonesia.",
          "Mengarahkan entitas terafiliasi (dapur, sekolah, UMKM, pemasok) memakai satu platform yang sama untuk aduan.",
          "Memanfaatkan dukungan mitra strategis nasional untuk memperluas penggunaan platform, membaca pola risiko, dan menguatkan sistem early warning di wilayah rawan.",
        ],
      },
    ],
  },
  {
    id: "4-desain-kelembagaan",
    title: "4. Desain Kelembagaan: Asosiasi MBG",
    subsections: [
      {
        title: "4.1 Struktur Keanggotaan",
        bullets: [
          "Kamar Pengusaha MBG: perusahaan katering sekolah, UMKM/koperasi dapur, BUMDes/BUMD, operator logistik/cold chain.",
          "Kamar Pekerja MBG: juru masak, asisten dapur, pekerja logistik dan distribusi, tenaga gizi dan quality control.",
          "Kamar Supplier MBG: petani, peternak, nelayan, produsen bahan pangan, distributor, koperasi, pemasok kemasan dan peralatan.",
        ],
      },
      {
        title: "4.2 Fungsi Utama Asosiasi",
        bullets: [
          "Operator Platform Nasional MBG: mengelola laporan, admin, verifikasi awal, triase, dan routing ke pihak terkait.",
          "Standardisasi dan Sertifikasi: standar kualitas bahan, menu, porsi, higienitas, keamanan pangan; sertifikasi Certified MBG Supplier/Kitchen/Worker.",
          "Advokasi dan Hubungan Pemerintah: rekomendasi kebijakan berbasis data; mitra kementerian/lembaga dan pemda.",
          "Capacity Building: pelatihan bagi pengusaha, pekerja, pemasok berdasarkan temuan lapangan; kemitraan dengan lembaga pelatihan.",
        ],
      },
      {
        title: "4.3 Program Kepercayaan Publik dan Transparansi",
        paragraphs: [
          "Platform pengaduan publik yang jelas dan terdokumentasi, dengan status tindak lanjut yang transparan.",
          "Peningkatan transparansi alur pangan dan pembiayaan dari BGN hingga dapur produksi di tingkat lokal.",
          "Pelaporan berkala untuk menjaga kepercayaan publik terhadap penyelenggaraan MBG.",
        ],
      },
    ],
  },
  {
    id: "5-program-kepercayaan",
    title: "5. Program Kepercayaan Publik & Transparansi",
    paragraphs: [
      "Tiga sub-program utama: (1) kanal pengaduan dan aspirasi nasional, (2) transparansi rantai pasok dan pembiayaan berbasis data lapangan, (3) laporan berkala dua mingguan untuk pemangku kepentingan.",
      "Output utama: rekomendasi perbaikan operasional, identifikasi potensi penyimpangan, serta umpan balik kebijakan berbasis data.",
    ],
  },
  {
    id: "6-platform-pengaduan",
    title: "6. Platform Nasional Pengaduan MBG",
    paragraphs: [
      "Satu pintu pelaporan: web dan rencana integrasi chatbot WhatsApp.",
      "Laporan memuat lokasi, jenis masalah, kronologi, lampiran, dan opsi anonim. Status: diterima, diverifikasi, diteruskan, ditindaklanjuti.",
      "Triase otomatis memberi label kategori, urgensi, wilayah, sebelum diverifikasi tim asosiasi dan dirutekan ke pihak terkait.",
    ],
  },
  {
    id: "7-data-analitik",
    title: "7. Mekanisme Data & Analitik",
    bullets: [
      "Pengolahan laporan menjadi tren isu, peta panas, dan pola risiko.",
      "Dashboard sederhana untuk melihat distribusi masalah per wilayah/kategori.",
      "Laporan berkala dua mingguan sebagai bahan rekomendasi dan early warning.",
    ],
  },
  {
    id: "8-kemitraan-strategis",
    title: "8. Kemitraan Strategis Nasional",
    bullets: [
      "Dukungan sosialisasi & adopsi platform secara nasional.",
      "Analisis pola risiko dan tren aduan untuk intervensi dini.",
      "Penguatan sistem peringatan dini (early warning) dan perlindungan pelapor.",
      "Penjaga netralitas program MBG di tingkat nasional maupun lokal.",
    ],
  },
  {
    id: "9-tahapan-implementasi",
    title: "9. Tahapan Implementasi Awal",
    bullets: [
      "MVP web platform untuk penerimaan laporan publik dan agregasi data.",
      "Produksi laporan ringkas dua mingguan dari data yang terkumpul.",
      "Penyempurnaan standar operasional asosiasi (verifikasi, routing, keamanan data).",
      "Ekspansi kanal (chatbot), integrasi peta panas, dan skema sertifikasi bertahap.",
    ],
  },
];
