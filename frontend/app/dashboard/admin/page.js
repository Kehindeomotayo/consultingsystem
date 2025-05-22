'use client';

import { LayoutDashboard, User, Users, Calendar } from "lucide-react";
import { useState } from 'react';
import { StatsCard } from '@/components/Dashboard/StatsCard';
import { ConsultationChart } from "@/components/Dashboard/admin/ConsultationChart";
import { RecentConsultations } from "@/components/Dashboard/admin/RecentConsultations";
import { UserDistributionChart } from "@/components/Dashboard/admin/UserDistributionChart";

export default function AdminDashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Patients"
                    value="1,234"
                    description="Active patients in system"
                    icon={<Users />}
                    trend={{ value: "12%", positive: true }}
                />
                <StatsCard
                    title="Total Doctors"
                    value="256"
                    description="Licensed practitioners"
                    icon={<User />}
                    trend={{ value: "5%", positive: true }}
                />
                <StatsCard
                    title="Total Consultations"
                    value="3,456"
                    description="All time consultations"
                    icon={<Calendar />}
                    trend={{ value: "8%", positive: true }}
                />
                <StatsCard
                    title="New Users"
                    value="187"
                    description="Signups this month"
                    icon={<Users />}
                    trend={{ value: "2%", positive: false }}
                />
            </div>
            <div className="grid gap-4 grid-cols-1 lg:grid-cols-4">
                <ConsultationChart />
            </div>

            <div className="grid gap-4 grid-cols-1 lg:grid-cols-4">
                <UserDistributionChart />
                <RecentConsultations />
            </div>
        </div>
    );
}
