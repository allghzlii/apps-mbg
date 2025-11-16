import { Container } from "@/components/Container";

export default function TentangPage() {
  return (
    <div className="bg-white py-12">
      <Container className="space-y-10">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Tentang</p>
          <h1 className="text-3xl font-bold text-slate-900">APPS MBG</h1>
          <p className="text-slate-700">
            Asosiasi Pengusaha, Pekerja, dan Supplier MBG hadir sebagai rumah bersama untuk menjaga Program
            Makan Bergizi Gratis tetap bersih, tepat sasaran, dan dipercaya publik.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900">Apa itu APPS MBG?</h2>
          <p className="text-slate-700">
            APPS MBG adalah asosiasi yang memayungi pelaku ekosistem MBG (dapur, tenaga kerja, pemasok)
            sekaligus operator platform pengaduan nasional. Tujuannya: memastikan pelaksanaan MBG akuntabel,
            transparan, dan berpihak pada anak sebagai penerima manfaat.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900">Siapa saja yang tergabung?</h2>
          <ul className="space-y-2 text-slate-700">
            <li>
              <strong>Kamar Pengusaha MBG:</strong> perusahaan katering sekolah, UMKM/koperasi dapur,
              BUMDes/BUMD, operator logistik/cold chain.
            </li>
            <li>
              <strong>Kamar Pekerja MBG:</strong> juru masak, asisten dapur, pekerja logistik, tenaga gizi &
              quality control.
            </li>
            <li>
              <strong>Kamar Supplier MBG:</strong> petani, peternak, nelayan, produsen bahan pangan, distributor,
              koperasi, pemasok kemasan & peralatan.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900">Fungsi utama asosiasi</h2>
          <ol className="space-y-2 text-slate-700 list-decimal list-inside">
            <li>Operator Platform Nasional MBG (kelola laporan, verifikasi awal, routing).</li>
            <li>Standardisasi dan sertifikasi (Certified MBG Supplier, Kitchen, Worker).</li>
            <li>Advokasi dan hubungan pemerintah berbasis data laporan.</li>
            <li>Capacity building bagi pengusaha, pekerja, dan pemasok.</li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900">Program Kepercayaan Publik & Transparansi</h2>
          <ul className="space-y-2 text-slate-700">
            <li>
              <strong>Platform Pengaduan Nasional:</strong> kanal resmi untuk aspirasi, keluhan, dan early
              warning.
            </li>
            <li>
              <strong>Transparansi alur pangan & pembiayaan:</strong> dokumentasi rantai pasok dari pusat hingga
              dapur produksi.
            </li>
            <li>
              <strong>Laporan berkala dua mingguan:</strong> analitik sederhana, peta panas isu, rekomendasi
              kebijakan.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900">Kemitraan Strategis Nasional</h2>
          <p className="text-slate-700">
            APPS MBG bekerja dengan mitra analis nasional di belakang layar untuk mendukung sosialisasi platform,
            membaca pola risiko, memperkuat perlindungan pelapor, serta menjaga netralitas program MBG agar
            diterima semua pihak.
          </p>
        </section>
      </Container>
    </div>
  );
}
