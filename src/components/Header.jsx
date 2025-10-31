import { Rocket } from 'lucide-react'

function Header() {
  return (
    <header className="relative overflow-hidden py-10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="mx-auto h-full max-w-7xl">
          <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-indigo-100 blur-3xl opacity-70" />
          <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-cyan-100 blur-3xl opacity-70" />
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
            <Rocket className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Project Timeline</h1>
            <p className="mt-1 text-sm text-slate-600">A sleek Timeline/Gantt view to plan and track your work.</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
