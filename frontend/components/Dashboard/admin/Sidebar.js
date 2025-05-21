'use client';

import { Users, Syringe, Microscope, FileText, PillBottle, Hospital, Home } from 'lucide-react';
import clsx from 'clsx';
import Link from 'next/link';

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
    const adminLinks = [
        { name: 'Home', href: '/dashboard/admin', icon: Home },
        { name: 'Users', href: '/dashboard/admin/users', icon: Users },
        { name: 'Patients', href: '/dashboard/admin/patients', icon: Hospital },
        { name: 'Doctors', href: '/dashboard/admin/doctors', icon: Syringe },
        { name: 'Labs', href: '/dashboard/admin/labs', icon: Microscope },
        { name: 'Pharmacy', href: '/dashboard/admin/pharmacy', icon: PillBottle },
        { name: 'Reports', href: '/dashboard/admin/reports', icon: FileText },
    ];

    return (
        <aside
            className={clsx(
                'bg-black shadow-md w-64 p-4 space-y-4 fixed inset-y-0 z-40 transform md:relative md:translate-x-0 transition-transform',
                { '-translate-x-full': !sidebarOpen, 'translate-x-0': sidebarOpen }
            )}
        >
            <div className="flex justify-between items-center md:hidden">
                <h2 className="font-bold text-white">Admin Dashboard</h2>
                <button onClick={() => setSidebarOpen(false)} className="text-white font-bold">X</button>
            </div>

            <nav>
                <ul className="space-y-3">
                    <li>
                        <Link
                            href="/"
                            className="flex items-center space-x-2 p-2 hover:bg-gray-800 rounded cursor-pointer text-white font-semibold text-xl"
                        >
                            HealthConnect
                        </Link>
                    </li>
                    {adminLinks.map(({ name, href, icon: Icon }) => (
                        <li key={name}>
                            <Link
                                href={href}
                                className="flex items-center space-x-3 w-full p-3 hover:bg-gray-300 p-2 rounded-lg transition-colors cursor-pointer text-white"
                            >
                                <Icon className="w-5 h-5" />
                                <span>{name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}
