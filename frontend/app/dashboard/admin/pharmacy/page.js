'use client';

import PharmaciesList from '@/components/Dashboard/admin/PharmaciesList';
import { useState } from 'react';

export default function PharmaciesListAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <PharmaciesList />
    );
}
