import { BarChart3, X } from 'lucide-react'
import type { Widget } from '../types'
import DonutChart from './DonutChart'
import StackedBar from './StackedBar'

// One widget card. The cross icon removes it from its category.
// What shows inside depends on widget.kind: donut, bar, empty or text.
export default function WidgetCard({
  widget,
  onRemove,
}: {
  widget: Widget
  onRemove: () => void
}) {
  return (
    <article className="group relative flex min-h-[212px] flex-col rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_8px_24px_-16px_rgba(16,24,40,0.18)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_16px_32px_-16px_rgba(16,24,40,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[13.5px] font-semibold tracking-tight text-slate-800">
          {widget.name}
        </h3>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${widget.name}`}
          title="Remove widget"
          className="-mr-1.5 -mt-1.5 rounded-full p-1.5 text-slate-300 opacity-0 transition hover:bg-red-50 hover:text-red-500 focus:opacity-100 group-hover:opacity-100 max-lg:opacity-60"
        >
          <X size={15} strokeWidth={2.4} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-center py-4">
        {widget.kind === 'donut' && widget.segments && (
          <DonutChart
            segments={widget.segments}
            total={widget.total ?? 0}
            totalLabel={widget.totalLabel ?? 'Total'}
          />
        )}

        {widget.kind === 'bar' && widget.segments && (
          <StackedBar
            segments={widget.segments}
            total={widget.total ?? 0}
            totalLabel={widget.totalLabel ?? 'Total'}
          />
        )}

        {widget.kind === 'empty' && (
          <div className="flex flex-col items-center gap-2.5 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-300">
              <BarChart3 size={22} strokeWidth={1.6} />
            </span>
            <p className="text-[12.5px] font-medium text-slate-400">No Graph data available!</p>
          </div>
        )}

        {widget.kind === 'text' && (
          <p className="text-[13.5px] leading-relaxed text-slate-600">{widget.text}</p>
        )}
      </div>

      {widget.kind !== 'text' && (
        <p className="line-clamp-2 border-t border-slate-100 pt-3 text-[12px] leading-relaxed text-slate-400">
          {widget.text}
        </p>
      )}
    </article>
  )
}
