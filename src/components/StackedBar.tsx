import type { Segment } from '../types'

// One horizontal bar split into coloured parts, sized by value.
// Used for severity breakdowns like Critical / High / Medium / Low.
export default function StackedBar({
  segments,
  total,
  totalLabel,
}: {
  segments: Segment[]
  total: number
  totalLabel: string
}) {
  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1

  return (
    <div>
      <p className="text-[13px] text-slate-500">
        <span className="mr-1.5 text-[17px] font-bold tracking-tight text-slate-900">
          {total.toLocaleString('en-IN')}
        </span>
        {totalLabel}
      </p>

      <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
        {segments.map((segment) => (
          <div
            key={segment.label}
            title={`${segment.label}: ${segment.value}`}
            className="h-full transition-all duration-700"
            style={{
              width: `${(segment.value / sum) * 100}%`,
              backgroundColor: segment.color,
            }}
          />
        ))}
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2 text-[12.5px] text-slate-600">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
              style={{ backgroundColor: segment.color }}
            />
            {segment.label}
            <span className="font-semibold text-slate-800">({segment.value})</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
