'use client';

import Navbar from '@/components/Dashboard/admin/Navbar';
import PharmaciesList from '@/components/Dashboard/admin/PharmaciesList';
import Sidebar from '@/components/Dashboard/admin/Sidebar';
import { useState } from 'react';

export default function PharmaciesListAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100 text-black">
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="flex flex-col flex-1 w-full">
                <Navbar setSidebarOpen={setSidebarOpen} />
                <main className="p-4 space-y-6">
                    <PharmaciesList />
                </main>
            </div>
        </div>
    );
}
