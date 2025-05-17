// stores/authStore.js
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            // Actions
            login: (userData, token) => set({
                user: userData,
                token,
                isAuthenticated: true
            }),
            logout: () => set({
                user: null,
                token: null,
                isAuthenticated: false
            }),
            setUser: (userData) => set({ user: userData }),
        }),
        {
            name: 'auth-storage', // LocalStorage key
            storage: createJSONStorage(() => localStorage),
        }
    )
);