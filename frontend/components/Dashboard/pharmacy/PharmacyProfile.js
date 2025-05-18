'use client';
import Image from 'next/image';
import { PackageCheck, ClipboardList, CalendarCheck, User } from 'lucide-react';
import { useAuth } from "@/hooks/useAuth";

export default function PharmacyProfile() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!user) {
    return <div className="p-6 text-red-500">User not authenticated.</div>;
  }

  const {
    email,
    pharmacyName,
    licenseNumber,
    contact,
    address,
    id,
    createdAt
  } = user;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Pharmacy Profile</h2>
        <p className="text-gray-500">Manage your pharmacy information and operational overview.</p>
      </div>

      {/* Banner & Quick Stats */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden mb-8">
        <div className="relative h-100 w-full">
          <Image
            src="/images/pharmacy-banner.jpg"
            alt="Banner"
            width={1200}
            height={300}
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-4 left-6 text-white">
            <h3 className="text-2xl font-bold">{pharmacyName || "Pharmacy Name"}</h3>
            <p className="text-sm opacity-90">Pharmacy ID: #{id}</p>
          </div>
        </div>
        <div className="flex justify-end gap-8 px-6 py-4 bg-gray-50">
          <div className="text-center">
            <p className="text-gray-500 text-sm">Prescriptions Fulfilled</p>
            <p className="text-lg font-semibold text-gray-800">3,120</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Pending Orders</p>
            <p className="text-lg font-semibold text-gray-800">18</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Inventory Items</p>
            <p className="text-lg font-semibold text-gray-800">740</p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-md p-5">
            <h4 className="text-lg font-semibold mb-3 text-gray-800">Drug Categories</h4>
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              <li>Antibiotics</li>
              <li>Analgesics</li>
              <li>Chronic Illness Meds</li>
              <li>Vitamins & Supplements</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-md p-5">
            <h4 className="text-lg font-semibold mb-3 text-gray-800">Recent Activities</h4>
            <ul className="text-gray-700 text-sm space-y-1">
              <li><PackageCheck className="inline mr-2" /> Restocked 150 units of Amoxicillin - May 7</li>
              <li><ClipboardList className="inline mr-2" /> Processed 32 orders - May 6</li>
              <li><CalendarCheck className="inline mr-2" /> Scheduled system audit - May 12</li>
            </ul>
          </div>
        </div>

        {/* Right Main Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">Pharmacy Information</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-700">
            <div className="relative left-6">
              <Image
                width={112}
                height={112}
                src="/images/patient3.jpg"
                alt="Pharmacy Avatar"
                className="w-30 h-30 rounded-full border-4 border-white shadow-md object-cover"
              />
            </div>

            <div>
              <p className="font-medium text-gray-600">Pharmacy Name</p>
              <p>{pharmacyName || "N/A"}</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Contact</p>
              <p>{contact || "N/A"}</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Email</p>
              <p>{email}</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Location</p>
              <p>{address || "N/A"}</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Established</p>
              <p>{new Date(createdAt).getFullYear()}</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">License No.</p>
              <p>{licenseNumber || "N/A"}</p>
            </div>

            <a
              href="/dashboard/pharmacy/profile/edit"
              className="mt-4 text-center bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200 col-span-full"
            >
              <User className="inline mr-2" /> Edit Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
