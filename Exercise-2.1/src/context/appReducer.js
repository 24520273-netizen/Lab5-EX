import {
  DEFAULT_PAGE_SIZE,
  filterEvidence,
  getPageBounds,
  isValidPageSize,
} from '../utils/pagination'

export const initialState = {
  theme: 'dark',
  activeTab: 'reels',
  activeRoom: 'telemetry',
  evidenceList: [],
  filterTag: '',
  currentPage: 1,
  pageSize: DEFAULT_PAGE_SIZE,
}

function clampCurrentPage(state, requestedPage) {
  const filteredItems = filterEvidence(
    state.evidenceList,
    state.filterTag
  )

  return getPageBounds(
    filteredItems.length,
    requestedPage,
    state.pageSize
  ).currentPage
}

export function appReducer(state, action) {
  if (action.type === 'APPEND_MESSAGE') {
    const message = action.payload

    if (
      !message ||
      typeof message._id !== 'string' ||
      !message._id.trim() ||
      typeof message.roomId !== 'string' ||
      !['telemetry', 'general'].includes(message.roomId) ||
      typeof message.text !== 'string'
    ) {
      return state
    }

    const messagesByRoom = state.messagesByRoom ?? {}
    const messages = messagesByRoom[message.roomId] ?? []

    if (messages.some(item => item._id === message._id)) {
      return state
    }

    return {
      ...state,
      messagesByRoom: {
        ...messagesByRoom,
        [message.roomId]: [...messages, message],
      },
    }
  }

  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'dark' ? 'light' : 'dark',
      }

    case 'SET_ACTIVE_TAB':
      return {
        ...state,
        activeTab: action.payload,
      }

    case 'SET_EVIDENCE_LIST': {
      if (!Array.isArray(action.payload)) {
        return state
      }

      const nextState = {
        ...state,
        evidenceList: [...action.payload],
      }

      return {
        ...nextState,
        currentPage: clampCurrentPage(
          nextState,
          state.currentPage
        ),
      }
    }

    case 'SET_FILTER_TAG': {
      if (typeof action.payload !== 'string') {
        return state
      }

      if (state.filterTag === action.payload) {
        return state
      }

      return {
        ...state,
        filterTag: action.payload,
        currentPage: 1,
      }
    }

    case 'SET_CURRENT_PAGE': {
      const currentPage = clampCurrentPage(
        state,
        action.payload
      )

      if (currentPage === state.currentPage) {
        return state
      }

      return {
        ...state,
        currentPage,
      }
    }

    case 'SET_PAGE_SIZE': {
      if (!isValidPageSize(action.payload)) {
        return state
      }

      if (state.pageSize === action.payload) {
        return state
      }

      const nextState = {
        ...state,
        pageSize: action.payload,
      }

      return {
        ...nextState,
        currentPage: clampCurrentPage(
          nextState,
          state.currentPage
        ),
      }
    }

    default:
      return state
  }
}
