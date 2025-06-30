
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";
import { authFetch } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';

// const pharmaciesList = [
//   {
//     id: "1",
//     name: "HealthPlus Pharmacy",
//     location: "New York",
//     inventory: 1250,
//     orders: 56,
//     status: "Active"
//   },
//   {
//     id: "2",
//     name: "MediCare Drugs",
//     location: "Los Angeles",
//     inventory: 980,
//     orders: 42,
//     status: "Active"
//   },
//   {
//     id: "3",
//     name: "City Pharmacy",
//     location: "Chicago",
//     inventory: 1430,
//     orders: 61,
//     status: "Active"
//   },
//   {
//     id: "4",
//     name: "QuickMeds",
//     location: "Houston",
//     inventory: 870,
//     orders: 35,
//     status: "Inventory Check"
//   },
//   {
//     id: "5",
//     name: "PharmaFirst",
//     location: "Phoenix",
//     inventory: 1180,
//     orders: 48,
//     status: "Active"
//   },
// ];


async function fetchPharmacies(searchTerm = '') {
  const url = searchTerm
    ? `/api/admin/pharmacies?search=${encodeURIComponent(searchTerm)}`
    : '/api/admin/pharmacies';
  return authFetch(url);
}

const Pharmacies = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: pharmaciesList = [], isLoading, isError } = useQuery({
    queryKey: ['pharmacies', searchTerm],
    queryFn: () => fetchPharmacies(searchTerm),
  });

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center space-y-2 sm:space-y-0">
        <h1 className="text-2xl font-bold tracking-tight">Pharmacies</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[#64758a]" />
            <Input
              type="search"
              placeholder="Search pharmacies..."
              className="w-full sm:w-[250px] pl-8 border-gray-200"
            />
          </div>
          <Button className="bg-blue-500 text-white hover:bg-blue-400 cursor-pointer">
            <Plus className="mr-2 h-4 w-4" /> Add Pharmacy
          </Button>
        </div>
      </div>

      <div className="rounded-md border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-gray-200">
              <TableHead>Name</TableHead>
              <TableHead className="hidden md:table-cell">Location</TableHead>
              {/* <TableHead className="hidden md:table-cell">Inventory Items</TableHead> */}
              {/* <TableHead className="hidden md:table-cell">Orders (Today)</TableHead> */}
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pharmaciesList.map((pharmacy) => (
              <TableRow key={pharmacy.id} className="border-gray-200">
                <TableCell>
                  <div className="flex items-center">
                    <span className="font-medium">{pharmacy.name}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{pharmacy.address}</TableCell>
                {/* <TableCell className="hidden md:table-cell">{pharmacy.inventory}</TableCell> */}
                {/* <TableCell className="hidden md:table-cell">{pharmacy.orders}</TableCell> */}
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      pharmacy.status === "Active"
                        ? "border-green-400 text-green-400"
                        : "border-orange-400 text-orange-400"
                    }
                  >
                    {pharmacy.status}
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

export default Pharmacies;
