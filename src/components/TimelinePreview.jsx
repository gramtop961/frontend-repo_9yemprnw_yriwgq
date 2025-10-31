import { useMemo, useRef, useEffect } from 'react'

const DAY = 24 * 60 * 60 * 1000

function rangeDays(start, end) {
  const s = new Date(start)
  const e = new Date(end)
  s.setHours(0, 0, 0, 0)
  e.setHours(0, 0, 0, 0)
  const days = []
  for (let t = s.getTime(); t <= e.getTime(); t += DAY) {
    days.push(new Date(t))
  }
  return days
}

function formatDay(d) {
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

function TimelinePreview({ tasks, view, rangeStart, rangeEnd }) {
  const containerRef = useRef(null)

  const { days, colWidth, totalWidth } = useMemo(() => {
    const daysArr = rangeDays(rangeStart, rangeEnd)
    const width = view === 'day' ? 96 : view === 'week' ? 64 : 32
    return {
      days: daysArr,
      colWidth: width,
      totalWidth: Math.max(600, daysArr.length * width),
    }
  }, [rangeStart, rangeEnd, view])

  useEffect(() => {
    // Scroll near to the first task start for a better initial view
    if (!containerRef.current || tasks.length === 0) return
    const firstStart = Math.min(...tasks.map(t => new Date(t.start).getTime()))
    const daysFromStart = Math.floor((firstStart - new Date(rangeStart).getTime()) / DAY)
    const x = clamp(daysFromStart * colWidth - 200, 0, totalWidth)
    containerRef.current.scrollTo({ left: x, behavior: 'smooth' })
  }, [tasks, rangeStart, colWidth, totalWidth])

  const startMs = new Date(rangeStart).getTime()

  return (
    <section className="w-full">
      <div className="grid grid-cols-12 gap-6 p-4">
        <div className="col-span-12 xl:col-span-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">Summary</h3>
            <p className="mt-1 text-sm text-slate-600">{tasks.length} tasks shown from {new Date(rangeStart).toLocaleDateString()} to {new Date(rangeEnd).toLocaleDateString()}.</p>
            <ul className="mt-3 space-y-2">
              {tasks.slice(0, 5).map((t) => (
                <li key={t.id} className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-3 py-2">
                  <span className="text-sm font-medium text-slate-800">{t.name}</span>
                  <span className="text-xs text-slate-500">{new Date(t.start).toLocaleDateString()} → {new Date(t.end).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-span-12 xl:col-span-9">
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            {/* Header scale */}
            <div className="border-b border-slate-200 bg-slate-50/70">
              <div className="relative overflow-x-auto" ref={containerRef}>
                <div className="min-w-full" style={{ width: totalWidth }}>
                  <div className="flex text-xs text-slate-600">
                    {days.map((d, i) => (
                      <div key={i} className="flex-none border-l border-slate-200 px-2 py-2 text-center" style={{ width: colWidth }}>
                        {formatDay(d)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="relative">
              <div className="relative overflow-x-auto" ref={containerRef}>
                <div className="relative" style={{ width: totalWidth }}>
                  {/* Vertical grid lines */}
                  <div className="pointer-events-none absolute inset-0">
                    <div className="flex h-full">
                      {days.map((_, i) => (
                        <div key={i} className={`flex-none border-l ${i % 7 === 0 ? 'border-slate-300' : 'border-slate-100'}`} style={{ width: colWidth }} />
                      ))}
                    </div>
                  </div>

                  {/* Task rows */}
                  <div className="relative">
                    {tasks.map((t, row) => {
                      const s = new Date(t.start).getTime()
                      const e = new Date(t.end).getTime()
                      const left = ((s - startMs) / DAY) * colWidth
                      const width = Math.max(((e - s) / DAY) * colWidth, 6)
                      return (
                        <div key={t.id} className="group flex h-12 items-center border-b border-slate-100">
                          <div className="absolute left-0 -translate-y-6 px-3 text-xs text-slate-500">
                            {t.name}
                          </div>
                          <div
                            className="relative h-3 rounded-full shadow-sm transition-[transform,box-shadow] group-hover:shadow-md"
                            style={{
                              position: 'absolute',
                              left: left,
                              width: width,
                              backgroundColor: t.color || '#64748b',
                            }}
                            title={`${t.name}: ${new Date(t.start).toLocaleDateString()} → ${new Date(t.end).toLocaleDateString()}`}
                          >
                            <div className="absolute -top-6 left-0 rounded bg-slate-900/90 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
                              {t.assignee || 'Unassigned'}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TimelinePreview
