'use client';

import { useState } from 'react';
import Navbar from '@/components/Dashboard/common/Navbar';
import Sidebar from '@/components/Dashboard/common/Sidebar';
import QuickActions from '@/components/Dashboard/patient/QuickActions';
import MedicalRecords from '@/components/Dashboard/patient/MedicalRecords';
import RequireAuth from '@/components/RequireAuth';

export default function MedicalRecordsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <main className="p-4 space-y-6">
            <QuickActions />
            <MedicalRecords />
        </main>

    );
}