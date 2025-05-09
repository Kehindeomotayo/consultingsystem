'use client';

import { X } from 'lucide-react';
import Image from 'next/image';

export default function DoctorProfileModal({ doctor, onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm transition">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl mx-4 md:mx-0 overflow-hidden animate-fadeIn">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold">{doctor.name}'s Profile</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                        <X />
                    </button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                    <div className="col-span-1 flex justify-center">
                        <Image
                            src={doctor.image}
                            alt={doctor.name}
                            width={120}
                            height={120}
                            className="rounded-full border-4 border-indigo-600 shadow-lg object-cover"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <h3 className="text-xl font-bold text-gray-800">{doctor.name}</h3>
                        <p className="text-indigo-600 font-medium">{doctor.specialization}</p>
                        <p className="text-gray-600">{doctor.description}</p>

                        <div className="mt-4">
                            <p className="text-sm text-gray-500">License Number:</p>
                            <p className="text-sm text-gray-800">KEN-MED-84728</p>
                        </div>
                        <div className="mt-2">
                            <p className="text-sm text-gray-500">Email:</p>
                            <p className="text-sm text-gray-800">doctor.email@example.com</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 pb-6 flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
