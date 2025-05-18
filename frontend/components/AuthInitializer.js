// components/AuthInitializer.js
'use client'
import { useEffect } from 'react'
import { useAuthStore } from '@/stores/authStore'

export default function AuthInitializer() {
    const { login } = useAuthStore()

    useEffect(() => {
        async function checkAuth() {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/profiles/me`, { credentials: 'include' })
                if (res.ok) {
                    const userData = await res.json()
                    console.log(userData)
                    login(userData, userData.token);
                }
            } catch (error) {
                console.error('Auth check failed:', error)
            }
        }
        checkAuth()
    }, [login])

    return null
}