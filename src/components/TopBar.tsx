import { Bell, ChevronRight, Search, ShieldCheck, X } from 'lucide-react'

// Top strip: breadcrumb on the left, widget search in the middle,
// account bits on the right. Search filters every widget on the page.
export default function TopBar({
  query,
  onQueryChange,
  matchCount,
}: {
  query: string
  onQueryChange: (value: string) => void
  matchCount: number | null
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#1e1b8f] text-white shadow-sm">
            <ShieldCheck size={19} strokeWidth={2.1} />
          </span>
          <nav className="hidden items-center gap-1.5 text-[13px] sm:flex" aria-label="Breadcrumb">
            <span className="font-medium text-slate-400">Home</span>
            <ChevronRight size={13} className="text-slate-300" />
            <span className="font-semibold text-[#1e1b8f]">Dashboard V2</span>
          </nav>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search anything..."
            aria-label="Search widgets"
            className="h-10 w-full rounded-full border border-slate-200 bg-slate-50/80 pl-10 pr-16 text-[13.5px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
          {query ? (
            <span className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                {matchCount} found
              </span>
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
                className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={14} />
              </button>
            </span>
          ) : (
            <kbd className="absolute right-3.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 md:block">
              /
            </kbd>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>
          <div className="hidden items-center gap-2.5 md:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-[12px] font-bold text-white">
              KA
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold text-slate-800">Kailash Aghav</span>
              <span className="block text-[11px] text-slate-400">Security Admin</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
