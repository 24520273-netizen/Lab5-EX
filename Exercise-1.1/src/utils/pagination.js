export const DEFAULT_PAGE_SIZE = 6

export function isValidPageSize(pageSize) {
  return Number.isSafeInteger(pageSize) && pageSize > 0
}

export function filterEvidence(clips, filterTag = '') {
  if (!filterTag) {
    return clips
  }

  return clips.filter(clip => clip.tag === filterTag)
}

export function getPageBounds(
  totalItems,
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE
) {
  const validPageSize = isValidPageSize(pageSize)
    ? pageSize
    : DEFAULT_PAGE_SIZE

  const totalPages =
    Math.ceil(totalItems / validPageSize) || 1

  const requestedPage = Number.isSafeInteger(page)
    ? page
    : 1

  const currentPage = Math.min(
    Math.max(requestedPage, 1),
    totalPages
  )

  const startIndex = (currentPage - 1) * validPageSize

  const endIndex = Math.min(
    startIndex + validPageSize,
    totalItems
  )

  return {
    totalItems,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
    hasPreviousPage: currentPage > 1,
    hasNextPage: currentPage < totalPages,
  }
}

export function paginateEvidence(
  clips,
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE
) {
  const bounds = getPageBounds(
    clips.length,
    page,
    pageSize
  )

  return {
    ...bounds,
    visibleItems: clips.slice(
      bounds.startIndex,
      bounds.endIndex
    ),
  }
}
