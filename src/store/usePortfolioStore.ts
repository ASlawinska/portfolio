import { create } from "zustand"
import { devtools, persist } from "zustand/middleware"

type PortfolioState = {
  experienceIndex: number
  projectFilter: string
  favorites: string[]
  theme: "dark" | "light"
  nextExperience: (total: number) => void
  previousExperience: (total: number) => void
  goToExperience: (index: number) => void
  setProjectFilter: (filter: string) => void
  toggleFavorite: (id: string) => void
  toggleTheme: () => void
}

export const usePortfolioStore = create<PortfolioState>()(
  devtools(
    persist(
      (set) => ({
        experienceIndex: 0,
        projectFilter: "Wszystkie",
        favorites: [],
        theme: "dark",

        nextExperience: (total) =>
          set((state) => ({
            experienceIndex: (state.experienceIndex + 1) % total
          })),

        previousExperience: (total) =>
          set((state) => ({
            experienceIndex: (state.experienceIndex - 1 + total) % total
          })),

        goToExperience: (index) => set({ experienceIndex: index }),
        setProjectFilter: (filter) => set({ projectFilter: filter }),

        toggleFavorite: (id) =>
          set((state) => ({
            favorites: state.favorites.includes(id)
              ? state.favorites.filter((favorite) => favorite !== id)
              : [...state.favorites, id]
          })),

        toggleTheme: () =>
          set((state) => ({
            theme: state.theme === "dark" ? "light" : "dark"
          }))
      }),
      {
        name: "adrianna-portfolio",
        partialize: (state) => ({
          favorites: state.favorites,
          theme: state.theme
        })
      }
    ),
    { name: "PortfolioStore" }
  )
)
