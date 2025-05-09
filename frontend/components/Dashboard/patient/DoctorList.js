'use client';

import Image from 'next/image';
import { useState } from 'react';
import DoctorProfileModal from './DoctorModal';

const doctors = [
    {
        id: 1,
        name: 'Dr. Mercy K.',
        specialization: 'Cardiologist',
        image: '/images/patient1.jpg',
        description:
            'Experienced in treating complex cardiovascular issues. Dedicated to improving heart health.',
    },
    {
        id: 2,
        name: 'Dr. Brian M.',
        specialization: 'Dermatologist',
        image: '/images/patient2.jpg',
        description:
            'Specialist in skin care and treatment with over 10 years of experience in cosmetic dermatology.',
    },
    {
        id: 3,
        name: 'Dr. Susan A.',
        specialization: 'Pediatrician',
        image: '/images/patient3.jpg',
        description:
            'Focused on children’s health and development with a gentle, family-centered approach.',
    },
    {
        id: 4,
        name: 'Dr. Daniel O.',
        specialization: 'Orthopedic Surgeon',
        image: '/images/patient4.jpg',
        description:
            'Highly skilled in bone and joint surgery with a passion for mobility restoration.',
    },
    {
        id: 5,
        name: 'Dr. Mercy K.',
        specialization: 'Cardiologist',
        image: '/images/patient1.jpg',
        description:
            'Experienced in treating complex cardiovascular issues. Dedicated to improving heart health.',
    },
    {
        id: 6,
        name: 'Dr. Brian M.',
        specialization: 'Dermatologist',
        image: '/images/patient2.jpg',
        description:
            'Specialist in skin care and treatment with over 10 years of experience in cosmetic dermatology.',
    },
    {
        id: 7,
        name: 'Dr. Susan A.',
        specialization: 'Pediatrician',
        image: '/images/patient3.jpg',
        description:
            'Focused on children’s health and development with a gentle, family-centered approach.',
    },
    {
        id: 8,
        name: 'Dr. Daniel O.',
        specialization: 'Orthopedic Surgeon',
        image: '/images/patient4.jpg',
        description:
            'Highly skilled in bone and joint surgery with a passion for mobility restoration.',
    },
];

export default function DoctorList() {
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    return (
        <>
            <div className="space-y-4">
                <h1 className="text-2xl font-semibold">Doctor List</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {doctors.map((doctor) => (
                        <div
                            key={doctor.id}
                            className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between"
                        >
                            <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
                                <Image
                                    src={doctor.image}
                                    alt={doctor.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex items-center -mt-12 justify-center">
                                <Image
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="rounded-full border-4 border-white shadow-md"
                                    width={80}
                                    height={80}
                                />
                            </div>
                            <h3 className="text-lg font-bold text-center mt-2">{doctor.name}</h3>
                            <p className="text-center text-sm text-gray-500">{doctor.specialization}</p>
                            <p className="text-sm mt-2 text-gray-600">{doctor.description}</p>

                            <div className="flex justify-between items-center mt-4 gap-2">
                                <button
                                    onClick={() => setSelectedDoctor(doctor)}
                                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded hover:bg-indigo-700 transition"
                                >
                                    View Profile
                                </button>
                                <a
                                    href="#"
                                    className="px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-600 rounded hover:bg-indigo-50 transition"
                                >
                                    Book Appointment
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selectedDoctor && (
                <DoctorProfileModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
            )}
        </>
    );
}
