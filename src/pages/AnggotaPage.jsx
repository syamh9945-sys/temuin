// Langkah 1: Daftar Anggota Kelompok (masih statis / data contoh)
const CONTOH_ANGGOTA = [
  { kode: 'A', nama: 'Anggota A', koordinator: true },
  { kode: 'B', nama: 'Anggota B' },
  { kode: 'C', nama: 'Anggota C' },
]

export default function AnggotaPage({ onNext }) {
  return (
    <section>
      <p className="text-xs font-semibold text-slate-500">LANGKAH 1 DARI 3</p>
      <h2 className="text-xl font-bold mt-1">Daftar Anggota Kelompok</h2>
      <p className="text-sm text-slate-600 mt-1">
        Masukkan nama anggota kelompok belajar yang akan menghadiri pertemuan.
      </p>

      {/* Form */}
      <div className="mt-4 space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">
            Nama kelompok (opsional)
          </label>
          <input
            type="text"
            placeholder="Contoh: Kelompok Tugas Akhir"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nama teman belajar</label>
          <input
            type="text"
            placeholder="Ketik nama anggota baru..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          />
          <p className="text-xs text-slate-400 mt-1">Minimal 2, maksimal 8 anggota.</p>
        </div>
        <button className="w-full rounded-lg bg-slate-100 py-2 text-sm font-semibold text-slate-700 cursor-pointer">
          + Tambah Anggota
        </button>
      </div>

      {/* Daftar anggota */}
      <div className="mt-5">
        <div className="flex justify-between text-sm font-semibold">
          <span>Anggota Terdaftar</span>
          <span className="text-blue-600">Total {CONTOH_ANGGOTA.length} anggota</span>
        </div>
        <ul className="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-100">
          {CONTOH_ANGGOTA.map((a, i) => (
            <li key={a.kode} className="flex items-center justify-between px-3 py-2 text-sm">
              <span>
                {i + 1}. {a.nama}
                {a.koordinator && (
                  <span className="ml-2 rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                    Pemimpin
                  </span>
                )}
              </span>
              {!a.koordinator && (
                <button className="text-xs font-semibold text-red-500 cursor-pointer">Hapus</button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Persetujuan */}
      <label className="mt-5 flex items-start gap-2 text-xs text-slate-600">
        <input type="checkbox" className="mt-0.5" />
        <span>
          Saya dan anggota kelompok setuju jadwal dipakai hanya untuk perhitungan waktu temu.
        </span>
      </label>

      <button
        onClick={onNext}
        className="mt-4 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white cursor-pointer"
      >
        Lanjut ke Jadwal Sibuk
      </button>
    </section>
  )
}
