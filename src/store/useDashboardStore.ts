import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import seed from '../data/dashboard.json'
import type { Category, Widget } from '../types'

// One small store for the whole dashboard.
// It starts from dashboard.json and saves every change to localStorage,
// so added / removed widgets survive a page refresh.

type DashboardState = {
  categories: Category[]
  addWidget: (categoryId: string, name: string, text: string) => void
  removeWidget: (categoryId: string, widgetId: string) => void
  setWidgetVisible: (categoryId: string, widgetId: string, visible: boolean) => void
  addCategory: (name: string) => string
  resetDashboard: () => void
}

// Small helper: make a unique id from a name, e.g. "My Widget" -> "my-widget-x7k2"
const makeId = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') +
  '-' +
  Math.random().toString(36).slice(2, 6)

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      categories: seed.categories as Category[],

      // Add a brand new widget (name + text) to one category.
      addWidget: (categoryId, name, text) =>
        set((state) => ({
          categories: state.categories.map((category) =>
            category.id !== categoryId
              ? category
              : {
                  ...category,
                  widgets: [
                    ...category.widgets,
                    {
                      id: makeId(name),
                      name,
                      text,
                      kind: 'text',
                      visible: true,
                    } satisfies Widget,
                  ],
                },
          ),
        })),

      // Cross icon on a card: hide that widget from the dashboard.
      removeWidget: (categoryId, widgetId) =>
        set((state) => ({
          categories: state.categories.map((category) =>
            category.id !== categoryId
              ? category
              : {
                  ...category,
                  widgets: category.widgets.map((widget) =>
                    widget.id === widgetId ? { ...widget, visible: false } : widget,
                  ),
                },
          ),
        })),

      // Checkbox in the Add Widget panel: check = show, uncheck = remove.
      setWidgetVisible: (categoryId, widgetId, visible) =>
        set((state) => ({
          categories: state.categories.map((category) =>
            category.id !== categoryId
              ? category
              : {
                  ...category,
                  widgets: category.widgets.map((widget) =>
                    widget.id === widgetId ? { ...widget, visible } : widget,
                  ),
                },
          ),
        })),

      // Add a new empty category. Returns its id so the UI can open it.
      addCategory: (name) => {
        const id = makeId(name)
        set((state) => ({
          categories: [
            ...state.categories,
            { id, name, short: name.split(' ')[0].slice(0, 10), widgets: [] },
          ],
        }))
        return id
      },

      // Back to the original JSON, handy after experimenting.
      resetDashboard: () => set({ categories: seed.categories as Category[] }),
    }),
    { name: 'cnapp-dashboard' },
  ),
)
