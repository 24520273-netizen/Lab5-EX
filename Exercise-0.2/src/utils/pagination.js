export function filterEvidence(clips, filterTag = '') {
  void filterTag
  return clips
}

export function paginateEvidence(clips, page = 1, pageSize = 6) {
  void pageSize

  return {
    totalItems: clips.length,
    totalPages: 1,
    currentPage: page,
    startIndex: 0,
    endIndex: clips.length,
    visibleItems: clips,
    hasPreviousPage: false,
    hasNextPage: false,
  }
}
