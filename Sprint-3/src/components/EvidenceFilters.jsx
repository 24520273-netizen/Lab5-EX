import { useAppDispatch } from '../context/useAppContext'

const filters = [
  { label: 'All', value: '' },
  { label: 'Himass', value: 'Himass' },
  { label: 'TanVuu', value: 'TanVuu' },
]

export function EvidenceFilters({ filterTag }) {
  const dispatch = useAppDispatch()

  return (
    <div
      className="evidence-filters"
      role="group"
      aria-label="Filter evidence by player"
    >
      {filters.map(filter => (
        <button
          key={filter.label}
          type="button"
          aria-pressed={filterTag === filter.value}
          onClick={() => dispatch({
            type: 'SET_FILTER_TAG',
            payload: filter.value,
          })}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
