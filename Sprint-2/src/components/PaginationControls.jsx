import { useAppDispatch } from '../context/useAppContext'

export function PaginationControls({
  currentPage,
  totalPages,
  hasPreviousPage,
  hasNextPage,
}) {
  const dispatch = useAppDispatch()

  function changePage(page) {
    dispatch({
      type: 'SET_CURRENT_PAGE',
      payload: page,
    })
  }

  return (
    <nav
      className="pagination-controls"
      aria-label="Evidence pagination"
    >
      <button
        type="button"
        disabled={!hasPreviousPage}
        onClick={() => changePage(currentPage - 1)}
      >
        Previous
      </button>

      <span
        className="page-indicator"
        aria-live="polite"
      >
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        disabled={!hasNextPage}
        onClick={() => changePage(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  )
}
