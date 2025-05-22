
import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, Filter } from "lucide-react";
import { cn } from '@/lib/utils';

const consultationsList = [
    {
        id: "1",
        patientName: "Jane Cooper",
        doctorName: "Dr. Robert Fox",
        date: "22 May 2025, 10:30 AM",
        type: "Check-up",
        status: "Completed",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "2",
        patientName: "Wade Warren",
        doctorName: "Dr. Esther Howard",
        date: "22 May 2025, 11:45 AM",
        type: "Follow-up",
        status: "In Progress",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "3",
        patientName: "Esther Howard",
        doctorName: "Dr. Jenny Wilson",
        date: "22 May 2025, 01:15 PM",
        type: "New Patient",
        status: "Scheduled",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "4",
        patientName: "Cameron Williamson",
        doctorName: "Dr. Leslie Alexander",
        date: "22 May 2025, 02:30 PM",
        type: "Urgent Care",
        status: "Scheduled",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "5",
        patientName: "Brooklyn Simmons",
        doctorName: "Dr. Jacob Jones",
        date: "22 May 2025, 03:45 PM",
        type: "Follow-up",
        status: "Scheduled",
        imageUrl: "/placeholder.svg"
    },
];

const Consultations = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0">
                <h1 className="text-2xl font-bold tracking-tight">Consultations</h1>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#64758a]" />
                        <Input
                            type="search"
                            placeholder="Search consultations..."
                            className="w-full sm:w-[250px] pl-8 border-gray-200"
                        />
                    </div>
                    <Button variant="outline" size="icon" className="h-10 w-10">
                        <Filter className="h-4 w-4" />
                    </Button>
                    <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
                        <Plus className="mr-2 h-4 w-4" /> New Consultation
                    </Button>
                </div>
            </div>

            <div className="rounded-md border border-gray-200">
                <Table>
                    <TableHeader>
                        <TableRow className="border-gray-200">
                            <TableHead>Patient</TableHead>
                            <TableHead className="hidden md:table-cell">Doctor</TableHead>
                            <TableHead>Date & Time</TableHead>
                            <TableHead className="hidden md:table-cell">Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {consultationsList.map((consultation) => (
                            <TableRow key={consultation.id} className="border-gray-200">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={consultation.imageUrl} alt={consultation.patientName} />
                                            <AvatarFallback>{consultation.patientName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{consultation.patientName}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">{consultation.doctorName}</TableCell>
                                <TableCell>{consultation.date}</TableCell>
                                <TableCell className="hidden md:table-cell">{consultation.type}</TableCell>
                                <TableCell>
                                    <Badge
                                        className={cn('text-white',
                                            consultation.status === "Completed"
                                                ? "bg-green-400"
                                                : consultation.status === "In Progress"
                                                    ? "bg-orange-400"
                                                    : "bg-blue-400"
                                        )}
                                    >
                                        {consultation.status}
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

export default Consultations;
