// app/admin/dashboard/page.js
'use client'
import { useCurrentUser } from '@/hooks/useAuth'
import AdminPanel from '@/components/AdminPanel'

export default function AdminDashboard() {
    const { data: user } = useCurrentUser()

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
            <AdminPanel user={user} />
        </div>
    )
}