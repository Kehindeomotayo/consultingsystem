'use client';
import { useQuery } from '@tanstack/react-query';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { authFetch } from '@/lib/api';

async function fetchRecentPrescriptions() {
    const res = await authFetch('/api/prescriptions/recent');
    return res;
}

const statusBadges = {
    pending: (
        <Badge variant="outline" className="gap-1 border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100">
            <Clock className="h-3 w-3 text-amber-600" />
            Pending
        </Badge>
    ),
    ready: (
        <Badge variant="outline" className="gap-1 border-blue-300 bg-blue-50 text-blue-800 hover:bg-blue-100">
            <Clock className="h-3 w-3 text-blue-600" />
            Ready
        </Badge>
    ),
    fulfilled: (
        <Badge variant="outline" className="gap-1 border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100">
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            Fulfilled
        </Badge>
    ),
    rejected: (
        <Badge variant="outline" className="gap-1 border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100">
            <AlertCircle className="h-3 w-3 text-rose-600" />
            Rejected
        </Badge>
    )
};

export function RecentPrescriptions() {
    const { data, isLoading } = useQuery({
        queryKey: ['pharmacy-recent-prescriptions'],
        queryFn: fetchRecentPrescriptions
    });

    if (isLoading) return <Skeleton className="w-full h-[300px]" />;

    return (
        <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="font-medium mb-4">Recent Prescriptions</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Medications</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {data?.map((prescription) => (
                            <tr key={prescription.id}>
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-mono">#{prescription.id.slice(0, 8)}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                    {prescription.patientName}
                                </td>
                                <td className="px-4 py-3 text-sm">
                                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                                        {prescription.medicines.slice(0, 3).map((med) => (
                                            <span key={med.name} className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                                                {med.name}
                                            </span>
                                        ))}
                                        {prescription.medicines.length > 3 && (
                                            <span className="text-xs text-gray-500">+{prescription.medicines.length - 3} more</span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        {statusBadges[prescription.status]}
                                        {/* <span className="text-sm capitalize">{prescription.status}</span> */}
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(prescription.createdAt).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}