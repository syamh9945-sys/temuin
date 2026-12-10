import { useState } from 'react'

export default function AnggotaPage({
  initialNamaKelompok = '',
  initialAnggota = [],
  onNext,
}) {
  const pemimpinAwal = initialAnggota.find((a) => a.koordinator)?.nama || ''
  const temanAwal = initialAnggota.filter((a) => !a.koordinator)

  const [namaKelompok, setNamaKelompok] = useState(initialNamaKelompok)
  const [namaPemimpin, setNamaPemimpin] = useState(pemimpinAwal)
  const [namaBaru, setNamaBaru] = useState('')
  const [anggotaTeman, setAnggotaTeman] = useState(temanAwal)
  const [setuju, setSetuju] = useState(initialAnggota.length >= 2)

  const semuaAnggota = [
    ...(namaPemimpin.trim()
      ? [{ kode: 'PEMIMPIN', nama: namaPemimpin.trim(), koordinator: true }]
      : []),
    ...anggotaTeman,
  ]

  const handleTambahAnggota = (e) => {
    e?.preventDefault()
    const namaTrim = namaBaru.trim()
    if (!namaTrim || semuaAnggota.length >= 8) return

    setAnggotaTeman([
      ...anggotaTeman,
      { kode: `ANGGOTA-${Date.now()}`, nama: namaTrim, koordinator: false },
    ])
    setNamaBaru('')
  }

  const handleHapusAnggota = (kodeTarget) => {
    setAnggotaTeman(anggotaTeman.filter((item) => item.kode !== kodeTarget))
  }

  const bisaTambah = namaBaru.trim().length > 0 && semuaAnggota.length < 8
  const bisaLanjut = namaPemimpin.trim().length > 0 && semuaAnggota.length >= 2 && setuju

  const handleLanjut = () => {
    if (!bisaLanjut) return
    onNext({
      namaKelompokBaru: namaKelompok.trim(),
      daftarAnggota: semuaAnggota,
    })
  }

  return (
    <section>
      <p className="text-xs font-semibold text-slate-500">LANGKAH 1 DARI 3</p>
      <h2 className="text-xl font-bold mt-1">Daftar Anggota Kelompok</h2>
      <p className="text-sm text-slate-600 mt-1">
        Masukkan nama Anda sebagai pemimpin dan teman kelompok yang akan menghadiri pertemuan.
      </p>

      {/* Form */}
      <form onSubmit={handleTambahAnggota} className="mt-4 space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">
            Nama kelompok (opsional)
          </label>
          <input
            type="text"
            value={namaKelompok}
            onChange={(e) => setNamaKelompok(e.target.value)}
            placeholder="Contoh: Kelompok Tugas Akhir"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Nama Anda (Pemimpin Kelompok) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={namaPemimpin}
            onChange={(e) => setNamaPemimpin(e.target.value)}
            placeholder="Ketik nama Anda..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Nama teman belajar</label>
          <input
            type="text"
            value={namaBaru}
            onChange={(e) => setNamaBaru(e.target.value)}
            placeholder="Ketik nama anggota baru..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          />
          <p className="text-xs text-slate-400 mt-1">Minimal 2, maksimal 8 anggota (termasuk Anda).</p>
        </div>

        <button
          type="submit"
          disabled={!bisaTambah}
          className={`w-full rounded-lg py-2 text-sm font-semibold transition ${
            bisaTambah
              ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 cursor-pointer'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          + Tambah Anggota
        </button>
      </form>

      {/* Daftar anggota */}
      <div className="mt-5">
        <div className="flex justify-between text-sm font-semibold">
          <span>Anggota Terdaftar</span>
          <span className="text-blue-600">Total {semuaAnggota.length} anggota</span>
        </div>

        {semuaAnggota.length === 0 ? (
          <p className="mt-2 rounded-lg border border-dashed border-slate-200 px-3 py-4 text-center text-xs text-slate-400">
            Belum ada anggota. Isi nama Anda di atas untuk mulai.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-100">
            {semuaAnggota.map((a, i) => (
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
                  <button
                    type="button"
                    onClick={() => handleHapusAnggota(a.kode)}
                    className="text-xs font-semibold text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    Hapus
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Persetujuan */}
      <label className="mt-5 flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={setuju}
          onChange={(e) => setSetuju(e.target.checked)}
          className="mt-0.5"
        />
        <span>
          Saya dan anggota kelompok setuju jadwal dipakai hanya untuk perhitungan waktu temu.
        </span>
      </label>

      <button
        type="button"
        onClick={handleLanjut}
        disabled={!bisaLanjut}
        className={`mt-4 w-full rounded-lg py-2.5 text-sm font-semibold text-white transition ${
          bisaLanjut
            ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
            : 'bg-slate-300 cursor-not-allowed'
        }`}
      >
        Lanjut ke Jadwal Sibuk
      </button>
    </section>
  )
}