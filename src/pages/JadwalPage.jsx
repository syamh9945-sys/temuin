import { useState } from 'react'

const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']

export default function JadwalPage({ anggota, jadwal, setJadwal, onBack, onNext }) {
  const [kodeAktif, setKodeAktif] = useState(anggota[0]?.kode || '')

  const anggotaSekarang = anggota.find((a) => a.kode === kodeAktif) || anggota[0]
  const dataAktif = jadwal[anggotaSekarang?.kode] || { tanpaJadwal: false, blok: [] }

  const updateDataAnggota = (kodeTarget, updater) => {
    setJadwal((prev) => ({
      ...prev,
      [kodeTarget]: updater(prev[kodeTarget] || { tanpaJadwal: false, blok: [] }),
    }))
  }

  const handleUbahBlok = (idBlok, field, value) => {
    updateDataAnggota(anggotaSekarang.kode, (lama) => ({
      ...lama,
      blok: lama.blok.map((b) => (b.id === idBlok ? { ...b, [field]: value } : b)),
    }))
  }

  const handleHapusBlok = (idBlok) => {
    updateDataAnggota(anggotaSekarang.kode, (lama) => ({
      ...lama,
      blok: lama.blok.filter((b) => b.id !== idBlok),
    }))
  }

  const handleTambahBlok = () => {
    updateDataAnggota(anggotaSekarang.kode, (lama) => ({
      ...lama,
      tanpaJadwal: false,
      blok: [
        ...lama.blok,
        {
          id: `blok-${Date.now()}-${Math.random()}`,
          hari: 'Senin',
          mulai: '09:00',
          selesai: '11:00',
        },
      ],
    }))
  }

  const handleToggleTanpaJadwal = (checked) => {
    updateDataAnggota(anggotaSekarang.kode, (lama) => ({
      ...lama,
      tanpaJadwal: checked,
    }))
  }

  // Cek apakah ada jadwal yang error di seluruh anggota
  const adaErrorDiSemuaAnggota = anggota.some((a) => {
    const info = jadwal[a.kode]
    if (!info || info.tanpaJadwal) return false
    return info.blok.some((b) => b.selesai <= b.mulai)
  })

  return (
    <section>
      <p className="text-xs font-semibold text-slate-500">LANGKAH 2 DARI 3</p>
      <h2 className="text-xl font-bold mt-1">Atur Jadwal Sibuk</h2>
      <p className="text-sm text-slate-600 mt-1">
        Masukkan waktu saat anggota tidak bisa hadir. Waktu di luar itu dianggap kosong.
      </p>

      {/* Tab anggota dinamis */}
      <div className="mt-4 flex flex-wrap gap-2">
        {anggota.map((a) => {
          const aktif = a.kode === anggotaSekarang?.kode
          const info = jadwal[a.kode]
          const punyaError =
            info && !info.tanpaJadwal && info.blok.some((b) => b.selesai <= b.mulai)

          return (
            <button
              key={a.kode}
              type="button"
              onClick={() => setKodeAktif(a.kode)}
              className={`flex-1 min-w-[80px] rounded-lg px-2.5 py-2 text-xs font-semibold truncate cursor-pointer transition ${
                aktif
                  ? 'bg-slate-900 text-white'
                  : punyaError
                    ? 'bg-red-100 text-red-700 border border-red-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title={a.nama}
            >
              {a.nama}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex justify-between text-sm font-semibold">
        <span>Daftar Waktu Sibuk</span>
        <span className="text-blue-600">{anggotaSekarang?.nama}</span>
      </div>

      {/* Baris blok sibuk */}
      {dataAktif.tanpaJadwal ? (
        <div className="mt-2 rounded-lg border border-dashed border-emerald-300 bg-emerald-50 px-3 py-4 text-center text-xs text-emerald-700">
          <strong>{anggotaSekarang?.nama}</strong> ditandai kosong terus dan siap hadir kapan saja.
        </div>
      ) : (
        <div className="mt-2 space-y-2">
          {dataAktif.blok.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-200 px-3 py-4 text-center text-xs text-slate-400">
              Belum ada jadwal sibuk. Klik "+ Tambah jadwal" di bawah jika ada jam berhalangan.
            </p>
          )}

          {dataAktif.blok.map((b) => {
            const isError = b.selesai <= b.mulai
            return (
              <div key={b.id}>
                <div
                  className={
                    'grid grid-cols-[1fr_1fr_1fr_auto] items-end gap-2 rounded-lg border p-2 text-sm ' +
                    (isError ? 'border-red-300 bg-red-50' : 'border-slate-100')
                  }
                >
                  <label className="text-xs text-slate-500">
                    Hari
                    <select
                      value={b.hari}
                      onChange={(e) => handleUbahBlok(b.id, 'hari', e.target.value)}
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-1 py-1 text-sm"
                    >
                      {HARI.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs text-slate-500">
                    Mulai
                    <input
                      type="time"
                      value={b.mulai}
                      onChange={(e) => handleUbahBlok(b.id, 'mulai', e.target.value)}
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-1 py-1 text-sm"
                    />
                  </label>
                  <label className="text-xs text-slate-500">
                    Selesai
                    <input
                      type="time"
                      value={b.selesai}
                      onChange={(e) => handleUbahBlok(b.id, 'selesai', e.target.value)}
                      className="mt-1 w-full rounded border border-slate-200 bg-white px-1 py-1 text-sm"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleHapusBlok(b.id)}
                    className="pb-1 px-1 text-slate-400 hover:text-red-500 cursor-pointer"
                    aria-label="Hapus baris"
                  >
                    ✕
                  </button>
                </div>
                {isError && (
                  <p className="mt-1 text-xs text-red-600">
                    Jam selesai harus lebih besar dari jam mulai.
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}

      {!dataAktif.tanpaJadwal && (
        <button
          type="button"
          onClick={handleTambahBlok}
          className="mt-3 w-full rounded-lg border border-dashed border-slate-300 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          + Tambah jadwal
        </button>
      )}

      <label className="mt-3 flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={dataAktif.tanpaJadwal}
          onChange={(e) => handleToggleTanpaJadwal(e.target.checked)}
        />
        Anggota ini tidak punya jadwal sibuk
      </label>

      {adaErrorDiSemuaAnggota && (
        <p className="mt-3 text-xs text-red-600">
          Perbaiki dulu jadwal yang jam selesainya lebih kecil dari jam mulai sebelum lanjut.
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          ← Kembali
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={adaErrorDiSemuaAnggota}
          className={`rounded-lg py-2.5 text-sm font-semibold text-white transition ${
            adaErrorDiSemuaAnggota
              ? 'bg-slate-300 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
          }`}
        >
          Lanjut →
        </button>
      </div>
    </section>
  )
}