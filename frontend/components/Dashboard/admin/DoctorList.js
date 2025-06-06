
import { useQuery } from "@tanstack/react-query";
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";
import { authFetch } from '@/lib/api';

const getAvatarUrl = (avatarPath) => {
    if (!avatarPath) return '/images/patient1.jpg';
    if (avatarPath.startsWith('http')) return avatarPath;
    return `${process.env.NEXT_PUBLIC_BACKEND_URL}${avatarPath}`;
};

async function fetchDoctors(searchTerm = '') {
    const url = searchTerm
        ? `/api/admin/doctors?search=${encodeURIComponent(searchTerm)}`
        : '/api/admin/doctors';
    return authFetch(url);
}

const Doctors = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { data: doctors = [], isLoading, isError } = useQuery({
        queryKey: ['doctors', searchTerm],
        queryFn: () => fetchDoctors(searchTerm),
    });

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    if (isError) {
        return (
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0">
                    <h1 className="text-2xl font-bold tracking-tight">Doctors</h1>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#64758a]" />
                            <Input
                                type="search"
                                placeholder="Search doctors..."
                                className="w-full sm:w-[250px] pl-8 border-gray-200"
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        </div>
                        <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
                            <Plus className="mr-2 h-4 w-4" /> Add Doctor
                        </Button>
                    </div>
                </div>
                <div className="rounded-md border border-gray-200 p-4 text-red-500">
                    Failed to load doctors. Please try again.
                </div>
            </div>
        );
    }


    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0">
                <h1 className="text-2xl font-bold tracking-tight">Doctors</h1>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#64758a]" />
                        <Input
                            type="search"
                            placeholder="Search doctors..."
                            className="w-full sm:w-[250px] pl-8 border-gray-200"
                        />
                    </div>
                    <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
                        <Plus className="mr-2 h-4 w-4" /> Add Doctor
                    </Button>
                </div>
            </div>

            <div className="rounded-md border border-gray-200">
                <Table>
                    <TableHeader>
                        <TableRow className="border-gray-200">
                            <TableHead>Name</TableHead>
                            <TableHead>Speciality</TableHead>
                            <TableHead className="hidden md:table-cell">Patients</TableHead>
                            <TableHead className="text-center">Documents Verified</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {doctors.map((doctor) => (
                            <TableRow key={doctor.id} className="border-gray-200">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={getAvatarUrl(doctor.avatar)} alt={doctor.firstName} />
                                            <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{doctor.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{doctor.speciality}</TableCell>
                                <TableCell className="hidden md:table-cell">{doctor.patients}</TableCell>
                                <TableCell className="text-center">
                                    <Badge
                                        variant={doctor.documentsVerified ? "success" : "outline"}
                                        className={doctor.documentVerified ? "border-green-400 text-green-400" : "border-red-400 text-red-400"}
                                    >
                                        {doctor.documentVerified ? "Yes" : "No"}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant="outline"
                                        className={
                                            doctor.status === "Active"
                                                ? "border-green-400 text-green-400"
                                                : "border-orange-400 text-orange-400"
                                        }
                                    >
                                        {doctor.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View</Button>
                                    <Button variant="ghost" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default Doctors;
