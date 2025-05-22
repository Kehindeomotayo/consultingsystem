'use client';

import DoctorList from '@/components/Dashboard/admin/DoctorList';
import { useState } from 'react';

export default function DoctorListAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <DoctorList />

    );
}
