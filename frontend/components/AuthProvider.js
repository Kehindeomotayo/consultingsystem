// components/AuthProvider.js
'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCurrentUser } from '@/hooks/useAuth'
import { useAuthStore } from '@/stores/authStore'

export default function AuthProvider({ children }) {
    const router = useRouter()
    const { isAuthenticated } = useAuthStore()
    const { data: user, isLoading, isError } = useCurrentUser()

    useEffect(() => {
        if (!isLoading && !isAuthenticated && !user) {
            router.push('/login')
        }
    }, [isLoading, isAuthenticated, user, router])

    if (isLoading) {
        return <div>Loading...</div>
    }

    return children
}