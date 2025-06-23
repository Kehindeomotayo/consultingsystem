import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/stores/authStore'
import { authFetch } from '@/lib/api'

export const useUpdateProfile = () => {
    const queryClient = useQueryClient()
    const { user, setUser } = useAuthStore()

    return useMutation({
        mutationFn: async (updatedProfile) => {
            const response = await fetch('/api/profiles/me', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(updatedProfile)
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.message || 'Profile update failed')
            }

            return response.json()
        },
        onSuccess: (updatedUser) => {
            const updatedState = {
                email: user.email,
                id: user.id,
                role: user.role,
                profile: updatedUser
            }

            setUser(updatedState);

            // Invalidate and refetch any related queries
            queryClient.invalidateQueries(['profile'])
            queryClient.invalidateQueries(['user', user.id])
        }
    })
}


export const useUpdateAvatar = () => {
    const { user, setUser } = useAuthStore()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (file) => {
            const formData = new FormData()
            formData.append('avatar', file)

            const response = await fetch('/api/profiles/avatar', {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${user.token}`
                },
                body: formData
            })

            console.log(response);

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.message || 'Avatar update failed')
            }

            return response.json()
        },
        onSuccess: (avatar) => {
            const updatedState = {
                email: user.email,
                id: user.id,
                role: user.role,
                profile: {
                    ...user.profile,
                    avatar: avatar.avatar
                }
            }
            setUser(updatedState)
            queryClient.invalidateQueries(['user', user.id])
            queryClient.invalidateQueries(['profile', user.id])
        }
    })
}

export const useUpdateDocuments = () => {
    const { user, setUser } = useAuthStore()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (files) => {
            const formData = new FormData()
            files.forEach(file => formData.append('documents', file))

            const response = await fetch('/api/profiles/documents', {
                method: 'PATCH',
                headers: {
                    'Authorization': `Bearer ${user.token}`
                },
                body: formData
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.message || 'Documents update failed')
            }

            return response.json()
        },
        onSuccess: (documents) => {
            const updatedState = {
                email: user.email,
                id: user.id,
                role: user.role,
                profile: {
                    ...user.profile,
                    documents
                }
            }
            setUser(updatedState)
            queryClient.invalidateQueries(['user', user.id])
            queryClient.invalidateQueries(['profile', user.id])
        }
    })
}