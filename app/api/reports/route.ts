import { NextResponse } from "next/server";
import {
  appendReport,
  IssueCategory,
  MbgImportancePreference,
  Recommendation,
  ReportPayload,
  SeverityLevel,
  ISSUE_CATEGORY_LABELS,
  RECOMMENDATION_LABELS,
  SEVERITY_LABELS,
} from "@/lib/reports";

type IncomingPayload = {
  isAnonymous?: boolean;
  reporterName?: string | null;
  reporterContact?: string | null;
  reporterRole: string;          // wajib
  region: string;                // wajib
  sppgName?: string | null;
  addressDetail?: string | null;
  incidentDate?: string;
  issueCategory?: string;
  shortTitle?: string;
  description?: string;
  affectedCount?: string | null;
  evidenceInfo?: string | null;
  severityLevel?: string;
  recommendation?: string;
  mbgImportance?: string | null;
  acceptTerms?: boolean;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as IncomingPayload;
    const errors = validatePayload(body);
    if (errors.length > 0) {
      return NextResponse.json({ message: errors.join(" ") }, { status: 400 });
    }

    const importancePreference = toMbgImportance(body.mbgImportance);

    // karena sudah divalidasi di validatePayload, ini hanya fallback defensif
    const reporterRole = body.reporterRole ?? "Masyarakat umum";
    const region = body.region ?? "Tidak disebutkan";

    const payload: ReportPayload = {
      isAnonymous: false, // kita tidak menerima laporan anonim
      reporterName: sanitize(body.reporterName),
      reporterContact: sanitize(body.reporterContact),
      reporterRole,
      region,
      sppgName: sanitize(body.sppgName),
      addressDetail: sanitize(body.addressDetail),
      incidentDate: body.incidentDate!, // sudah dicek di validatePayload
      issueCategory: body.issueCategory as IssueCategory,
      shortTitle: body.shortTitle!,
      description: body.description!,
      affectedCount: sanitize(body.affectedCount),
      evidenceInfo: sanitize(body.evidenceInfo),
      severityLevel: body.severityLevel as SeverityLevel,
      recommendation: body.recommendation as Recommendation,
      mbgImportance: importancePreference,
    };

    const saved = await appendReport(payload);
    return NextResponse.json({ ok: true, report: saved }, { status: 201 });
  } catch (error) {
    console.error("Error saving report", error);
    return NextResponse.json({ message: "Terjadi kesalahan server." }, { status: 500 });
  }
}

const issueValues = Object.keys(ISSUE_CATEGORY_LABELS) as IssueCategory[];
const severityValues = Object.keys(SEVERITY_LABELS) as SeverityLevel[];
const recommendationValues = Object.keys(RECOMMENDATION_LABELS) as Recommendation[];
const importanceValues: MbgImportancePreference[] = [
  "sangat_penting",
  "cukup_penting",
  "tidak_terlalu_penting",
  "tidak_yakin",
];

function validatePayload(body: IncomingPayload | null | undefined): string[] {
  const errors: string[] = [];
  if (!body) {
    errors.push("Payload tidak ditemukan.");
    return errors;
  }

  if (!body.reporterName?.trim()) errors.push("Nama wajib diisi.");
  if (!body.reporterContact?.trim()) errors.push("Kontak (email atau WhatsApp) wajib diisi.");
  if (!body.reporterRole) errors.push("Kategori pelapor wajib diisi.");
  if (!body.region?.trim()) errors.push("Lokasi kejadian wajib diisi.");
  if (!body.incidentDate) errors.push("Tanggal kejadian wajib diisi.");
  if (!body.issueCategory || !issueValues.includes(body.issueCategory as IssueCategory)) {
    errors.push("Kategori laporan tidak valid.");
  }
  if (!body.shortTitle?.trim()) errors.push("Judul/ ringkasan singkat wajib diisi.");
  if (!body.description?.trim()) errors.push("Deskripsi kejadian wajib diisi.");
  if (!body.severityLevel || !severityValues.includes(body.severityLevel as SeverityLevel)) {
    errors.push("Tingkat keparahan tidak valid.");
  }
  if (!body.recommendation || !recommendationValues.includes(body.recommendation as Recommendation)) {
    errors.push("Rekomendasi wajib dipilih.");
  }
  if (body.mbgImportance && !importanceValues.includes(body.mbgImportance as MbgImportancePreference)) {
    errors.push("Jawaban survey tidak dikenali.");
  }
  if (!body.acceptTerms) {
    errors.push("Anda harus menyetujui persyaratan data.");
  }

  return errors;
}

function sanitize(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function toMbgImportance(value: unknown): MbgImportancePreference | null {
  if (typeof value !== "string") return null;
  if (importanceValues.includes(value as MbgImportancePreference)) {
    return value as MbgImportancePreference;
  }
  return null;
}
