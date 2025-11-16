export const dynamic = "force-dynamic";

import Link from "next/link";
import { Container } from "@/components/Container";
import {
  ISSUE_CATEGORY_LABELS,
  SEVERITY_LABELS,
  formatDate,
  getRecentReports,
  getSummaryStats,
  readReports,
} from "@/lib/reports";
import { ChatbotPanel } from "@/components/ChatbotPanel";
import { ChatbotActions } from "@/components/ChatbotActions";

// Section 1: Temuan terbaru + input cepat. Section 2: Chatbot APPS MBG panel biru + dua tombol.
// Section 3: Dampak kegagalan program MBG (box merah peringatan).

const categoryFilters = [
  { label: "Semua", value: "all" },
  { label: "Keracunan & Masalah Kesehatan", value: "keracunan_kesehatan" },
  { label: "Operasional Dapur", value: "operasional_dapur" },
  { label: "Kualitas & Keamanan Pangan", value: "kualitas_keamanan_pangan" },
  { label: "Kebijakan & Anggaran", value: "kebijakan_anggaran" },
  { label: "Implementasi Program", value: "implementasi_program" },
  { label: "Dampak Sosial & Ekonomi", value: "dampak_sosial_ekonomi" },
  { label: "Berita Umum MBG", value: "berita_umum_mbg" },
];

type DummyFinding = {
  id: string;
  category: string;
  severity: string;
  title: string;
  location: string;
  reporter: string;
  incidentDate: string;
};

const dummyFindings: DummyFinding[] = [
  {
    id: "dummy-1",
    category: "Keracunan & Masalah Kesehatan",
    severity: "Darurat",
    title: "Contoh: 10 siswa SD mengalami keracunan menu MBG",
    location: "SDN Contoh 01",
    reporter: "Tim Pantau (dummy)",
    incidentDate: "2025-05-01",
  },
  {
    id: "dummy-2",
    category: "Operasional Dapur",
    severity: "Sedang",
    title: "Contoh: Distribusi terlambat 3 hari di daerah pesisir",
    location: "Dapur contoh kawasan timur",
    reporter: "Admin Wilayah (dummy)",
    incidentDate: "2025-05-02",
  },
  {
    id: "dummy-3",
    category: "Kualitas & Keamanan Pangan",
    severity: "Berat",
    title: "Contoh: Menu sayur basi ditemukan di dua sekolah",
    location: "Kecamatan contoh",
    reporter: "Koalisi Dapur (dummy)",
    incidentDate: "2025-05-03",
  },
  {
    id: "dummy-4",
    category: "Kebijakan & Anggaran",
    severity: "Ringan",
    title: "Contoh: Audit kontrak katering setelah protes pemasok",
    location: "Kabupaten contoh",
    reporter: "Pejabat Penghubung (dummy)",
    incidentDate: "2025-05-04",
  },
  {
    id: "dummy-5",
    category: "Implementasi Program",
    severity: "Sedang",
    title: "Contoh: Kekurangan suplai telur selama dua pekan",
    location: "Sekolah terpencil contoh",
    reporter: "Relawan (dummy)",
    incidentDate: "2025-05-05",
  },
  {
    id: "dummy-6",
    category: "Dampak Sosial & Ekonomi",
    severity: "Ringan",
    title: "Contoh: 50 UMKM terlibat memasok sayur segar",
    location: "Kota contoh",
    reporter: "Sekretariat (dummy)",
    incidentDate: "2025-05-05",
  },
];

export default async function Home() {
  const reports = await readReports();
  const summary = getSummaryStats(reports);
  const recentReports = getRecentReports(reports, 6);

  return (
    <div className="space-y-16 pb-16">
      <TemuanSection summary={summary} reports={recentReports} />
      <ChatbotSection />
      <ImpactSection />
    </div>
  );
}

function TemuanSection({
  summary,
  reports,
}: {
  summary: ReturnType<typeof getSummaryStats>;
  reports: Awaited<ReturnType<typeof getRecentReports>>;
}) {
  const hasReports = reports.length > 0;
  const severityStyles: Record<string, string> = {
    ringan: "bg-emerald-50 text-emerald-700",
    sedang: "bg-amber-50 text-amber-700",
    berat: "bg-orange-50 text-orange-700",
    darurat: "bg-red-50 text-red-700",
  };

  return (
    <section id="temuan" className="bg-white pt-8 pb-12">
      <Container className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-3 text-center">
          <span className="inline-flex items-center justify-center rounded-full bg-slate-900/90 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            {summary.totalReports} laporan tercatat — akan bertambah seiring laporan masuk
          </span>
          <h1 className="text-3xl font-semibold text-slate-900">Temuan Terbaru</h1>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-600">
            Kumpulan temuan terkini dari laporan warga, berita daerah, dan pemantauan lapangan terkait Program
            Makan Bergizi Gratis. Gunakan kanal pengaduan resmi APPS MBG untuk menindaklanjuti masalah yang Anda
            lihat di lapangan.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categoryFilters.map((cat, idx) => {
            const active = idx === 0;
            return (
              <span
                key={cat.value}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 active:scale-95 ${
                  active ? "border-sky-200 bg-sky-100 text-sky-800" : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                {cat.label}
              </span>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-slate-900">Apa temuan Anda hari ini?</h3>
            <p className="text-sm text-slate-600">
              Tulis gambaran singkat temuan Anda, lalu lanjutkan ke form lengkap untuk mengisi detail laporan.
            </p>
          </div>
          <form action="/lapor" method="GET" className="mt-4 grid gap-4 md:grid-cols-[2fr,3fr,auto]">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600">Kategori</label>
              <select
                name="category"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
              >
                <option value="">Pilih kategori temuan</option>
                {categoryFilters.slice(1).map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                Judul / ringkasan singkat
              </label>
              <input
                type="text"
                name="title"
                placeholder="Contoh: Menu lauk berbau asam di dapur Kelurahan Y"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-400 focus:outline-none"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-emerald-700 md:text-sm"
              >
                Lanjutkan ke Form Pengaduan
              </button>
            </div>
          </form>
          <p className="mt-2 text-xs text-slate-500">
            Isian singkat ini tidak tersimpan. Detail laporan akan Anda lengkapi di halaman form.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hasReports
            ? reports.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform transition-shadow duration-150 ease-out hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                      {ISSUE_CATEGORY_LABELS[item.issueCategory]}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-semibold ${
                        severityStyles[item.severityLevel] || "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {SEVERITY_LABELS[item.severityLevel]}
                    </span>
                  </div>
                  <p className="mt-4 text-lg font-semibold text-slate-900">{item.shortTitle}</p>
                  <div className="mt-4 text-xs text-slate-600">
                    <p>
                      Lokasi: <span className="font-semibold">{item.region}</span>
                    </p>
                    <p>Tanggal kejadian: {formatDate(item.incidentDate)}</p>
                    <p>Uploaded by: {formatReporter(item.reporterRole, item.reporterName, item.isAnonymous)}</p>
                  </div>
                </article>
              ))
            : dummyFindings.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform transition-shadow duration-150 ease-out hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                      {item.severity}
                    </span>
                  </div>
                  <p className="mt-4 text-lg font-semibold text-slate-900">{item.title}</p>
                  <div className="mt-4 text-xs text-slate-600">
                    <p>
                      Lokasi: <span className="font-semibold">{item.location}</span>
                    </p>
                    <p>Tanggal kejadian: {formatDate(item.incidentDate)}</p>
                    <p>Uploaded by: {item.reporter}</p>
                    <p className="mt-2 text-[11px] uppercase tracking-wide text-slate-400">Contoh temuan (dummy)</p>
                  </div>
                </article>
              ))}
        </div>
        <div className="flex justify-center">
          <Link
            href="/data"
            className="rounded-full bg-emerald-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Selengkapnya →
          </Link>
        </div>
      </Container>
    </section>
  );
}

function ChatbotSection() {
  return (
    <section id="pengaduan" className="bg-slate-950 py-16">
      <Container className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-white shadow-xl">
          <div className="flex flex-col gap-2">
            <p className="text-xs text-slate-400">versi 1.0 · 2025</p>
            <h2 className="text-3xl font-semibold">Chatbot APPS MBG</h2>
            <p className="text-sm text-slate-200">
              Platform pelaporan Program Makan Bergizi Gratis melalui WhatsApp dan formulir daring yang mudah
              diakses.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-800/80 p-4">
            <div className="aspect-video w-full rounded-xl border border-slate-700 bg-slate-800 text-center text-sm text-slate-400">
              <div className="flex h-full items-center justify-center">Placeholder video demo / panduan</div>
            </div>
          </div>

          <ChatbotPanel />

          <ChatbotActions whatsAppLink={WHATSAPP_LINK} />
          <p className="mt-3 text-xs text-slate-400">
            Identitas pelapor tidak dipublikasikan. Gunakan kanal ini untuk laporan cepat dan terverifikasi.
          </p>
        </div>
      </Container>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="bg-red-50 py-14">
      <Container className="mx-auto max-w-5xl">
        <div className="rounded-2xl border border-red-200 bg-white/90 p-6 shadow-lg shadow-red-100">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-700">
              !
            </span>
            <h2 className="text-2xl font-semibold text-red-900">
              Dampak jika Program MBG Gagal Dilaksanakan dengan Baik
            </h2>
          </div>
          <p className="mt-4 text-sm text-red-900">
            Kegagalan pelaksanaan Program Makan Bergizi Gratis bukan hanya soal teknis. Anak-anak, keluarga,
            pelaku usaha lokal, dan kepercayaan publik bisa terdampak langsung.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-red-900">
            <li>
              Kesehatan anak terancam oleh gizi tidak seimbang, makanan basi, atau sanitasi dapur yang buruk.
            </li>
            <li>Orang tua kehilangan kepercayaan terhadap layanan sosial negara.</li>
            <li>Pelaku lokal (UMKM, petani, pemasok) merugi karena kontrak tidak berjalan secara sehat.</li>
            <li>Muncul potensi konflik di sekolah dan wilayah ketika kasus tidak ditangani dengan adil.</li>
            <li>Upaya jangka panjang mengurangi stunting dan kemiskinan anak menjadi terganggu.</li>
          </ul>
          <p className="mt-4 text-sm text-red-900">
            Laporan yang Anda kirimkan membantu mencegah kegagalan MBG di lapangan dan melindungi anak-anak
            penerima manfaat.
          </p>
        </div>
      </Container>
    </section>
  );
}

function formatReporter(role: string, name?: string | null, isAnonymous?: boolean) {
  if (isAnonymous || !name) {
    return `${role} (anonim)`;
  }
  return `${role} – ${name}`;
}
const WHATSAPP_LINK = "https://wa.me/6281296687788";
