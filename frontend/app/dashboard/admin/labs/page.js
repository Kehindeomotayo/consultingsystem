'use client';

import Navbar from '@/components/Dashboard/admin/Navbar';
import LabsList from '@/components/Dashboard/admin/LabsList';
import Sidebar from '@/components/Dashboard/admin/Sidebar';
import { useState } from 'react';

export default function LabsListAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100 text-black">
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="flex flex-col flex-1 w-full">
                <Navbar setSidebarOpen={setSidebarOpen} />
                <main className="p-4 space-y-6">
                    <LabsList />
                </main>
            </div>
        </div>
    );
}
