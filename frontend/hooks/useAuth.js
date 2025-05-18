// hooks/useAuth.js
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/stores/authStore'

// Helper function for API calls
const authFetch = async (url, options = {}) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${url}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        credentials: 'include', // For http-only cookies
    })

    if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Authentication failed')
    }

    return response.json()
}

// Auth hooks
export const useLogin = () => {
    const queryClient = useQueryClient()
    const login = useAuthStore.getState().login;

    return useMutation({
        mutationFn: (credentials) =>
            authFetch('/api/auth/login', {
                method: 'POST',
                body: JSON.stringify(credentials),
                credentials: 'include', // For http-only cookies
                headers: {
                    'Content-Type': 'application/json',
                }
            }),
        onSuccess: (data) => {
            const { user, token } = data
            login(user, token)
            queryClient.invalidateQueries(['user'])
        },
    })
}

export const useSignup = () => {
    return useMutation({
        mutationFn: (userData) =>
            authFetch('/api/auth/signup', {
                method: 'POST',
                body: JSON.stringify(userData),
            }),
    })
}

export const useVerifyEmail = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ email, code }) => {
            return authFetch('/api/auth/verify-email', {
                method: 'POST',
                body: JSON.stringify({ email, verificationCode: code }),
            })
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['user'])
        }
    })
}

export const useLogout = () => {
    const queryClient = useQueryClient()
    const logout = useAuthStore.getState().logout;

    return useMutation({
        mutationFn: () => authFetch('/api/auth/logout', { method: 'POST' }),
        onSuccess: () => {
            logout()
            queryClient.clear() // Clear all cached queries
            router.push('/login')
        },
    })
}

export const useCurrentUser = () => {
    const { user, token, isAuthenticated } = useAuthStore()

    return useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            if (!isAuthenticated) return null
            return authFetch('/api/profiles/me', {
                headers: { Authorization: `Bearer ${token}` },
            })
        },
        initialData: user,
        enabled: isAuthenticated && !!token,
        staleTime: 5 * 60 * 1000, // 5 minutes
    })
}