import { useState } from 'react'
import Stepper from './components/Stepper'
import AnggotaPage from './pages/AnggotaPage'
import JadwalPage from './pages/JadwalPage'
import HasilPage from './pages/HasilPage'

export default function App() {
  // step aktif: 1 = Anggota, 2 = Jadwal Sibuk, 3 = Hasil
  const [step, setStep] = useState(1)
  const [namaKelompok, setNamaKelompok] = useState('')
  const [anggota, setAnggota] = useState([])
  // Format jadwal: { [kodeAnggota]: { tanpaJadwal: false, blok: [{ id, hari, mulai, selesai }] } }
  const [jadwal, setJadwal] = useState({})

  const handleSimpanAnggota = ({ namaKelompokBaru, daftarAnggota }) => {
    setNamaKelompok(namaKelompokBaru)
    setAnggota(daftarAnggota)

    // Inisialisasi jadwal kosong hanya untuk anggota yang belum punya data
    setJadwal((prev) => {
      const next = {}
      daftarAnggota.forEach((a) => {
        next[a.kode] = prev[a.kode] || {
          tanpaJadwal: false,
          blok: [{ id: `blok-${a.kode}-1`, hari: 'Senin', mulai: '08:00', selesai: '10:00' }],
        }
      })
      return next
    })

    setStep(2)
  }

  const handleReset = () => {
    setNamaKelompok('')
    setAnggota([])
    setJadwal({})
    setStep(1)
  }

  return (
    <div className="min-h-screen flex justify-center px-4 py-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <header className="mb-4">
          <p className="text-xs font-semibold tracking-widest text-slate-500">
            KOORDINASI STUDI
          </p>
          <h1 className="text-2xl font-bold text-blue-700">TemuIn</h1>
        </header>

        {/* Kartu utama */}
        <main className="bg-white rounded-2xl shadow-md p-5">
          {step === 1 && (
            <AnggotaPage
              initialNamaKelompok={namaKelompok}
              initialAnggota={anggota}
              onNext={handleSimpanAnggota}
            />
          )}
          {step === 2 && (
            <JadwalPage
              anggota={anggota}
              jadwal={jadwal}
              setJadwal={setJadwal}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}
          {step === 3 && (
            <HasilPage
              namaKelompok={namaKelompok}
              anggota={anggota}
              jadwal={jadwal}
              onBack={() => setStep(2)}
              onReset={handleReset}
            />
          )}
        </main>

        {/* Stepper di bawah */}
        <Stepper
          current={step}
          onGo={(targetStep) => {
            if (targetStep === 1 || anggota.length >= 2) setStep(targetStep)
          }}
        />

        <footer className="mt-6 text-center text-xs text-slate-400">
          Data hanya diproses di peramban kamu. Tidak ada akun, tidak ada server.
        </footer>
      </div>
    </div>
  )
}