'use client';

import { useState } from 'react';
import Image from 'next/image';
import DoctorProfileModal from './DoctorModal';
import AppointmentModal from './AppointmentModal';

const doctors = [
    {
        id: 1,
        name: "Dr. Mercy K.",
        specialization: "Cardiologist",
        image: "/images/doctor1.jpg",
        description:
            "Experienced in treating complex cardiovascular issues. Dedicated to improving heart health.",
    },
    {
        id: 2,
        name: "Dr. Brian M.",
        specialization: "Dermatologist",
        image: "/images/doctor2.jpg",
        description:
            "Specialist in skin care and treatment with over 10 years of experience in cosmetic dermatology.",
    },
    {
        id: 3,
        name: "Dr. Susan A.",
        specialization: "Pediatrician",
        image: "/images/doctor3.jpg",
        description:
            "Focused on children's health and development with a gentle, family-centered approach.",
    },
    {
        id: 4,
        name: "Dr. Daniel O.",
        specialization: "Orthopedic Surgeon",
        image: "/images/doctor4.jpg",
        description:
            "Highly skilled in bone and joint surgery with a passion for mobility restoration.",
    },
    {
        id: 5,
        name: "Dr. Lisa R.",
        specialization: "Neurologist",
        image: "/images/doctor5.jpg",
        description:
            "Experienced in treating complex neurological disorders with a focus on patient education.",
    },
    {
        id: 6,
        name: "Dr. Michael T.",
        specialization: "Psychiatrist",
        image: "/images/doctor6.jpg",
        description:
            "Specialist in mental health with a compassionate approach to therapy and medication management.",
    },
    {
        id: 7,
        name: "Dr. Emily W.",
        specialization: "Endocrinologist",
        image: "/images/doctor7.jpg",
        description:
            "Focused on hormonal disorders with expertise in diabetes and thyroid conditions.",
    },
    {
        id: 8,
        name: "Dr. James H.",
        specialization: "Ophthalmologist",
        image: "/images/doctor8.jpg",
        description:
            "Highly skilled in eye care and surgical procedures with a dedication to preserving vision.",
    },
];

export default function DoctorList() {
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [bookingDoctor, setBookingDoctor] = useState(null);

    return (
        <div className="space-y-4 p-4">
            <h1 className="text-2xl font-semibold">Doctor List</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {doctors.map((doctor) => (
                    <div
                        key={doctor.id}
                        className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4 bg-indigo-200">
                            {/* <Image src={doctor.image} alt={doctor.name} fill className="object-cover" /> */}
                        </div>
                        <div className="flex items-center -mt-12 justify-center">
                            <Image
                                src={doctor.image}
                                alt={doctor.name}
                                width={80}
                                height={80}
                                className="rounded-full border-4 border-white shadow-md z-50"
                            />
                        </div>
                        <h3 className="text-lg font-bold text-center mt-2">{doctor.name}</h3>
                        <p className="text-center text-sm text-gray-500">{doctor.specialization}</p>
                        <p className="text-sm mt-2 text-gray-600">{doctor.description}</p>

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => setSelectedDoctor(doctor)}
                                className="flex-1 bg-indigo-500 text-white py-2 rounded-full text-sm font-semibold hover:bg-indigo-600 transition"
                            >
                                View Profile
                            </button>
                            <button
                                onClick={() => setBookingDoctor(doctor)}
                                className="flex-1 bg-purple-600 text-white py-2 rounded-full text-sm font-semibold hover:bg-purple-700 transition"
                            >
                                Book Appointment
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Profile Modal */}
            {selectedDoctor && (
                <DoctorProfileModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
            )}

            {/* Appointment Modal */}
            {bookingDoctor && (
                <AppointmentModal doctor={bookingDoctor} onClose={() => setBookingDoctor(null)} />
            )}
        </div>
    );
}
