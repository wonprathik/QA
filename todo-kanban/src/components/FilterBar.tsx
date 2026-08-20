import type { Priority } from '../types/task'

interface FilterBarProps {
  search: string
  onSearchChange: (value: string) => void
  priority: Priority | 'all'
  onPriorityChange: (value: Priority | 'all') => void
  tag: string
  onTagChange: (value: string) => void
  allTags: string[]
}

export function FilterBar({
  search,
  onSearchChange,
  priority,
  onPriorityChange,
  tag,
  onTagChange,
  allTags,
}: FilterBarProps) {
  return (
    <div data-testid="filter-bar" className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100 backdrop-blur">
      <div className="relative min-w-[200px] flex-1">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
          />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          data-testid="search-input"
          className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 transition focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value as Priority | 'all')}
        data-testid="priority-filter"
        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 transition focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
      >
        <option value="all">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <select
        value={tag}
        onChange={(e) => onTagChange(e.target.value)}
        data-testid="tag-filter"
        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 transition focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
      >
        <option value="">All tags</option>
        {allTags.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {(search || priority !== 'all' || tag) && (
        <button
          onClick={() => {
            onSearchChange('')
            onPriorityChange('all')
            onTagChange('')
          }}
          data-testid="clear-filters-button"
          className="rounded-full px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}
