
import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";

const doctorsList = [
    {
        id: "1",
        name: "Dr. Robert Fox",
        speciality: "Cardiology",
        patients: 85,
        status: "Active",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "2",
        name: "Dr. Jenny Wilson",
        speciality: "Neurology",
        patients: 76,
        status: "Active",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "3",
        name: "Dr. Esther Howard",
        speciality: "Pediatrics",
        patients: 92,
        status: "Active",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "4",
        name: "Dr. Leslie Alexander",
        speciality: "Dermatology",
        patients: 65,
        status: "On leave",
        imageUrl: "/placeholder.svg"
    },
    {
        id: "5",
        name: "Dr. Jacob Jones",
        speciality: "Orthopedics",
        patients: 71,
        status: "Active",
        imageUrl: "/placeholder.svg"
    },
];

const Doctors = () => {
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
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {doctorsList.map((doctor) => (
                            <TableRow key={doctor.id} className="border-gray-200">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={doctor.imageUrl} alt={doctor.name} />
                                            <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{doctor.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{doctor.speciality}</TableCell>
                                <TableCell className="hidden md:table-cell">{doctor.patients}</TableCell>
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
