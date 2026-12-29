# CNAPP Dashboard

**Live demo:** https://accuknox-frontend-dashboard.vercel.app  
**GitHub:** https://github.com/kailash1354/accuknox-frontend-dashboard

A dynamic cloud-security dashboard built for the AccuKnox Frontend Trainee assignment.
The whole page — every category and every widget — is rendered from **one JSON file**,
and users can add, remove and search widgets live.


## Features

- **JSON-driven dashboard** — categories (CSPM Executive Dashboard, CWPP Dashboard,
  Registry Scan, Ticket Dashboard), each holding multiple widgets, all defined in
  `src/data/dashboard.json`.
- **Add a widget dynamically** — click **+ Add Widget** (top bar, or the dashed card at
  the end of any category), enter a **widget name** and **widget text**, and it is added
  to that category instantly.
- **Remove a widget two ways**
  - the **✕ cross icon** on the widget card, or
  - open **Add Widget**, **uncheck** the widget in its category list, press **Confirm**.
  - Removed widgets can be brought back any time by re-checking them.
- **Search all widgets** — the top search bar filters live across widget name, widget
  text and category name, with a match count and a friendly empty state. Press `/` to jump into search.
- **Add a new category** from inside the Add Widget panel.
- **Charts without a chart library** — donut and stacked-bar charts are hand-drawn SVG/CSS,
  so the bundle stays light.
- **State persists** — every add/remove is saved to `localStorage`, so the dashboard
  looks the same after a refresh. **⋮ menu → Reset dashboard** restores the original JSON.
- **Responsive** — 3-column grid on desktop, 2 on tablet, 1 on mobile; the Add Widget
  panel becomes a full-width drawer on small screens.

## Tech stack

| Piece | Choice |
|---|---|
| UI | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS 4, Inter font |
| State management | Zustand (with `localStorage` persistence) |
| Icons | Lucide |
| Charts | Custom SVG donut + CSS stacked bar (no chart library) |

## Run it locally

You need **Node.js 18 or newer** (check with `node -v`).

```bash
# 1. Clone the repository
git clone https://github.com/kailash1354/accuknox-frontend-dashboard.git
cd accuknox-frontend-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL Vite prints — by default **http://localhost:5173**.

Other commands:

```bash
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build locally
```

## How it works

### The JSON

`src/data/dashboard.json` is the single source of truth for the first paint:

```json
{
  "categories": [
    {
      "id": "cspm",
      "name": "CSPM Executive Dashboard",
      "short": "CSPM",
      "widgets": [
        {
          "id": "cloud-accounts",
          "name": "Cloud Accounts",
          "text": "Connected cloud accounts are scanned continuously...",
          "kind": "donut",
          "visible": true,
          "total": 4,
          "totalLabel": "Total",
          "segments": [
            { "label": "Connected", "value": 2, "color": "#4f6df5" },
            { "label": "Not Connected", "value": 2, "color": "#dbe4fb" }
          ]
        }
      ]
    }
  ]
}
```

Widget `kind` decides what the card shows: `donut`, `bar`, `empty`
("No Graph data available!") or `text` (used for widgets a user creates).

### The store

`src/store/useDashboardStore.ts` is a small Zustand store. It starts from the JSON and
exposes four actions — `addWidget`, `removeWidget`, `setWidgetVisible`, `addCategory` —
plus `resetDashboard`. Zustand's `persist` middleware mirrors the state into
`localStorage` under the key `cnapp-dashboard`.

Removing a widget sets `visible: false` instead of deleting it. That is what lets the
Add Widget checklist show it unchecked and bring it back later.

### Folder structure

```
src/
  data/
    dashboard.json        <- categories + widgets (edit me to change the dashboard)
  store/
    useDashboardStore.ts  <- Zustand store: add / remove / toggle / reset
  components/
    TopBar.tsx            <- breadcrumb, search, account
    WidgetCard.tsx        <- one widget card + cross icon
    DonutChart.tsx        <- SVG donut chart
    StackedBar.tsx        <- severity stacked bar
    AddWidgetDrawer.tsx   <- category tabs, checklist, create-widget form
  App.tsx                 <- page layout, search filtering, toasts
  types.ts                <- Category / Widget / Segment types
  main.tsx                <- entry point
```

## Screenshots

| Desktop | Add Widget panel |
|---|---|
|  |  |

| Search | Mobile |
|---|---|
|  |  |

## Assignment requirement checklist

| Requirement | Where |
|---|---|
| Dashboard page similar to the reference image | `src/App.tsx` + components |
| JSON with categories, each with multiple widgets | `src/data/dashboard.json` |
| Dynamically add / remove a widget from a category | Zustand store actions |
| Random text for individual widgets | `text` field on every widget |
| +Add Widget → widget name + widget text → added to that category | `AddWidgetDrawer.tsx` create form |
| Cross icon to remove, or uncheck in the category list | `WidgetCard.tsx` ✕ / drawer checklist + Confirm |
| Search in a list of all widgets | Top search bar in `TopBar.tsx` |
| React | React 19 + TypeScript + Vite |
| Any store management tool, local | Zustand + localStorage |
| Code via GitHub link | this repository |
| Steps to run locally | "Run it locally" above |
