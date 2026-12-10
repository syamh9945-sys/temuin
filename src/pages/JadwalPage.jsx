// Langkah 2: Atur Jadwal Sibuk (masih statis / data contoh)
const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']

const CONTOH_BLOK = [
  { hari: 'Senin', mulai: '08:00', selesai: '10:00', error: false },
  { hari: 'Senin', mulai: '13:00', selesai: '15:00', error: false },
  { hari: 'Selasa', mulai: '16:00', selesai: '14:00', error: true },
]

export default function JadwalPage({ onBack, onNext }) {
  return (
    <section>
      <p className="text-xs font-semibold text-slate-500">LANGKAH 2 DARI 3</p>
      <h2 className="text-xl font-bold mt-1">Atur Jadwal Sibuk</h2>
      <p className="text-sm text-slate-600 mt-1">
        Masukkan waktu saat anggota tidak bisa hadir. Waktu di luar itu dianggap kosong.
      </p>

      {/* Tab anggota */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {['A', 'B', 'C'].map((k, i) => (
          <button
            key={k}
            className={
              'rounded-lg py-2 text-sm font-semibold cursor-pointer ' +
              (i === 0 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600')
            }
          >
            {k}
          </button>
        ))}
      </div>

      <div className="mt-4 flex justify-between text-sm font-semibold">
        <span>Daftar Waktu Sibuk</span>
        <span className="text-slate-400">Anggota A</span>
      </div>

      {/* Baris blok sibuk */}
      <div className="mt-2 space-y-2">
        {CONTOH_BLOK.map((b, i) => (
          <div key={i}>
            <div
              className={
                'grid grid-cols-[1fr_1fr_1fr_auto] items-end gap-2 rounded-lg border p-2 text-sm ' +
                (b.error ? 'border-red-300 bg-red-50' : 'border-slate-100')
              }
            >
              <label className="text-xs text-slate-500">
                Hari
                <select defaultValue={b.hari} className="mt-1 w-full rounded border border-slate-200 bg-white px-1 py-1 text-sm">
                  {HARI.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-500">
                Mulai
                <input type="time" defaultValue={b.mulai} className="mt-1 w-full rounded border border-slate-200 bg-white px-1 py-1 text-sm" />
              </label>
              <label className="text-xs text-slate-500">
                Selesai
                <input type="time" defaultValue={b.selesai} className="mt-1 w-full rounded border border-slate-200 bg-white px-1 py-1 text-sm" />
              </label>
              <button className="pb-1 text-slate-400 cursor-pointer" aria-label="Hapus baris">
                ✕
              </button>
            </div>
            {b.error && (
              <p className="mt-1 text-xs text-red-600">
                Jam selesai harus lebih besar dari jam mulai.
              </p>
            )}
          </div>
        ))}
      </div>

      <button className="mt-3 w-full rounded-lg border border-dashed border-slate-300 py-2 text-sm font-semibold text-slate-600 cursor-pointer">
        + Tambah jadwal
      </button>

      <label className="mt-3 flex items-center gap-2 text-xs text-slate-600">
        <input type="checkbox" />
        Anggota ini tidak punya jadwal sibuk
      </label>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button onClick={onBack} className="rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 cursor-pointer">
          ← Kembali
        </button>
        <button onClick={onNext} className="rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white cursor-pointer">
          Lanjut →
        </button>
      </div>
    </section>
  )
}
