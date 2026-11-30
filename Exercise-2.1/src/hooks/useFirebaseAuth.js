export function useFirebaseAuth() {
  return {
    user: null,
    error: '',
    loading: false,
    login: async () => {},
    logout: async () => {},
  }
}
