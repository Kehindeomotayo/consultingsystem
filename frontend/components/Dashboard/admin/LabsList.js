
import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";

const labsList = [
    {
        id: "1",
        name: "MedLabs Central",
        type: "Diagnostic Center",
        tests: 42,
        location: "New York",
        status: "Active"
    },
    {
        id: "2",
        name: "City Diagnostics",
        type: "Pathology",
        tests: 36,
        location: "Los Angeles",
        status: "Active"
    },
    {
        id: "3",
        name: "Metro Medical Labs",
        type: "Radiology",
        tests: 28,
        location: "Chicago",
        status: "Active"
    },
    {
        id: "4",
        name: "Prime Diagnostics",
        type: "Diagnostic Center",
        tests: 31,
        location: "Houston",
        status: "Maintenance"
    },
    {
        id: "5",
        name: "Elite Medical Labs",
        type: "Pathology",
        tests: 25,
        location: "Phoenix",
        status: "Active"
    },
];

const Labs = () => {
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
                    <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
                        <Plus className="mr-2 h-4 w-4" /> Add Lab
                    </Button>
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
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {labsList.map((lab) => (
                            <TableRow key={lab.id} className="border-gray-200">
                                <TableCell>
                                    <div className="flex items-center">
                                        <span className="font-medium">{lab.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{lab.type}</TableCell>
                                <TableCell className="hidden md:table-cell">{lab.tests}</TableCell>
                                <TableCell className="hidden md:table-cell">{lab.location}</TableCell>
                                <TableCell>
                                    <Badge
                                        variant="outline"
                                        className={
                                            lab.status === "Active"
                                                ? "border-green-400 text-green-400"
                                                : "border-orange-400 text-orange-400"
                                        }
                                    >
                                        {lab.status}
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

export default Labs;
