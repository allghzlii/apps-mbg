export const dynamic = "force-dynamic";

import { Container } from "@/components/Container";
import {
  ISSUE_CATEGORY_LABELS,
  MBG_IMPORTANCE_LABELS,
  RECOMMENDATION_LABELS,
  SEVERITY_LABELS,
  formatDate,
  getIssueDistribution,
  getRecommendationDistribution,
  getRecentReports,
  getSummaryStats,
  getTopRegionsBySeverity,
  getSeverityDistribution,
  readReports,
  summarize,
} from "@/lib/reports";

export default async function DataPage() {
  const reports = await readReports();
  const summary = getSummaryStats(reports);
  const issueDistribution = getIssueDistribution(reports);
  const severityDistribution = getSeverityDistribution(reports);
  const recommendationDistribution = getRecommendationDistribution(reports);
  const topRegions = getTopRegionsBySeverity(reports, 5);
  const latestReports = getRecentReports(reports, 50);

  return (
    <div className="bg-slate-50 py-12">
      <Container className="space-y-10">
        <header className="space-y-3">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Ringkasan Laporan MBG
          </span>
          <h1 className="text-3xl font-bold text-slate-900">Data & Statistik Pengaduan</h1>
          <p className="text-sm text-slate-700">
            Data di bawah ini diambil dari laporan yang dikirimkan ke platform APPS MBG dan tersimpan di server
            (berkas data/reports.json). Angka akan bertambah seiring laporan baru masuk.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total laporan" value={summary.totalReports} />
          <StatCard label="Jumlah lokasi unik" value={summary.uniqueRegionsCount} />
          <StatCard
            label="Persentase laporan berat/darurat"
            value={`${summary.severeOrEmergencyPercent}%`}
          />
          <StatCard
            label="Persentase intervensi tingkat daerah/pusat"
            value={`${summary.interventionRecommendationPercent}%`}
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <DistributionCard
            title="Distribusi per kategori masalah"
            description="Proporsi laporan pada tiap kategori isu MBG."
            items={issueDistribution}
          />
          <DistributionCard
            title="Distribusi per tingkat keparahan"
            description="Penilaian pelapor terhadap tingkat risiko temuan."
            items={severityDistribution}
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <DistributionCard
            title="Distribusi per rekomendasi"
            description="Bagaimana pelapor menilai kelayakan program di lokasi mereka."
            items={recommendationDistribution}
          />
          <ImportanceSurveyCard reports={reports} />
        </section>

        <section className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Top wilayah dengan laporan berat/darurat</h2>
              <p className="text-sm text-slate-600">
                Berdasarkan jumlah laporan berat/darurat di lima lokasi teratas.
              </p>
            </div>
          </div>
          {topRegions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-sm text-slate-500">
              Belum ada wilayah prioritas, menunggu laporan masuk.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Wilayah</th>
                    <th className="px-4 py-3">Total laporan</th>
                    <th className="px-4 py-3">Berat / Darurat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {topRegions.map((region) => (
                    <tr key={region.region}>
                      <td className="px-4 py-3 text-slate-900">{region.region}</td>
                      <td className="px-4 py-3">{region.total}</td>
                      <td className="px-4 py-3 text-rose-600">{region.severe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Tabel laporan terbaru</h2>
              <p className="text-sm text-slate-600">
                Memuat hingga 50 laporan terbaru. Gunakan halaman lain untuk pencarian lebih lanjut.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <Th>Tanggal laporan</Th>
                  <Th>Tanggal kejadian</Th>
                  <Th>Lokasi</Th>
                  <Th>Kategori</Th>
                  <Th>Keparahan</Th>
                  <Th>Rekomendasi</Th>
                  <Th>Ringkasan</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {latestReports.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      Belum ada laporan masuk.
                    </td>
                  </tr>
                )}
                {latestReports.map((report) => (
                  <tr key={report.id} className="hover:bg-slate-50">
                    <Td>{formatDate(report.createdAt)}</Td>
                    <Td>{formatDate(report.incidentDate)}</Td>
                    <Td>
                      <p className="font-semibold text-slate-900">{report.region}</p>
                      {report.sppgName && <p className="text-xs text-slate-500">{report.sppgName}</p>}
                    </Td>
                    <Td>{ISSUE_CATEGORY_LABELS[report.issueCategory]}</Td>
                    <Td>
                      <SeverityBadge level={report.severityLevel} />
                    </Td>
                    <Td>{RECOMMENDATION_LABELS[report.recommendation]}</Td>
                    <Td>{summarize(report.description)}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function DistributionCard({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: { label: string; count: number; percent: number }[];
}) {
  const hasData = items.some((item) => item.count > 0);
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-600">{description}</p>
      {!hasData ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
          Belum ada data.
        </div>
      ) : (
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((item) => (
            <li key={item.label} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-2">
              <span className="text-slate-800">{item.label}</span>
              <span className="font-semibold text-slate-900">
                {item.count} <span className="text-xs text-slate-500">({item.percent}%)</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ImportanceSurveyCard({ reports }: { reports: Awaited<ReturnType<typeof readReports>> }) {
  const answers = reports
    .map((report) => report.mbgImportance)
    .filter((value): value is keyof typeof MBG_IMPORTANCE_LABELS => Boolean(value));
  const total = answers.length;
  const surveyKeys = Object.keys(MBG_IMPORTANCE_LABELS) as Array<keyof typeof MBG_IMPORTANCE_LABELS>;
  const counts = surveyKeys.map((key) => ({
    key,
    label: MBG_IMPORTANCE_LABELS[key],
    count: answers.filter((value) => value === key).length,
  }));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Survei: Pentingnya MBG Menurut Pelapor</h2>
      <p className="text-sm text-slate-600">Jawaban opsional terkait pentingnya program dipertahankan.</p>
      {total === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
          Belum ada respon yang masuk.
        </div>
      ) : (
        <ul className="mt-4 space-y-3 text-sm">
          {counts.map((item) => (
            <li key={item.key} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-2">
              <span className="text-slate-800">{item.label}</span>
              <span className="font-semibold text-slate-900">
                {item.count} <span className="text-xs text-slate-500">({Math.round((item.count / total) * 100)}%)</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SeverityBadge({ level }: { level: keyof typeof SEVERITY_LABELS }) {
  const styles: Record<string, string> = {
    ringan: "bg-emerald-50 text-emerald-700",
    sedang: "bg-amber-50 text-amber-700",
    berat: "bg-orange-50 text-orange-700",
    darurat: "bg-red-50 text-red-700",
  };
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[level] || "bg-slate-100 text-slate-700"}`}>
      {SEVERITY_LABELS[level]}
    </span>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-4 py-3">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-3 align-top text-sm text-slate-800">{children}</td>;
}
