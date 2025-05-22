'use client';

// import Navbar from '@/components/Dashboard/admin/Header';
import PatientList from '@/components/Dashboard/admin/PatientList';
// import Sidebar from '@/components/Dashboard/admin/Sidebar';
import { useState } from 'react';

export default function PatientListAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <PatientList />
    );
}
