'use client';
import Image from 'next/image';
import { FileText, CalendarCheck, Stethoscope, User } from 'lucide-react';
import Image from 'next/image';
export default function DoctorProfile() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Doctor Profile</h2>
        <p className="text-gray-500">Manage your professional information and activities.</p>
      </div>

      {/* Banner & Quick Stats */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden mb-8">
        <div className="relative h-100 w-full">
          <Image
            src="/images/doctor-banner.jpg"
            alt="Banner"
            width={1200}
            height={300}
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-4 left-6 text-white">
            <h3 className="text-2xl font-bold">Dr. John Muli</h3>
            <p className="text-sm opacity-90">Doctor ID: #D000234</p>
          </div>
        </div>
        <div className="flex justify-end gap-8 px-6 py-4 bg-gray-50">
          <div className="text-center">
            <p className="text-gray-500 text-sm">Consultations</p>
            <p className="text-lg font-semibold text-gray-800">230</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Appointments</p>
            <p className="text-lg font-semibold text-gray-800">58</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Patients</p>
            <p className="text-lg font-semibold text-gray-800">120</p>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-md p-5">
            <h4 className="text-lg font-semibold mb-3 text-gray-800">Specializations</h4>
            <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
              <li>General Medicine</li>
              <li>Cardiology</li>
              <li>Telemedicine</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-md p-5">
            <h4 className="text-lg font-semibold mb-3 text-gray-800">Recent Activities</h4>
            <ul className="text-gray-700 text-sm space-y-1">
              <li><CalendarCheck className="inline mr-2" /> 3 Appointments today</li>
              <li><FileText className="inline mr-2" /> New report uploaded - May 5</li>
              <li><Stethoscope className="inline mr-2" /> Follow-up with Patient #P045</li>
            </ul>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">Professional Information</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-700">
            <div className="relative left-6">
              <Image
                width={112}
                height={112}
                src="/images/patient4.jpg"
                alt="Doctor Avatar"
                className="w-30 h-30 rounded-full border-4 border-white shadow-md object-cover"
              />
            </div>
            <div>
              <p className="font-medium text-gray-600">Full Name</p>
              <p>Dr. John Muli</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Mobile</p>
              <p>+254-700123456</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Email</p>
              <p>john.muli@medmail.com</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Location</p>
              <p>Nairobi, Kenya</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Gender</p>
              <p>Male</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">Date of Birth</p>
              <p>1982-09-10</p>
            </div>
            <div>
              <p className="font-medium text-gray-600">License Number</p>
              <p>KEN-MED-84728</p>
            </div>
            <a href="/dashboard/doctor/profile" className="col-span-full mt-4 text-center bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200">
              <User className="inline mr-2" /> Edit Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
