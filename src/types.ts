// The whole dashboard is built from this one JSON shape.
// A category holds widgets. A widget is one card on the page.

export type Segment = {
  label: string
  value: number
  color: string
}

export type WidgetKind = 'donut' | 'bar' | 'empty' | 'text'

export type Widget = {
  id: string
  name: string
  text: string // plain text shown on the card (assignment requirement)
  kind: WidgetKind
  visible: boolean // false = removed from the dashboard, can be re-added
  total?: number
  totalLabel?: string
  segments?: Segment[] // used by donut and bar charts
}

export type Category = {
  id: string
  name: string // full heading, e.g. "CSPM Executive Dashboard"
  short: string // short tab label, e.g. "CSPM"
  widgets: Widget[]
}
