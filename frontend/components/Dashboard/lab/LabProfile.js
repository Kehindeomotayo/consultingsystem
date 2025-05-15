'use client';
import Image from 'next/image';
import { Microscope, TestTube, CalendarCheck, User } from 'lucide-react';
import Image from 'next/image';
export default function LabProfile() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Lab Profile</h2>
        <p className="text-gray-500">View and manage your laboratory details and performance stats.</p>
      </div>

      {/* Banner & Quick Stats */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden mb-8">
        <div className="relative h-100 w-full">
          <Image
            src="/images/lab-banner.jpg"
            alt="Banner"
            width={1200}
            height={300}
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-4 left-6 text-white">
            <h3 className="text-2xl font-bold">HealthConnect Diagnostics</h3>
            <p className="text-sm opacity-90">Lab ID: #LAB12456</p>
          </div>
        </div>
        <div className="flex justify-end gap-8 px-6 py-4 bg-gray-50">
          <div className="text-center">
            <p className="text-gray-500 text-sm">Tests Processed</p>
            <p className="text-lg font-semibold text-gray-800">1,250</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Pending Samples</p>
            <p className="text-lg font-semibold text-gray-800">34</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Reports Issued</p>
            <p className="text-lg font-semibold text-gray-800">1,150</p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-md p-5">
            <h4 className="text-lg font-semibold mb-3 text-gray-800">Lab Specializations</h4>
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              <li>Hematology</li>
              <li>Microbiology</li>
              <li>Biochemistry</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-md p-5">
            <h4 className="text-lg font-semibold mb-3 text-gray-800">Recent Activities</h4>
            <ul className="text-gray-700 text-sm space-y-1">
              <li><TestTube className="inline mr-2" /> Processed 15 blood samples - May 6</li>
              <li><Microscope className="inline mr-2" /> Equipment calibration completed - May 3</li>
              <li><CalendarCheck className="inline mr-2" /> Scheduled maintenance - May 10</li>
            </ul>
          </div>
        </div>

        {/* Right Main Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">Lab Information</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-700">
            <div className="relative left-6">
            <Image
              src="/images/lab1.jpg"
              alt="Lab"
              width={128}
              height={128}
              className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
            />
            </div>

            <div>
              <p className="font-medium text-gray-600">Lab Name</p>
              <p>HealthConnect Diagnostics</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Contact</p>
              <p>+254-700123456</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Email</p>
              <p>lab@healthconnect.com</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Location</p>
              <p>Mombasa, Kenya</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Established</p>
              <p>2015</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Accreditation</p>
              <p>KMLTTB Certified</p>
            </div>

            <a href='/dashboard/lab/profile/' className="mt-4 text-center bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200 col-span-full">
              <User className="inline mr-2" /> Edit Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
