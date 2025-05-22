'use client';

import LabsList from '@/components/Dashboard/admin/LabsList';
import { useState } from 'react';

export default function LabsListAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <LabsList />

    );
}
