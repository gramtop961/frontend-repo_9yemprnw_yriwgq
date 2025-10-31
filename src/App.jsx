import Header from './components/Header.jsx'
import Controls from './components/Controls.jsx'
import TimelinePreview from './components/TimelinePreview.jsx'
import Footer from './components/Footer.jsx'
import { useMemo, useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 't1',
      name: 'Design Phase',
      start: new Date().toISOString(),
      end: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      color: '#6366f1',
      assignee: 'Alex',
    },
    {
      id: 't2',
      name: 'API Integration',
      start: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
      color: '#22c55e',
      assignee: 'Jordan',
    },
    {
      id: 't3',
      name: 'QA & Launch',
      start: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      color: '#f97316',
      assignee: 'Sam',
    },
  ])

  const [view, setView] = useState('week')

  const { defaultStart, defaultEnd } = useMemo(() => {
    const starts = tasks.map(t => new Date(t.start).getTime())
    const ends = tasks.map(t => new Date(t.end).getTime())
    const min = Math.min(...starts)
    const max = Math.max(...ends)
    const pad = 2 * 24 * 60 * 60 * 1000
    return { defaultStart: new Date(min - pad), defaultEnd: new Date(max + pad) }
  }, [tasks])

  const [rangeStart, setRangeStart] = useState(defaultStart)
  const [rangeEnd, setRangeEnd] = useState(defaultEnd)

  const addQuickTask = () => {
    const base = Date.now()
    const offsetDays = Math.floor(Math.random() * 10)
    const durationDays = 2 + Math.floor(Math.random() * 6)
    const start = new Date(base + offsetDays * 24 * 60 * 60 * 1000)
    const end = new Date(start.getTime() + durationDays * 24 * 60 * 60 * 1000)
    const palette = ['#06b6d4', '#84cc16', '#eab308', '#ec4899', '#8b5cf6']
    const color = palette[Math.floor(Math.random() * palette.length)]
    const id = `t${tasks.length + 1}`
    setTasks(prev => ([...prev, { id, name: `Task ${prev.length + 1}`, start: start.toISOString(), end: end.toISOString(), color, assignee: 'Unassigned' }]))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
          <Controls
            view={view}
            onViewChange={setView}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            onRangeStartChange={setRangeStart}
            onRangeEndChange={setRangeEnd}
            onAddTask={addQuickTask}
          />
          <TimelinePreview tasks={tasks} view={view} rangeStart={rangeStart} rangeEnd={rangeEnd} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
