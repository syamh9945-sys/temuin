import { useState, useMemo } from 'react'

const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']

function keMenit(jamStr) {
  const [j, m] = jamStr.split(':').map(Number)
  return j * 60 + m
}

function keJamStr(totalMenit) {
  const j = String(Math.floor(totalMenit / 60)).padStart(2, '0')
  const m = String(totalMenit % 60).padStart(2, '0')
  return `${j}:${m}`
}

export default function HasilPage({ namaKelompok, anggota, jadwal, onBack, onReset }) {
  const [durasi, setDurasi] = useState(60)
  const [minPeserta, setMinPeserta] = useState(anggota.length)
  const [jamMulaiCari, setJamMulaiCari] = useState('08:00')
  const [jamSelesaiCari, setJamSelesaiCari] = useState('17:00')
  const [tersalin, setTersalin] = useState(false)

  const rekomendasi = useMemo(() => {
    const startMin = keMenit(jamMulaiCari)
    const endMin = keMenit(jamSelesaiCari)
    if (endMin <= startMin || anggota.length === 0) return []

    const kandidat = []

    HARI.forEach((hari, idxHari) => {
      // Cek setiap kelipatan 30 menit
      for (let t = startMin; t + durasi <= endMin; t += 30) {
        const slotStart = t
        const slotEnd = t + durasi

        const hadir = []
        const tidakHadir = []

        anggota.forEach((a) => {
          const info = jadwal[a.kode]
          if (!info || info.tanpaJadwal) {
            hadir.push(a.nama)
            return
          }

          const bentrok = info.blok.some((b) => {
            if (b.hari !== hari) return false
            const bStart = keMenit(b.mulai)
            const bEnd = keMenit(b.selesai)
            return slotStart < bEnd && slotEnd > bStart
          })

          if (bentrok) {
            tidakHadir.push(a.nama)
          } else {
            hadir.push(a.nama)
          }
        })

        if (hadir.length >= minPeserta) {
          kandidat.push({
            hari,
            idxHari,
            slotStart,
            slot: `${hari}, ${keJamStr(slotStart)}–${keJamStr(slotEnd)}`,
            hadir,
            tidakHadir,
            jumlahHadir: hadir.length,
          })
        }
      }
    })

    // Urutkan berdasarkan jumlah peserta terbanyak, lalu hari & jam paling awal
    kandidat.sort((a, b) => {
      if (b.jumlahHadir !== a.jumlahHadir) return b.jumlahHadir - a.jumlahHadir
      if (a.idxHari !== b.idxHari) return a.idxHari - b.idxHari
      return a.slotStart - b.slotStart
    })

    // Ambil maksimal 3 opsi teratas yang tidak bertumpuk persis
    const teratas = []
    for (const item of kandidat) {
      const terlaluDekat = teratas.some(
        (pilih) =>
          pilih.hari === item.hari && Math.abs(pilih.slotStart - item.slotStart) < durasi
      )
      if (!terlaluDekat) {
        teratas.push(item)
      }
      if (teratas.length === 3) break
    }

    return teratas.map((item, idx) => ({
      ...item,
      label: idx === 0 ? 'Terbaik' : `Opsi Alternatif ${idx}`,
      jumlahTeks: `${item.jumlahHadir} dari ${anggota.length} anggota`,
    }))
  }, [anggota, jadwal, durasi, minPeserta, jamMulaiCari, jamSelesaiCari])

  const handleSalinHasil = async () => {
    const judul = namaKelompok ? `*Jadwal Temu ${namaKelompok}*` : '*Jadwal Temu Kelompok*'
    const isi =
      rekomendasi.length === 0
        ? 'Belum ditemukan waktu yang cocok.'
        : rekomendasi
            .map(
              (r, i) =>
                `${i + 1}. [${r.label}] ${r.slot} (${r.jumlahTeks})\n   Hadir: ${r.hadir.join(', ')}${
                  r.tidakHadir.length > 0 ? `\n   Berhalangan: ${r.tidakHadir.join(', ')}` : ''
                }`
            )
            .join('\n\n')

    await navigator.clipboard.writeText(`${judul}\n\n${isi}`)
    setTersalin(true)
    setTimeout(() => setTersalin(false), 2500)
  }

  return (
    <section>
      <p className="text-xs font-semibold text-slate-500">LANGKAH 3 DARI 3</p>
      <h2 className="text-xl font-bold mt-1">Hasil Rekomendasi Waktu</h2>
      <p className="text-sm text-slate-600 mt-1">
        Waktu temu optimal dihitung otomatis dari jadwal kosong{' '}
        <strong>{namaKelompok || 'kelompok'}</strong>.
      </p>

      {/* Pengaturan pencarian */}
      <div className="mt-4 rounded-lg border border-slate-100 p-3">
        <p className="text-sm font-semibold">Pengaturan Pencarian</p>
        <div className="mt-2 grid grid-cols-2 gap-3 text-xs text-slate-500">
          <label>
            Durasi Pertemuan
            <select
              value={durasi}
              onChange={(e) => setDurasi(Number(e.target.value))}
              className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900"
            >
              <option value={30}>30 menit</option>
              <option value={60}>1 Jam</option>
              <option value={90}>1,5 Jam</option>
              <option value={120}>2 Jam</option>
            </select>
          </label>
          <label>
            Minimal Peserta
            <select
              value={minPeserta}
              onChange={(e) => setMinPeserta(Number(e.target.value))}
              className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900"
            >
              {Array.from({ length: Math.max(1, anggota.length - 1) }, (_, i) => i + 2).map(
                (jml) => (
                  <option key={jml} value={jml}>
                    {jml} Peserta {jml === anggota.length ? '(Semua)' : ''}
                  </option>
                )
              )}
            </select>
          </label>
          <label>
            Pencarian mulai
            <input
              type="time"
              value={jamMulaiCari}
              onChange={(e) => setJamMulaiCari(e.target.value)}
              className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900"
            />
          </label>
          <label>
            Pencarian selesai
            <input
              type="time"
              value={jamSelesaiCari}
              onChange={(e) => setJamSelesaiCari(e.target.value)}
              className="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900"
            />
          </label>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">
          Hasil otomatis diperbarui setiap pengaturan diubah • Zona waktu: WIB (UTC+7)
        </p>
      </div>

      {/* Kartu rekomendasi */}
      <div className="mt-4 space-y-3">
        {rekomendasi.length === 0 ? (
          <div className="rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4 text-center text-xs text-amber-800">
            Tidak ada waktu yang memenuhi syarat. Coba turunkan <strong>Minimal Peserta</strong>,
            perkecil <strong>Durasi Pertemuan</strong>, atau perluas jam pencarian.
          </div>
        ) : (
          rekomendasi.map((r, i) => (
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
                <span className="text-xs text-slate-500">{r.jumlahTeks}</span>
              </div>
              <p className="mt-2 text-base font-bold">{r.slot}</p>
              <p className="text-xs text-slate-600">Hadir: {r.hadir.join(', ')}</p>
              {r.tidakHadir.length > 0 && (
                <p className="text-xs text-red-500">Tidak hadir: {r.tidakHadir.join(', ')}</p>
              )}
            </div>
          ))
        )}
      </div>

      <button
        type="button"
        onClick={handleSalinHasil}
        disabled={rekomendasi.length === 0}
        className={`mt-4 w-full rounded-lg py-2.5 text-sm font-semibold text-white transition ${
          rekomendasi.length === 0
            ? 'bg-slate-300 cursor-not-allowed'
            : tersalin
              ? 'bg-emerald-600 cursor-pointer'
              : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
        }`}
      >
        {tersalin ? '✓ Hasil Tersalin ke Clipboard!' : 'Salin Hasil'}
      </button>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          ← Ubah Jadwal
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          Ulangi dari Awal
        </button>
      </div>
    </section>
  )
}