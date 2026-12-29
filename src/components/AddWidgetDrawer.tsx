import { useMemo, useState } from 'react'
import { Check, FolderPlus, Plus, X } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'

// The right-hand "Add Widget" panel from the reference design.
// - Tabs switch between categories (CSPM, CWPP, Image, Ticket...)
// - Unchecking a widget and pressing Confirm removes it from the dashboard
// - The form at the bottom creates a brand new widget (name + text)
export default function AddWidgetDrawer({
  initialCategoryId,
  onClose,
  onToast,
}: {
  initialCategoryId: string
  onClose: () => void
  onToast: (message: string) => void
}) {
  const categories = useDashboardStore((state) => state.categories)
  const addWidget = useDashboardStore((state) => state.addWidget)
  const setWidgetVisible = useDashboardStore((state) => state.setWidgetVisible)
  const addCategory = useDashboardStore((state) => state.addCategory)

  const [activeId, setActiveId] = useState(initialCategoryId)
  // Draft checkbox state: widgetId -> checked. Applied only on Confirm.
  const [draft, setDraft] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      categories.flatMap((category) =>
        category.widgets.map((widget) => [widget.id, widget.visible]),
      ),
    ),
  )
  const [newName, setNewName] = useState('')
  const [newText, setNewText] = useState('')
  const [newCategory, setNewCategory] = useState('')
  const [showCategoryForm, setShowCategoryForm] = useState(false)

  const active = useMemo(
    () => categories.find((category) => category.id === activeId) ?? categories[0],
    [categories, activeId],
  )

  const isChecked = (widgetId: string, fallback: boolean) => draft[widgetId] ?? fallback

  // Confirm: write every checkbox change back to the store, then close.
  const handleConfirm = () => {
    let changed = 0
    categories.forEach((category) =>
      category.widgets.forEach((widget) => {
        const next = isChecked(widget.id, widget.visible)
        if (next !== widget.visible) {
          setWidgetVisible(category.id, widget.id, next)
          changed += 1
        }
      }),
    )
    onToast(changed ? 'Dashboard updated' : 'No changes made')
    onClose()
  }

  // Create a new widget in the active category, straight away.
  const handleCreate = () => {
    if (!newName.trim() || !newText.trim()) return
    addWidget(active.id, newName.trim(), newText.trim())
    onToast(`"${newName.trim()}" added to ${active.name}`)
    setNewName('')
    setNewText('')
  }

  const handleAddCategory = () => {
    if (!newCategory.trim()) return
    const id = addCategory(newCategory.trim())
    setActiveId(id)
    setNewCategory('')
    setShowCategoryForm(false)
    onToast(`Category "${newCategory.trim()}" created`)
  }

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Add Widget">
      <button
        type="button"
        aria-label="Close panel"
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]"
      />

      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-[520px] flex-col bg-white shadow-2xl">
        <div className="flex h-[52px] shrink-0 items-center justify-between bg-[#1e1b8f] px-5">
          <h2 className="text-[14px] font-semibold tracking-tight text-white">Add Widget</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-indigo-200 transition hover:bg-white/10 hover:text-white"
          >
            <X size={17} />
          </button>
        </div>

        <div className="nice-scroll flex-1 overflow-y-auto px-5 py-5">
          <p className="text-[13px] leading-relaxed text-slate-500">
            Personalise your dashboard by adding the following widget
          </p>

          {/* Category tabs */}
          <div className="mt-4 flex flex-wrap items-center gap-1 border-b border-slate-200">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={`-mb-px border-b-2 px-3 pb-2.5 pt-1 text-[13px] font-semibold transition ${
                  category.id === active.id
                    ? 'border-[#1e1b8f] text-[#1e1b8f]'
                    : 'border-transparent text-slate-400 hover:text-slate-700'
                }`}
              >
                {category.short}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowCategoryForm((value) => !value)}
              className="mb-1.5 ml-auto flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold text-indigo-600 transition hover:bg-indigo-50"
            >
              <FolderPlus size={14} /> Category
            </button>
          </div>

          {showCategoryForm && (
            <div className="animate-rise mt-4 flex gap-2">
              <input
                value={newCategory}
                onChange={(event) => setNewCategory(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleAddCategory()}
                placeholder="New category name, e.g. Identity Dashboard"
                className="h-10 flex-1 rounded-lg border border-slate-200 px-3 text-[13px] outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="h-10 rounded-lg bg-[#1e1b8f] px-4 text-[13px] font-semibold text-white transition hover:bg-[#17136e]"
              >
                Add
              </button>
            </div>
          )}

          {/* Widget checklist for the active category */}
          <div className="mt-4 space-y-2">
            {active.widgets.length === 0 && (
              <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-[13px] text-slate-400">
                No widgets in {active.name} yet. Create the first one below.
              </p>
            )}
            {active.widgets.map((widget) => {
              const checked = isChecked(widget.id, widget.visible)
              return (
                <label
                  key={widget.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 transition ${
                    checked
                      ? 'border-indigo-200 bg-indigo-50/50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) =>
                      setDraft((prev) => ({ ...prev, [widget.id]: event.target.checked }))
                    }
                    className="peer sr-only"
                  />
                  <span
                    className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition ${
                      checked
                        ? 'border-[#1e1b8f] bg-[#1e1b8f] text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check size={12} strokeWidth={3.2} />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block truncate text-[13.5px] font-medium ${
                        checked ? 'text-slate-800' : 'text-slate-400 line-through'
                      }`}
                    >
                      {widget.name}
                    </span>
                    <span className="block truncate text-[11.5px] text-slate-400">
                      {checked ? 'Shown on dashboard' : 'Hidden — confirm to remove'}
                    </span>
                  </span>
                </label>
              )
            })}
          </div>

          {/* Create a new widget */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="text-[13.5px] font-semibold tracking-tight text-slate-800">
              Create a new widget
            </h3>
            <p className="mt-1 text-[12.5px] text-slate-400">
              It will be added to <span className="font-semibold text-slate-600">{active.name}</span>.
            </p>

            <label className="mt-4 block text-[12px] font-semibold text-slate-600">
              Widget name
              <input
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                placeholder="e.g. Exposed Storage Buckets"
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 px-3 text-[13.5px] font-normal outline-none transition placeholder:text-slate-300 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
            </label>

            <label className="mt-4 block text-[12px] font-semibold text-slate-600">
              Widget text
              <textarea
                value={newText}
                onChange={(event) => setNewText(event.target.value)}
                placeholder="What does this widget tell the team? A line or two is perfect."
                rows={3}
                className="mt-1.5 w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-[13.5px] font-normal leading-relaxed outline-none transition placeholder:text-slate-300 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
            </label>

            <button
              type="button"
              onClick={handleCreate}
              disabled={!newName.trim() || !newText.trim()}
              className="mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 text-[13.5px] font-semibold text-[#1e1b8f] transition enabled:hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={16} strokeWidth={2.4} /> Add Widget to {active.short}
            </button>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 bg-white px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-slate-300 px-5 text-[13.5px] font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="h-10 rounded-lg bg-[#1e1b8f] px-6 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#17136e] active:scale-[0.98]"
          >
            Confirm
          </button>
        </div>
      </aside>
    </div>
  )
}
