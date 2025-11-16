import { Container } from "@/components/Container";

const faqs = [
  {
    q: "Apa itu APPS MBG?",
    a: "APPS MBG adalah Asosiasi Pengusaha, Pekerja, dan Supplier MBG yang mengelola platform pengaduan nasional Program Makan Bergizi Gratis.",
  },
  {
    q: "Apakah platform ini milik pemerintah?",
    a: "Platform dioperasikan oleh APPS MBG sebagai mitra independen yang dapat dimintai akuntabilitas, bekerja sama dengan pemangku kepentingan pemerintah.",
  },
  {
    q: "Apakah laporan saya akan dirahasiakan?",
    a: "Ya. Nama dan kontak wajib diisi, tetapi tidak dipublikasikan. Identitas hanya digunakan untuk verifikasi dan klarifikasi tindak lanjut.",
  },
  {
    q: "Apa saja yang bisa dilaporkan melalui platform ini?",
    a: "Kualitas makanan, porsi, higienitas dapur, keterlambatan distribusi, dugaan penyimpangan anggaran, politisasi program, hingga intimidasi atau ancaman.",
  },
  {
    q: "Apakah laporan saya pasti ditindaklanjuti?",
    a: "Tim asosiasi melakukan triase dan verifikasi awal, kemudian merutekan laporan ke pihak terkait. Status laporan akan diperbarui sesuai tindak lanjut.",
  },
  {
    q: "Bagaimana peran mitra strategis nasional di platform ini?",
    a: "Mitra analis nasional membantu sosialisasi, membaca pola risiko, dan memperkuat perlindungan pelapor tanpa disebutkan namanya di platform publik.",
  },
];

export default function FAQPage() {
  return (
    <div className="bg-white py-12">
      <Container className="space-y-8">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">FAQ</p>
          <h1 className="text-3xl font-bold text-slate-900">Pertanyaan yang Sering Diajukan</h1>
          <p className="text-slate-700">
            Informasi singkat tentang peran APPS MBG dan cara kerja platform pengaduan.
          </p>
        </header>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {faqs.map((item, idx) => (
            <div key={item.q} className="p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">0{idx + 1}</p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">{item.q}</h2>
              <p className="mt-2 text-slate-700">{item.a}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
