'use client';
import { useQuery } from '@tanstack/react-query';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Skeleton } from "@/components/ui/skeleton";
import { authFetch } from '@/lib/api';

async function fetchRecentPrescriptions() {
    const res = await authFetch('/api/prescriptions/recent');
    console.log(res);
    return res;
}

const statusIcons = {
    pending: <Clock className="h-4 w-4 text-yellow-500" />,
    fulfilled: <CheckCircle2 className="h-4 w-4 text-green-500" />,
    rejected: <AlertCircle className="h-4 w-4 text-red-500" />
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
                                        {statusIcons[prescription.status]}
                                        <span className="text-sm capitalize">{prescription.status}</span>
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