import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  // Language
  language: 'ar' | 'en'
  setLanguage: (lang: 'ar' | 'en') => void
  
  // Theme
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  
  // User
  user: {
    id: string
    email: string
    role: 'visitor' | 'client' | 'expert' | 'admin'
    name?: string
  } | null
  setUser: (user: AppState['user']) => void
  
  // Search
  searchHistory: string[]
  addSearchHistory: (query: string) => void
  clearSearchHistory: () => void
  
  // Saved filters
  savedFilters: Record<string, any>
  saveFilter: (name: string, filters: any) => void
  removeSavedFilter: (name: string) => void
  
  // Notifications
  notifications: Array<{
    id: string
    type: 'info' | 'success' | 'warning' | 'error'
    message: string
    timestamp: Date
    read: boolean
  }>
  addNotification: (notification: Omit<AppState['notifications'][0], 'id' | 'timestamp' | 'read'>) => void
  markNotificationAsRead: (id: string) => void
  clearNotifications: () => void
  
  // UI State
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  
  // Modals
  activeModal: string | null
  setActiveModal: (modal: string | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Language
      language: 'ar',
      setLanguage: (lang) => set({ language: lang }),
      
      // Theme
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      
      // User
      user: null,
      setUser: (user) => set({ user }),
      
      // Search
      searchHistory: [],
      addSearchHistory: (query) =>
        set((state) => ({
          searchHistory: [
            query,
            ...state.searchHistory.filter((q) => q !== query),
          ].slice(0, 10),
        })),
      clearSearchHistory: () => set({ searchHistory: [] }),
      
      // Saved filters
      savedFilters: {},
      saveFilter: (name, filters) =>
        set((state) => ({
          savedFilters: { ...state.savedFilters, [name]: filters },
        })),
      removeSavedFilter: (name) =>
        set((state) => {
          const { [name]: _, ...rest } = state.savedFilters
          return { savedFilters: rest }
        }),
      
      // Notifications
      notifications: [],
      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            {
              ...notification,
              id: Date.now().toString(),
              timestamp: new Date(),
              read: false,
            },
            ...state.notifications,
          ].slice(0, 50),
        })),
      markNotificationAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),
      clearNotifications: () => set({ notifications: [] }),
      
      // UI State
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      // Modals
      activeModal: null,
      setActiveModal: (modal) => set({ activeModal: modal }),
    }),
    {
      name: 'khebratek-storage',
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
        user: state.user,
        searchHistory: state.searchHistory,
        savedFilters: state.savedFilters,
      }),
    }
  )
)

