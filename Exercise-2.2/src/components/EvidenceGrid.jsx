import { useMemo } from 'react'
import { useAppState } from '../context/useAppContext'
import {
  filterEvidence,
  paginateEvidence,
} from '../utils/pagination'
import { EvidenceCard } from './EvidenceCard'
import { EvidenceFilters } from './EvidenceFilters'
import { PaginationControls } from './PaginationControls'

export function EvidenceGrid() {
  const {
    evidenceList,
    filterTag,
    currentPage,
    pageSize,
  } = useAppState()

  const filteredItems = useMemo(
    () => filterEvidence(evidenceList, filterTag),
    [evidenceList, filterTag]
  )

  const pagination = useMemo(
    () => paginateEvidence(
      filteredItems,
      currentPage,
      pageSize
    ),
    [filteredItems, currentPage, pageSize]
  )

  return (
    <section
      className="evidence-container"
      aria-labelledby="evidence-heading"
    >
      <div className="evidence-toolbar">
        <h2 id="evidence-heading">Evidence Clips</h2>

        <p>
          Synthetic demonstration data for educational
          purposes only.
        </p>

        <EvidenceFilters filterTag={filterTag} />

        <p className="evidence-result-count">
          {pagination.totalItems} evidence items
        </p>
      </div>

      {pagination.visibleItems.length === 0 ? (
        <p className="evidence-empty">
          No evidence items found.
        </p>
      ) : (
        <div className="evidence-grid">
          {pagination.visibleItems.map(clip => (
            <EvidenceCard
              key={clip._id}
              clip={clip}
            />
          ))}
        </div>
      )}

      <PaginationControls
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        hasPreviousPage={pagination.hasPreviousPage}
        hasNextPage={pagination.hasNextPage}
      />
    </section>
  )
}
