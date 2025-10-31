import { CalendarDays, Plus, ZoomIn, ZoomOut } from 'lucide-react'

function Controls({
  view,
  onViewChange,
  rangeStart,
  rangeEnd,
  onRangeStartChange,
  onRangeEndChange,
  onAddTask,
}) {
  const formatInput = (d) => new Date(d).toISOString().slice(0, 10)

  const shiftRange = (days) => {
    const ms = days * 24 * 60 * 60 * 1000
    onRangeStartChange(new Date(new Date(rangeStart).getTime() + ms))
    onRangeEndChange(new Date(new Date(rangeEnd).getTime() + ms))
  }

  const zoom = (direction) => {
    const start = new Date(rangeStart)
    const end = new Date(rangeEnd)
    const span = end.getTime() - start.getTime()
    const delta = Math.round(span * 0.15)
    if (direction === 'in') {
      onRangeStartChange(new Date(start.getTime() + delta))
      onRangeEndChange(new Date(end.getTime() - delta))
    } else {
      onRangeStartChange(new Date(start.getTime() - delta))
      onRangeEndChange(new Date(end.getTime() + delta))
    }
  }

  return (
    <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
          {['day', 'week', 'month'].map((v) => (
            <button
              key={v}
              onClick={() => onViewChange(v)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                view === v ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {v[0].toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
        <div className="hidden sm:flex items-center gap-1">
          <button onClick={() => zoom('out')} className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 shadow-sm">
            <ZoomOut className="h-4 w-4" />
            Zoom out
          </button>
          <button onClick={() => zoom('in')} className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 shadow-sm">
            <ZoomIn className="h-4 w-4" />
            Zoom in
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col sm:flex-row sm:items-center gap-2 sm:justify-end">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-700 shadow-sm">
            <CalendarDays className="h-4 w-4" />
            Range
          </span>
          <input
            type="date"
            value={formatInput(rangeStart)}
            onChange={(e) => onRangeStartChange(new Date(e.target.value))}
            className="w-[10.5rem] rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <span className="text-slate-400">—</span>
          <input
            type="date"
            value={formatInput(rangeEnd)}
            onChange={(e) => onRangeEndChange(new Date(e.target.value))}
            className="w-[10.5rem] rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1 sm:ml-2">
          <button onClick={() => shiftRange(-7)} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 shadow-sm">
            -7d
          </button>
          <button onClick={() => shiftRange(-1)} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 shadow-sm">
            -1d
          </button>
          <button onClick={() => shiftRange(1)} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 shadow-sm">
            +1d
          </button>
          <button onClick={() => shiftRange(7)} className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 shadow-sm">
            +7d
          </button>
        </div>

        <button onClick={onAddTask} className="inline-flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700">
          <Plus className="h-4 w-4" />
          Add task
        </button>
      </div>
    </div>
  )
}

export default Controls
