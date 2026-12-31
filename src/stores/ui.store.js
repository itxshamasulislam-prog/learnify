
import { create } from 'zustand'

export const useUiStore = create((set) => ({
  // Initial state
  isSidebarOpen: true,
  isMobileMenuOpen: false,
  theme: 'light',

  // Sidebar actions
  toggleSidebar: () =>
    set((state) => ({
      isSidebarOpen: !state.isSidebarOpen,
    })),

  setSidebarOpen: (isOpen) =>
    set({
      isSidebarOpen: isOpen,
    }),

  // Mobile menu actions
  toggleMobileMenu: () =>
    set((state) => ({
      isMobileMenuOpen: !state.isMobileMenuOpen,
    })),

  closeMobileMenu: () =>
    set({
      isMobileMenuOpen: false,
    }),

  // Theme actions
  setTheme: (theme) =>
    set({
      theme,
    }),

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
}))
