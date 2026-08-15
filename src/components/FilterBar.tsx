import { FILTER_ALL, STATUSES, type StatusFilter } from '../types'

interface FilterBarProps {
  active: StatusFilter
  onChange: (filter: StatusFilter) => void
  counts: Record<StatusFilter, number>
}

const options: StatusFilter[] = [FILTER_ALL, ...STATUSES]

export function FilterBar({ active, onChange, counts }: FilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter tasks by status"
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => {
        const isActive = option === active
        return (
          <button
            key={option}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={[
              'rounded-full border px-3.5 py-1.5 font-body text-sm font-medium transition-colors',
              isActive
                ? 'border-ink bg-ink text-paper'
                : 'border-line bg-card text-ink/70 hover:border-ink/40 hover:text-ink',
            ].join(' ')}
          >
            {option}
            <span className={isActive ? 'ml-1.5 text-paper/60' : 'ml-1.5 text-ink/40'}>
              {counts[option]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
