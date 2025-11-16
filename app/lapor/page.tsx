'use client';

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/Container";

const reporterRoles = [
  "Orang tua / wali",
  "Siswa",
  "Guru / tenaga pendidik",
  "Pekerja dapur / logistik MBG",
  "Pengelola sekolah / SPPG",
  "Pelaku usaha / pemasok",
  "Masyarakat umum",
  "Lainnya",
];

const issueCategoryOptions = [
  { value: "keracunan_kesehatan", label: "Keracunan & Masalah Kesehatan" },
  { value: "operasional_dapur", label: "Operasional Dapur" },
  { value: "kualitas_keamanan_pangan", label: "Kualitas & Keamanan Pangan" },
  { value: "kebijakan_anggaran", label: "Kebijakan & Anggaran" },
  { value: "implementasi_program", label: "Implementasi Program" },
  { value: "dampak_sosial_ekonomi", label: "Dampak Sosial & Ekonomi" },
  { value: "berita_umum_mbg", label: "Berita Umum MBG" },
] as const;

const severityOptions = [
  { value: "ringan", label: "Ringan", desc: "Gangguan kecil, bisa diperbaiki di tingkat sekolah/dapur." },
  { value: "sedang", label: "Sedang", desc: "Mengganggu layanan bagi sebagian penerima manfaat." },
  { value: "berat", label: "Berat", desc: "Berdampak serius pada kesehatan/keamanan atau banyak penerima." },
  { value: "darurat", label: "Darurat", desc: "Mengancam nyawa atau memiliki risiko sangat tinggi." },
] as const;

const recommendationOptions = [
  {
    value: "perbaikan_lokal",
    title: "Perbaikan di tingkat sekolah/dapur",
    desc: "Perlu perbaikan langsung oleh pengelola sekolah/dapur dan tim pelaksana di lokasi.",
  },
  {
    value: "pendampingan_daerah",
    title: "Pendampingan dari pemerintah daerah",
    desc: "Perlu penguatan dan pengawasan dari dinas terkait di tingkat kabupaten/kota/provinsi.",
  },
  {
    value: "investigasi_lanjutan",
    title: "Investigasi lanjutan",
    desc: "Perlu pemeriksaan lebih mendalam oleh lembaga pengawas atau kementerian/lembaga terkait.",
  },
  {
    value: "monitor_saja",
    title: "Cukup dipantau",
    desc: "Masalah relatif kecil; cukup dicatat dan dipantau agar tidak berulang.",
  },
  {
    value: "tidak_tahu",
    title: "Tidak tahu / belum bisa menilai",
    desc: "Pelapor belum memiliki informasi cukup untuk memberi rekomendasi.",
  },
] as const;

const surveyOptions = [
  { value: "sangat_penting", label: "Sangat penting – program harus dipertahankan dan diperbaiki." },
  { value: "cukup_penting", label: "Cukup penting – perlu perbaikan di beberapa aspek." },
  { value: "tidak_terlalu_penting", label: "Tidak terlalu penting / netral." },
  { value: "tidak_yakin", label: "Tidak yakin / tidak menjawab." },
] as const;

type IssueValue = (typeof issueCategoryOptions)[number]["value"];
type SeverityValue = (typeof severityOptions)[number]["value"];
type RecommendationValue = (typeof recommendationOptions)[number]["value"];
type SurveyValue = (typeof surveyOptions)[number]["value"];

type FormState = {
  reporterName: string;
  reporterContact: string;
  reporterRole: string;
  region: string;
  sppgName: string;
  addressDetail: string;
  incidentDate: string;
  issueCategory: IssueValue | "";
  shortTitle: string;
  description: string;
  affectedCount: string;
  evidenceInfo: string;
  severityLevel: SeverityValue | "";
  recommendation: RecommendationValue | "";
  mbgImportance: SurveyValue | "";
  acceptTerms: boolean;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  reporterName: "",
  reporterContact: "",
  reporterRole: "",
  region: "",
  sppgName: "",
  addressDetail: "",
  incidentDate: "",
  issueCategory: "",
  shortTitle: "",
  description: "",
  affectedCount: "",
  evidenceInfo: "",
  severityLevel: "",
  recommendation: "",
  mbgImportance: "",
  acceptTerms: false,
};

export default function LaporPage() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const titleParam = searchParams.get("title");
    setForm((prev) => ({
      ...prev,
      issueCategory: issueCategoryOptions.some((item) => item.value === categoryParam)
        ? (categoryParam as IssueValue)
        : prev.issueCategory,
      shortTitle: titleParam ? decodeURIComponent(titleParam) : prev.shortTitle,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange<T extends keyof FormState>(field: T, value: FormState[T]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate(): FieldErrors {
    const nextErrors: FieldErrors = {};
    if (!form.reporterName.trim()) nextErrors.reporterName = "Nama wajib diisi.";
    if (!form.reporterContact.trim()) nextErrors.reporterContact = "Kontak (email atau WhatsApp) wajib diisi.";
    if (!form.reporterRole) nextErrors.reporterRole = "Pilih kategori pelapor.";
    if (!form.region.trim()) nextErrors.region = "Lokasi kejadian wajib diisi.";
    if (!form.incidentDate) nextErrors.incidentDate = "Tanggal kejadian wajib diisi.";
    if (!form.issueCategory) nextErrors.issueCategory = "Pilih kategori laporan.";
    if (!form.shortTitle.trim()) nextErrors.shortTitle = "Judul / ringkasan singkat wajib diisi.";
    if (!form.description.trim()) nextErrors.description = "Deskripsi kejadian wajib diisi.";
    if (!form.severityLevel) nextErrors.severityLevel = "Pilih tingkat keparahan.";
    if (!form.recommendation) nextErrors.recommendation = "Pilih rekomendasi Anda.";
    if (!form.acceptTerms) nextErrors.acceptTerms = "Anda harus menyetujui pernyataan ini.";
    return nextErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("idle");
    setMessage("");
    setErrors({});

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...form,
        reporterName: form.reporterName.trim(),
        reporterContact: form.reporterContact.trim(),
        region: form.region.trim(),
        sppgName: form.sppgName.trim() || null,
        addressDetail: form.addressDetail.trim() || null,
        shortTitle: form.shortTitle.trim(),
        description: form.description.trim(),
        affectedCount: form.affectedCount.trim() || null,
        evidenceInfo: form.evidenceInfo.trim() || null,
        mbgImportance: form.mbgImportance || null,
      };

      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const error = await res.json().catch(() => ({ message: "Gagal menyimpan laporan." }));
        throw new Error(error.message || "Gagal menyimpan laporan.");
      }

      setStatus("success");
      setMessage("Laporan terkirim. Tim APPS MBG akan menindaklanjuti sesuai prioritas.");
      setForm(initialState);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Terjadi kesalahan tidak terduga. Mohon coba lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-slate-50 py-12">
      <Container className="max-w-5xl space-y-8">
        <header className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Form Pengaduan</p>
            <h1 className="text-3xl font-semibold text-slate-900">Form Laporan Program Makan Bergizi Gratis</h1>
            <p className="text-sm text-slate-600">
              Isi formulir ini untuk melaporkan masalah, kelalaian, atau risiko terkait pelaksanaan Program
              Makan Bergizi Gratis (MBG) di lokasi Anda.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-900">
            <span className="mt-0.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
              Identitas Dilindungi
            </span>
            <p>
              Nama dan kontak Anda <strong>wajib diisi</strong> agar laporan dapat diverifikasi dan ditindaklanjuti.
              Data pribadi tidak akan dipublikasikan dan hanya digunakan oleh tim APPS MBG dan mitra resmi untuk
              penanganan kasus serta analisis kebijakan.
            </p>
          </div>
        </header>

        {status !== "idle" && (
          <div
            className={`rounded-xl border px-4 py-3 text-sm ${
              status === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <Section title="A. Informasi Data Diri">
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Nama"
                placeholder="Nama lengkap"
                value={form.reporterName}
                onChange={(value) => handleChange("reporterName", value)}
                error={errors.reporterName}
              />
              <Field
                label="Kontak yang dapat dihubungi"
                placeholder="Email atau nomor WhatsApp yang aktif"
                value={form.reporterContact}
                onChange={(value) => handleChange("reporterContact", value)}
                error={errors.reporterContact}
                helper="Gunakan email atau nomor WhatsApp yang aktif. Kami dapat menghubungi Anda bila diperlukan klarifikasi."
              />
            </div>
            <SelectField
              label="Anda sebagai?"
              value={form.reporterRole}
              onChange={(value) => handleChange("reporterRole", value)}
              options={reporterRoles.map((role) => ({ value: role, label: role }))}
              error={errors.reporterRole}
              placeholder="Pilih kategori pelapor"
            />
          </Section>

          <Section title="B. Informasi Lokasi">
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Lokasi kejadian"
                placeholder="Contoh: SD Negeri 01 Jakarta, Kantin Sekolah XYZ"
                value={form.region}
                onChange={(value) => handleChange("region", value)}
                error={errors.region}
              />
              <Field
                label="SPPG / penyelenggara terkait"
                placeholder="Nama SPPG atau unit penyelenggara (jika diketahui)"
                value={form.sppgName}
                onChange={(value) => handleChange("sppgName", value)}
              />
            </div>
            <TextareaField
              label="Deskripsi alamat tambahan (opsional)"
              placeholder="Nama jalan, RT/RW, patokan lokasi, dll."
              value={form.addressDetail}
              onChange={(value) => handleChange("addressDetail", value)}
              rows={3}
            />
            <Field
              label="Tanggal kejadian"
              type="date"
              value={form.incidentDate}
              onChange={(value) => handleChange("incidentDate", value)}
              error={errors.incidentDate}
            />
          </Section>

          <Section title="C. Informasi Laporan / Temuan">
            <div className="space-y-5">
              <SelectField
                label="Kategori laporan"
                value={form.issueCategory}
                onChange={(value) => handleChange("issueCategory", value as IssueValue)}
                options={issueCategoryOptions}
                error={errors.issueCategory}
                placeholder="Pilih kategori laporan"
              />
              <Field
                label="Judul / ringkasan singkat"
                placeholder="Contoh: 10 siswa keracunan setelah konsumsi menu hari Senin"
                value={form.shortTitle}
                onChange={(value) => handleChange("shortTitle", value)}
                error={errors.shortTitle}
              />
              <TextareaField
                label="Deskripsi kejadian"
                placeholder="Ceritakan kronologi kejadian, siapa yang terdampak, dan bagaimana kondisi di lapangan."
                value={form.description}
                onChange={(value) => handleChange("description", value)}
                rows={6}
                error={errors.description}
              />
              <Field
                label="Perkiraan jumlah penerima terdampak"
                placeholder="Contoh: 40 siswa, 3 guru, dll."
                value={form.affectedCount}
                onChange={(value) => handleChange("affectedCount", value)}
              />
              <TextareaField
                label="Bukti pendukung"
                placeholder="Tuliskan jika ada foto/video/dokumen. Cantumkan link bila tersedia."
                value={form.evidenceInfo}
                onChange={(value) => handleChange("evidenceInfo", value)}
                rows={3}
              />
            </div>
          </Section>

          <Section title="D. Tingkat Keparahan & Rekomendasi">
            <div className="space-y-5">
              <SelectField
                label="Tingkat keparahan menurut Anda"
                value={form.severityLevel}
                onChange={(value) => handleChange("severityLevel", value as SeverityValue)}
                options={severityOptions.map((option) => ({ value: option.value, label: option.label }))}
                error={errors.severityLevel}
                placeholder="Pilih tingkat keparahan"
              />
              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-800">
                  Rekomendasi Anda terhadap pelaksanaan MBG di lokasi ini
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {recommendationOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer flex-col rounded-2xl border px-4 py-3 text-sm transition-all duration-150 ${
                        form.recommendation === option.value
                          ? "border-sky-400 bg-sky-50 ring-1 ring-sky-400 drop-shadow-sm"
                          : "border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          className="h-4 w-4 text-slate-900 focus:ring-slate-900"
                          checked={form.recommendation === option.value}
                          onChange={() => handleChange("recommendation", option.value as RecommendationValue)}
                        />
                        <span className="font-semibold text-slate-900">{option.title}</span>
                      </div>
                      <p className="mt-2 text-slate-600">{option.desc}</p>
                    </label>
                  ))}
                </div>
                {errors.recommendation && <ErrorText message={errors.recommendation} />}
              </div>
            </div>
          </Section>

          <Section title="E. Survey Singkat">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-800">
                Menurut Anda, seberapa penting Program MBG dipertahankan di lokasi Anda?
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {surveyOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border px-4 py-3 text-sm transition-all duration-150 ${
                      form.mbgImportance === option.value
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-slate-200 bg-white hover:border-emerald-200 hover:bg-emerald-50/40"
                    }`}
                  >
                    <input
                      type="radio"
                      className="mt-1 h-4 w-4 text-emerald-600 focus:ring-emerald-600"
                      checked={form.mbgImportance === option.value}
                      onChange={() => handleChange("mbgImportance", option.value as SurveyValue)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </Section>

          <Section title="F. Persetujuan & Kirim">
            <div className="space-y-4">
              <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) => handleChange("acceptTerms", e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  Saya menyetujui penggunaan data dan informasi pribadi sebagaimana dijelaskan di atas dan
                  menyatakan bahwa informasi yang saya sampaikan benar sesuai pengetahuan saya.
                </span>
              </label>
              {errors.acceptTerms && <ErrorText message={errors.acceptTerms} />}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Memproses..." : "Kirim Laporan"}
                </button>
                <p className="text-xs text-slate-500">
                  Laporan diprioritaskan berdasarkan tingkat risiko. Tim dapat menghubungi Anda untuk klarifikasi.
                </p>
              </div>
            </div>
          </Section>
        </form>
      </Container>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  helper,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  type?: "text" | "date";
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-800">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
      />
      {helper && <p className="text-xs text-slate-500">{helper}</p>}
      {error && <ErrorText message={error} />}
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-800">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
      />
      {error && <ErrorText message={error} />}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-800">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
      >
        <option value="">{placeholder || "Pilih"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <ErrorText message={error} />}
    </div>
  );
}

function ErrorText({ message }: { message: string }) {
  return <p className="text-xs text-rose-600">{message}</p>;
}
