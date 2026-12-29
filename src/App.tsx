import { useEffect, useMemo, useRef, useState } from 'react'
import { CalendarClock, CheckCircle2, EllipsisVertical, Plus, RefreshCw, SearchX } from 'lucide-react'
import TopBar from './components/TopBar'
import WidgetCard from './components/WidgetCard'
import AddWidgetDrawer from './components/AddWidgetDrawer'
import { useDashboardStore } from './store/useDashboardStore'

// The CNAPP Dashboard page.
// Everything on screen comes from the store, which starts as dashboard.json.
export default function App() {
  const categories = useDashboardStore((state) => state.categories)
  const removeWidget = useDashboardStore((state) => state.removeWidget)
  const resetDashboard = useDashboardStore((state) => state.resetDashboard)

  const [query, setQuery] = useState('')
  const [drawerCategory, setDrawerCategory] = useState<string | null>(null)
  const [range, setRange] = useState('Last 2 days')
  const [refreshing, setRefreshing] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const showToast = (message: string) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }

  // Press "/" anywhere to jump into search, like most pro dashboards.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (event.key === '/' && !/INPUT|TEXTAREA/.test(target.tagName)) {
        event.preventDefault()
        document.querySelector<HTMLInputElement>('input[aria-label="Search widgets"]')?.focus()
      }
      if (event.key === 'Escape') {
        setDrawerCategory(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Search looks inside widget name, widget text and category name.
  const searching = query.trim().length > 0
  const visibleCategories = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return categories
      .map((category) => ({
        ...category,
        widgets: category.widgets.filter(
          (widget) =>
            widget.visible &&
            (!needle ||
              widget.name.toLowerCase().includes(needle) ||
              widget.text.toLowerCase().includes(needle) ||
              category.name.toLowerCase().includes(needle)),
        ),
      }))
      .filter((category) => !searching || category.widgets.length > 0)
  }, [categories, query, searching])

  const matchCount = searching
    ? visibleCategories.reduce((acc, category) => acc + category.widgets.length, 0)
    : null

  const handleRefresh = () => {
    setRefreshing(true)
    window.setTimeout(() => {
      setRefreshing(false)
      showToast('Dashboard refreshed')
    }, 700)
  }

  return (
    <div className="min-h-screen">
      <TopBar query={query} onQueryChange={setQuery} matchCount={matchCount} />

      <main className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 lg:px-10">
        {/* Page heading + actions, same arrangement as the reference */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="mr-auto">
            <h1 className="text-[19px] font-bold tracking-tight text-slate-900">CNAPP Dashboard</h1>
            <p className="mt-0.5 text-[12.5px] text-slate-400">
              Cloud security posture across accounts, workloads and images.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDrawerCategory(categories[0].id)}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-[13px] font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-[#1e1b8f] active:scale-[0.98]"
          >
            Add Widget <Plus size={15} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            onClick={handleRefresh}
            aria-label="Refresh dashboard"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 shadow-sm transition hover:text-[#1e1b8f] active:scale-[0.98]"
          >
            <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="More actions"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 shadow-sm transition hover:text-[#1e1b8f] active:scale-[0.98]"
            >
              <EllipsisVertical size={15} />
            </button>
            {menuOpen && (
              <div className="animate-rise absolute right-0 top-11 z-20 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    resetDashboard()
                    setMenuOpen(false)
                    showToast('Dashboard reset to the original JSON')
                  }}
                  className="w-full rounded-lg px-3 py-2 text-left text-[13px] font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Reset dashboard
                </button>
                <p className="px-3 pb-2 pt-1 text-[11.5px] leading-relaxed text-slate-400">
                  Restores every widget from dashboard.json.
                </p>
              </div>
            )}
          </div>

          <label className="flex h-9 items-center gap-2 rounded-lg border border-indigo-200 bg-white pl-3 pr-2 shadow-sm">
            <CalendarClock size={15} className="text-[#1e1b8f]" />
            <select
              value={range}
              onChange={(event) => {
                setRange(event.target.value)
                showToast(`Showing data for: ${event.target.value}`)
              }}
              aria-label="Time range"
              className="cursor-pointer bg-transparent text-[13px] font-semibold text-[#1e1b8f] outline-none"
            >
              {['Last 2 days', 'Last 7 days', 'Last 30 days', 'Last 90 days'].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>

        {/* Search came up empty */}
        {searching && matchCount === 0 && (
          <div className="animate-rise mt-14 flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-slate-300 shadow-sm">
              <SearchX size={26} strokeWidth={1.7} />
            </span>
            <h2 className="mt-4 text-[15px] font-semibold text-slate-800">
              No widgets match “{query.trim()}”
            </h2>
            <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-slate-400">
              Try a widget name like “Cloud Accounts”, or a word from its description.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-5 h-9 rounded-lg bg-[#1e1b8f] px-4 text-[13px] font-semibold text-white transition hover:bg-[#17136e]"
            >
              Clear search
            </button>
          </div>
        )}

        {/* One section per category, widgets in a 3-column grid */}
        {visibleCategories.map((category, categoryIndex) => (
          <section key={category.id} className="mt-8">
            <div className="flex items-baseline gap-2.5">
              <h2 className="text-[13.5px] font-bold tracking-tight text-slate-800">
                {category.name}
                {category.id === 'cwpp' ? ':' : ''}
              </h2>
              <span className="text-[11.5px] font-medium text-slate-400">
                {category.widgets.length} {category.widgets.length === 1 ? 'widget' : 'widgets'}
              </span>
            </div>

            <div className="mt-3.5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {category.widgets.map((widget, widgetIndex) => (
                <div
                  key={widget.id}
                  className="animate-rise"
                  style={{ animationDelay: `${(categoryIndex * 3 + widgetIndex) * 55}ms` }}
                >
                  <WidgetCard
                    widget={widget}
                    onRemove={() => {
                      removeWidget(category.id, widget.id)
                      showToast(`"${widget.name}" removed — re-add it from Add Widget`)
                    }}
                  />
                </div>
              ))}

              {/* The empty "+ Add Widget" card at the end of each row */}
              {!searching && (
                <button
                  type="button"
                  onClick={() => setDrawerCategory(category.id)}
                  className="group flex min-h-[212px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300/90 bg-white/50 text-slate-400 transition duration-300 hover:border-indigo-300 hover:bg-white hover:text-[#1e1b8f]"
                >
                  <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-semibold shadow-sm transition group-hover:border-indigo-200">
                    <Plus size={15} strokeWidth={2.4} /> Add Widget
                  </span>
                  <span className="text-[11.5px]">to {category.name}</span>
                </button>
              )}
            </div>
          </section>
        ))}

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-[12px] text-slate-400">
          <p>CNAPP Dashboard · Built with React, TypeScript and Zustand</p>
          <p>Every widget above is rendered from one JSON file.</p>
        </footer>
      </main>

      {drawerCategory && (
        <AddWidgetDrawer
          initialCategoryId={drawerCategory}
          onClose={() => setDrawerCategory(null)}
          onToast={showToast}
        />
      )}

      {toast && (
        <div className="animate-rise fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 py-2.5 pl-3.5 pr-5 text-[13px] font-medium text-white shadow-2xl">
          <CheckCircle2 size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  )
}
