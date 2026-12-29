import type { Segment } from '../types'

// A donut chart drawn with plain SVG circles.
// Each segment is one circle where only its slice of the ring is painted.
export default function DonutChart({
  segments,
  total,
  totalLabel,
}: {
  segments: Segment[]
  total: number
  totalLabel: string
}) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1

  // Work out where each slice starts, as a fraction of the ring.
  let covered = 0
  const slices = segments.map((segment) => {
    const fraction = segment.value / sum
    const slice = { ...segment, fraction, start: covered }
    covered += fraction
    return slice
  })

  return (
    <div className="flex items-center gap-5">
      <div className="relative h-[132px] w-[132px] shrink-0">
        <svg viewBox="0 0 132 132" className="h-full w-full -rotate-90">
          <circle cx="66" cy="66" r={radius} fill="none" stroke="#edf0f6" strokeWidth="17" />
          {slices.map((slice) => (
            <circle
              key={slice.label}
              className="donut-segment"
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth="17"
              strokeDasharray={`${Math.max(slice.fraction * circumference - 2, 0)} ${circumference}`}
              strokeDashoffset={-slice.start * circumference}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[19px] font-bold tracking-tight text-slate-900">
            {total.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] font-medium tracking-wide text-slate-400">{totalLabel}</span>
        </div>
      </div>

      <ul className="min-w-0 flex-1 space-y-2">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2 text-[12.5px] text-slate-600">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
              style={{ backgroundColor: segment.color }}
            />
            <span className="truncate">
              {segment.label}{' '}
              <span className="font-semibold text-slate-800">
                ({segment.value.toLocaleString('en-IN')})
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
