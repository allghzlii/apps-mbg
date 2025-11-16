import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type SeverityLevel = "ringan" | "sedang" | "berat" | "darurat";
export type Recommendation =
  | "perbaikan_lokal"
  | "pendampingan_daerah"
  | "investigasi_lanjutan"
  | "monitor_saja"
  | "tidak_tahu";

export type IssueCategory =
  | "keracunan_kesehatan"
  | "operasional_dapur"
  | "kualitas_keamanan_pangan"
  | "kebijakan_anggaran"
  | "implementasi_program"
  | "dampak_sosial_ekonomi"
  | "berita_umum_mbg";

export type MbgImportancePreference =
  | "sangat_penting"
  | "cukup_penting"
  | "tidak_terlalu_penting"
  | "tidak_yakin"
  | null;

export interface Report {
  id: string;
  createdAt: string;
  incidentDate: string;

  isAnonymous: boolean;
  reporterName?: string | null;
  reporterContact?: string | null;
  reporterRole: string;

  region: string;
  sppgName?: string | null;
  addressDetail?: string | null;

  issueCategory: IssueCategory;
  shortTitle: string;
  description: string;
  affectedCount?: string | null;
  evidenceInfo?: string | null;

  severityLevel: SeverityLevel;
  recommendation: Recommendation;

  mbgImportance: MbgImportancePreference;
}

export type ReportPayload = Omit<Report, "id" | "createdAt">;

export const ISSUE_CATEGORY_LABELS: Record<IssueCategory, string> = {
  keracunan_kesehatan: "Keracunan & Masalah Kesehatan",
  operasional_dapur: "Operasional Dapur",
  kualitas_keamanan_pangan: "Kualitas & Keamanan Pangan",
  kebijakan_anggaran: "Kebijakan & Anggaran",
  implementasi_program: "Implementasi Program",
  dampak_sosial_ekonomi: "Dampak Sosial & Ekonomi",
  berita_umum_mbg: "Berita Umum MBG",
};

export const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  ringan: "Ringan",
  sedang: "Sedang",
  berat: "Berat",
  darurat: "Darurat",
};

export const RECOMMENDATION_LABELS: Record<Recommendation, string> = {
  perbaikan_lokal: "Perbaikan di tingkat sekolah/dapur",
  pendampingan_daerah: "Pendampingan dari pemerintah daerah",
  investigasi_lanjutan: "Investigasi lanjutan oleh kementerian/lembaga",
  monitor_saja: "Cukup dipantau, tidak perlu intervensi besar",
  tidak_tahu: "Tidak tahu / belum bisa menilai",
};

export const MBG_IMPORTANCE_LABELS: Record<Exclude<MbgImportancePreference, null>, string> = {
  sangat_penting: "Sangat penting – program harus dipertahankan dan diperbaiki.",
  cukup_penting: "Cukup penting – perlu perbaikan di beberapa aspek.",
  tidak_terlalu_penting: "Tidak terlalu penting / netral.",
  tidak_yakin: "Tidak yakin / tidak menjawab.",
};

const ISSUE_VALUES: IssueCategory[] = Object.keys(ISSUE_CATEGORY_LABELS) as IssueCategory[];
const SEVERITY_VALUES: SeverityLevel[] = Object.keys(SEVERITY_LABELS) as SeverityLevel[];
const RECOMMENDATION_VALUES: Recommendation[] = Object.keys(RECOMMENDATION_LABELS) as Recommendation[];
const MBG_IMPORTANCE_VALUES: ReadonlyArray<Exclude<MbgImportancePreference, null>> = Object.keys(
  MBG_IMPORTANCE_LABELS,
) as Exclude<MbgImportancePreference, null>[];

const dataDir = path.join(process.cwd(), "data");
const dataPath = path.join(dataDir, "reports.json");

async function ensureDataFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dataPath);
  } catch {
    await fs.writeFile(dataPath, "[]", "utf-8");
  }
}

export async function readReports(): Promise<Report[]> {
  await ensureDataFile();
  try {
    const raw = await fs.readFile(dataPath, "utf-8");
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => normalizeReport(item))
      .filter((item): item is Report => Boolean(item));
  } catch (error) {
    console.error("Gagal membaca reports.json:", error);
    return [];
  }
}

function normalizeReport(entry: unknown): Report | null {
  if (!entry || typeof entry !== "object") return null;
  const record = entry as Record<string, unknown>;
  const report: Report = {
    id: typeof record.id === "string" ? record.id : crypto.randomUUID(),
    createdAt:
      typeof record.createdAt === "string"
        ? record.createdAt
        : getString(record, "created_at") || new Date().toISOString(),
    incidentDate:
      typeof record.incidentDate === "string"
        ? record.incidentDate
        : getString(record, "incident_date") || new Date().toISOString(),
    isAnonymous: Boolean(record.isAnonymous ?? record.anonymous ?? false),
    reporterName: sanitizeNullable(record.reporterName ?? record.name),
    reporterContact: sanitizeNullable(record.reporterContact ?? record.contact),
    reporterRole:
      typeof record.reporterRole === "string"
        ? record.reporterRole
        : typeof record.reporterCategory === "string"
          ? record.reporterCategory
          : "Masyarakat umum",
    region:
      typeof record.region === "string"
        ? record.region
        : typeof record.locationName === "string"
          ? record.locationName
          : "Tidak disebutkan",
    sppgName: sanitizeNullable(record.sppgName),
    addressDetail: sanitizeNullable(record.addressDetail ?? record.district),
    issueCategory: toIssueCategory(record.issueCategory ?? record.issueType),
    shortTitle:
      typeof record.shortTitle === "string"
        ? record.shortTitle
        : typeof record.locationName === "string"
          ? record.locationName
          : "Laporan tanpa judul",
    description:
      typeof record.description === "string"
        ? record.description
        : typeof record.chronology === "string"
          ? record.chronology
          : "",
    affectedCount: sanitizeNullable(record.affectedCount),
    evidenceInfo: sanitizeNullable(record.evidenceInfo),
    severityLevel: toSeverity(record.severityLevel),
    recommendation: toRecommendation(record.recommendation),
    mbgImportance: toImportancePref(record.mbgImportance ?? record.cancelVsCash),
  };

  return report;
}

function sanitizeNullable(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function getString(record: Record<string, unknown>, key: string): string | undefined {
  const value = record[key];
  return typeof value === "string" ? value : undefined;
}

function toIssueCategory(value: unknown): IssueCategory {
  if (typeof value === "string" && ISSUE_VALUES.includes(value as IssueCategory)) {
    return value as IssueCategory;
  }
  return "berita_umum_mbg";
}

function toSeverity(value: unknown): SeverityLevel {
  if (typeof value === "string" && SEVERITY_VALUES.includes(value as SeverityLevel)) {
    return value as SeverityLevel;
  }
  return "sedang";
}

function toRecommendation(value: unknown): Recommendation {
  if (typeof value === "string" && RECOMMENDATION_VALUES.includes(value as Recommendation)) {
    return value as Recommendation;
  }
  return "tidak_tahu";
}

function toImportancePref(value: unknown): MbgImportancePreference {
  if (value === null || value === undefined || value === "") return null;
  if (
    typeof value === "string" &&
    MBG_IMPORTANCE_VALUES.includes(value as Exclude<MbgImportancePreference, null>)
  ) {
    return value as Exclude<MbgImportancePreference, null>;
  }
  return null;
}

export async function appendReport(payload: ReportPayload): Promise<Report> {
  await ensureDataFile();
  const reports = await readReports();
  const newReport: Report = {
    ...payload,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  reports.push(newReport);
  await fs.writeFile(dataPath, JSON.stringify(reports, null, 2), "utf-8");
  return newReport;
}

export function getSummaryStats(reports: Report[]) {
  const totalReports = reports.length;
  const uniqueRegionsCount = new Set(
    reports.map((r) => r.region?.trim()).filter((value) => Boolean(value)),
  ).size;

  const severeOrEmergencyCount = reports.filter(
    (r) => r.severityLevel === "berat" || r.severityLevel === "darurat",
  ).length;

  const interventionRecommendationCount = reports.filter(
    (r) => r.recommendation === "pendampingan_daerah" || r.recommendation === "investigasi_lanjutan",
  ).length;

  const issueCounts = getRawDistribution(reports, (r) => r.issueCategory, ISSUE_VALUES);
  const mostCommonIssueCategory =
    issueCounts.sort((a, b) => b.count - a.count)[0]?.label || "Belum ada data";

  return {
    totalReports,
    uniqueRegionsCount,
    mostCommonIssueCategory,
    severeOrEmergencyCount,
    severeOrEmergencyPercent: totalReports
      ? Math.round((severeOrEmergencyCount / totalReports) * 100)
      : 0,
    interventionRecommendationCount,
    interventionRecommendationPercent: totalReports
      ? Math.round((interventionRecommendationCount / totalReports) * 100)
      : 0,
  };
}

export function getIssueDistribution(reports: Report[]) {
  return getRawDistribution(reports, (r) => r.issueCategory, ISSUE_VALUES);
}

export function getSeverityDistribution(reports: Report[]) {
  return getRawDistribution(reports, (r) => r.severityLevel, SEVERITY_VALUES);
}

export function getRecommendationDistribution(reports: Report[]) {
  return getRawDistribution(reports, (r) => r.recommendation, RECOMMENDATION_VALUES);
}

type DistributionItem<T extends string> = {
  value: T;
  label: string;
  count: number;
  percent: number;
};

function getRawDistribution<T extends string>(
  reports: Report[],
  selector: (report: Report) => T,
  domain: readonly T[],
): DistributionItem<T>[] {
  const total = reports.length;
  const counts = domain.map((value) => ({
    value,
    label: getLabel(value),
    count: 0,
  }));

  reports.forEach((report) => {
    const selected = selector(report);
    const current = counts.find((item) => item.value === selected);
    if (current) current.count += 1;
  });

  return counts.map((item) => ({
    ...item,
    percent: total ? Math.round((item.count / total) * 100) : 0,
  }));
}

function getLabel(value: string): string {
  if (ISSUE_CATEGORY_LABELS[value as IssueCategory]) {
    return ISSUE_CATEGORY_LABELS[value as IssueCategory];
  }
  if (SEVERITY_LABELS[value as SeverityLevel]) {
    return SEVERITY_LABELS[value as SeverityLevel];
  }
  if (RECOMMENDATION_LABELS[value as Recommendation]) {
    return RECOMMENDATION_LABELS[value as Recommendation];
  }
  return value;
}

export function getTopRegionsBySeverity(reports: Report[], limit = 5) {
  const map = new Map<
    string,
    {
      total: number;
      severe: number;
    }
  >();

  reports.forEach((report) => {
    const key = report.region?.trim() || "Tidak disebutkan";
    if (!map.has(key)) {
      map.set(key, { total: 0, severe: 0 });
    }
    const entry = map.get(key)!;
    entry.total += 1;
    if (report.severityLevel === "berat" || report.severityLevel === "darurat") {
      entry.severe += 1;
    }
  });

  return Array.from(map.entries())
    .filter(([, counts]) => counts.total > 0)
    .sort((a, b) => {
      if (b[1].severe === a[1].severe) {
        return b[1].total - a[1].total;
      }
      return b[1].severe - a[1].severe;
    })
    .slice(0, limit)
    .map(([region, counts]) => ({
      region,
      ...counts,
    }));
}

export function getRecentReports(reports: Report[], limit = 6) {
  return [...reports]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function formatDate(value: string) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function summarize(text: string, max = 150) {
  if (!text) return "-";
  if (text.length <= max) return text;
  return `${text.slice(0, max)}…`;
}
