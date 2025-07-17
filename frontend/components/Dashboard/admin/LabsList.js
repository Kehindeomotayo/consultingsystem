
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";
import { authFetch } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import UserModal from './UserModal';

async function fetchLabs(searchTerm = '') {
    const url = searchTerm
        ? `/api/admin/labs?search=${encodeURIComponent(searchTerm)}`
        : '/api/admin/labs';
    return authFetch(url);
}

const Labs = () => {
    const queryClient = useQueryClient();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [viewDocument, setViewDocument] = useState(null);

    const { data: labs = [], isLoading, isError } = useQuery({
        queryKey: ['labs', searchTerm],
        queryFn: () => fetchLabs(searchTerm),
    });

    const verifyMutation = useMutation({
        mutationFn: (labId) =>
            authFetch(`/api/admin/labs/${labId}/verify`, {
                method: 'PUT',
            }),
        onSuccess: () => {
            // Invalidate and refetch labs data
            queryClient.invalidateQueries(['labs']);
        }
    });

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleVerify = async (labId) => {
        try {
            await verifyMutation.mutateAsync(labId);
        } catch (error) {
            console.error('Error verifying lab:', error);
            alert('Failed to verify lab. Please try again.');
        }
    };

    if (isError) {
        return (
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0">
                    <h1 className="text-2xl font-bold tracking-tight">Laboratories</h1>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#64758a]" />
                            <Input
                                type="search"
                                placeholder="Search labs..."
                                className="w-full sm:w-[250px] pl-8 border-gray-200"
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        </div>
                        <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
                            <Plus className="mr-2 h-4 w-4" /> Add Lab
                        </Button>
                    </div>
                </div>
                <div className="rounded-md border border-gray-200 p-4 text-red-500">
                    Failed to load laboratories. Please try again.
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0">
                <h1 className="text-2xl font-bold tracking-tight">Laboratories</h1>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#64758a]" />
                        <Input
                            type="search"
                            placeholder="Search labs..."
                            className="w-full sm:w-[250px] pl-8 border-gray-200"
                        />
                    </div>
                    {/* <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
                        <Plus className="mr-2 h-4 w-4" /> Add Lab
                    </Button> */}
                </div>
            </div>

            <div className="rounded-md border border-gray-200">
                <Table>
                    <TableHeader>
                        <TableRow className="border-gray-200">
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead className="hidden md:table-cell">Tests Available</TableHead>
                            <TableHead className="hidden md:table-cell">Location</TableHead>
                            <TableHead>Verification Document</TableHead>
                            <TableHead>isVerified</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            [...Array(5)].map((_, i) => (
                                <TableRow key={i} className="border-gray-200">
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Skeleton className="h-10 w-10 rounded-full" />
                                            <Skeleton className="h-4 w-[150px]" />
                                        </div>
                                    </TableCell>
                                    <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        <Skeleton className="h-4 w-[50px]" />
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        <Skeleton className="h-4 w-[100px]" />
                                    </TableCell>
                                    <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Skeleton className="h-8 w-[60px] inline-block" />
                                        <Skeleton className="h-8 w-[60px] inline-block" />
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : labs?.length ? (
                            labs.map((lab) => (
                                <TableRow key={lab.id} className="border-gray-200">
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={lab.imageUrl} alt={lab.name} />
                                                <AvatarFallback>
                                                    {lab.name.split(' ').map(n => n[0]).join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{lab.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{lab.type}</TableCell>
                                    <TableCell className="hidden md:table-cell">{lab.tests}</TableCell>
                                    <TableCell className="hidden md:table-cell">{lab.location}</TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        {lab.verificationDocuments ? (
                                            <a href={lab.verificationDocuments} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                                View Document
                                            </a>
                                        ) : (
                                            <span className="text-gray-500">No Document</span>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={
                                                lab.isVerified
                                                    ? "border-green-400 text-green-400"
                                                    : "border-red-400 text-red-400"
                                            }
                                        >
                                            {lab.isVerified ? 'Verified' : 'Unverified'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-1 flex-wrap">
                                            <Button
                                                onClick={() => setSelectedUser(lab)}
                                                className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 text-xs"
                                            >
                                                View
                                            </Button>
                                            {!lab.isVerified && (
                                                <Button
                                                    onClick={() => handleVerify(lab.id)}
                                                    disabled={verifyMutation.isLoading}
                                                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 text-xs"
                                                >
                                                    {verifyMutation.isLoading ? 'Verifying...' : 'Verify'}
                                                </Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                    No laboratories found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            {/* Modal for User Details */}
            {selectedUser && (
                <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
            )}
        </div>
    );
};

export default Labs;
