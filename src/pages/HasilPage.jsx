// Langkah 3: Hasil Rekomendasi Waktu (masih statis / data contoh dari slide 7 PPT)
const CONTOH_HASIL = [
  { label: 'Terbaik', slot: 'Senin, 12:00–13:00', hadir: 'A, B, C', jumlah: '3 dari 3 anggota', tidakHadir: null },
  { label: 'Opsi Alternatif 1', slot: 'Senin, 15:00–16:00', hadir: 'A, B, C', jumlah: '3 dari 3 anggota', tidakHadir: null },
  { label: 'Opsi Alternatif 2', slot: 'Senin, 08:00–09:00', hadir: 'B, C', jumlah: '2 dari 3 anggota', tidakHadir: 'A' },
]

export default function HasilPage({ onReset }) {
  return (
    <section>
      <p className="text-xs font-semibold text-slate-500">LANGKAH 3 DARI 3</p>
      <h2 className="text-xl font-bold mt-1">Hasil Rekomendasi Waktu</h2>
      <p className="text-sm text-slate-600 mt-1">
        Pilih waktu temu optimal berdasarkan ketersediaan jadwal anggota kelompok.
      </p>

      {/* Pengaturan pencarian */}
      <div className="mt-4 rounded-lg border border-slate-100 p-3">
        <p className="text-sm font-semibold">Pengaturan Pencarian</p>
        <div className="mt-2 grid grid-cols-2 gap-3 text-xs text-slate-500">
          <label>
            Durasi Pertemuan
            <select defaultValue="60" className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900">
              <option value="30">30 menit</option>
              <option value="60">1 Jam</option>
              <option value="90">1,5 Jam</option>
              <option value="120">2 Jam</option>
            </select>
          </label>
          <label>
            Minimal Peserta
            <select defaultValue="2" className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900">
              <option value="2">2 Peserta</option>
              <option value="3">3 Peserta</option>
            </select>
          </label>
          <label>
            Pencarian mulai
            <input type="time" defaultValue="08:00" className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900" />
          </label>
          <label>
            Pencarian selesai
            <input type="time" defaultValue="16:00" className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900" />
          </label>
        </div>
        <button className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white cursor-pointer">
          Cari Waktu Temu
        </button>
        <p className="mt-2 text-[11px] text-slate-400">Zona waktu: WIB (UTC+7)</p>
      </div>

      {/* Kartu rekomendasi */}
      <div className="mt-4 space-y-3">
        {CONTOH_HASIL.map((r, i) => (
          <div
            key={r.label}
            className={
              'rounded-xl border p-3 ' +
              (i === 0 ? 'border-blue-500 bg-blue-50' : 'border-slate-200')
            }
          >
            <div className="flex items-center justify-between">
              <span
                className={
                  'rounded px-2 py-0.5 text-[10px] font-bold uppercase ' +
                  (i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500')
                }
              >
                {r.label}
              </span>
              <span className="text-xs text-slate-500">{r.jumlah}</span>
            </div>
            <p className="mt-2 text-base font-bold">{r.slot}</p>
            <p className="text-xs text-slate-600">Hadir: {r.hadir}</p>
            {r.tidakHadir && (
              <p className="text-xs text-red-500">Tidak hadir: {r.tidakHadir}</p>
            )}
          </div>
        ))}
      </div>

      <button className="mt-4 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white cursor-pointer">
        Salin Hasil
      </button>
      <button
        onClick={onReset}
        className="mt-2 w-full rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 cursor-pointer"
      >
        Ulangi
      </button>
    </section>
  )
}
