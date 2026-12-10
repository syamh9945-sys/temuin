const STEPS = [
  { n: 1, label: 'Anggota' },
  { n: 2, label: 'Jadwal' },
  { n: 3, label: 'Hasil' },
]

export default function Stepper({ current, onGo }) {
  return (
    <nav className="mt-4 flex justify-between bg-white rounded-2xl shadow-md px-6 py-3">
      {STEPS.map((s) => {
        const active = s.n === current
        return (
          <button
            key={s.n}
            onClick={() => onGo(s.n)}
            className="flex flex-col items-center gap-1 cursor-pointer"
          >
            <span
              className={
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ' +
                (active
                  ? 'bg-blue-600 text-white'
                  : s.n < current
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-slate-100 text-slate-400')
              }
            >
              {s.n}
            </span>
            <span
              className={
                'text-xs ' +
                (active ? 'font-semibold text-blue-700' : 'text-slate-500')
              }
            >
              {s.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
