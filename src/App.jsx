import { useState } from 'react'
import Stepper from './components/Stepper'
import AnggotaPage from './pages/AnggotaPage'
import JadwalPage from './pages/JadwalPage'
import HasilPage from './pages/HasilPage'

export default function App() {
  // step aktif: 1 = Anggota, 2 = Jadwal Sibuk, 3 = Hasil
  const [step, setStep] = useState(1)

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
          {step === 1 && <AnggotaPage onNext={() => setStep(2)} />}
          {step === 2 && (
            <JadwalPage onBack={() => setStep(1)} onNext={() => setStep(3)} />
          )}
          {step === 3 && <HasilPage onReset={() => setStep(1)} />}
        </main>

        {/* Stepper di bawah (sementara boleh diklik untuk lompat langkah) */}
        <Stepper current={step} onGo={setStep} />

        <footer className="mt-6 text-center text-xs text-slate-400">
          Data hanya diproses di peramban kamu. Tidak ada akun, tidak ada server.
        </footer>
      </div>
    </div>
  )
}
