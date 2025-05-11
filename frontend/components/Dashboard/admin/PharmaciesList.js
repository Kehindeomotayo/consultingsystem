'use client';

import { useState } from 'react';
import Image from 'next/image';
import PharmacyProfileModal from './PharmacyModal';

const pharmacies = [
  {
    id: 1,
    name: 'GreenLife Pharmacy',
    location: 'Nairobi, Kenya',
    image: '/images/patient1.jpg',
    description: 'A trusted community pharmacy offering prescription and over-the-counter medications.',
  },
  {
    id: 2,
    name: 'HealthPlus Chemist',
    location: 'Mombasa, Kenya',
    image: '/images/patient2.jpg',
    description: 'Reliable pharmaceutical services and affordable medications for all ages.',
  },
  {
    id: 3,
    name: 'MediCare Pharmacy',
    location: 'Kisumu, Kenya',
    image: '/images/patient3.jpg',
    description: '24/7 pharmacy with licensed pharmacists, wellness products, and delivery services.',
  },
  {
    id: 4,
    name: 'QuickMeds Pharmacy',
    location: 'Eldoret, Kenya',
    image: '/images/patient4.jpg',
    description: 'Fast, efficient prescription services with online ordering options.',
  },
  {
    id: 5,
    name: 'GreenLife Pharmacy',
    location: 'Nairobi, Kenya',
    image: '/images/patient1.jpg',
    description: 'A trusted community pharmacy offering prescription and over-the-counter medications.',
  },
  {
    id: 6,
    name: 'HealthPlus Chemist',
    location: 'Mombasa, Kenya',
    image: '/images/patient2.jpg',
    description: 'Reliable pharmaceutical services and affordable medications for all ages.',
  },
  {
    id: 7,
    name: 'MediCare Pharmacy',
    location: 'Kisumu, Kenya',
    image: '/images/patient3.jpg',
    description: '24/7 pharmacy with licensed pharmacists, wellness products, and delivery services.',
  },
  {
    id: 8,
    name: 'QuickMeds Pharmacy',
    location: 'Eldoret, Kenya',
    image: '/images/patient4.jpg',
    description: 'Fast, efficient prescription services with online ordering options.',
  },
];

export default function PharmaciesList() {
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-semibold">Pharmacy List</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {pharmacies.map((pharmacy) => (
          <div
            key={pharmacy.id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
              <Image src={pharmacy.image} alt={pharmacy.name} fill className="object-cover" />
            </div>
            <h3 className="text-lg font-bold text-center">{pharmacy.name}</h3>
            <p className="text-center text-sm text-gray-500">{pharmacy.location}</p>
            <p className="text-sm mt-2 text-gray-600">{pharmacy.description}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setSelectedPharmacy(pharmacy)}
                className="flex-1 bg-indigo-500 text-white py-2 rounded-full text-sm font-semibold hover:bg-indigo-600 transition"
              >
                View Profile
              </button>
              <button
                onClick={() => alert(`Contact ${pharmacy.name}`)}
                className="flex-1 bg-green-500 text-white py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition"
              >
                Contact
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedPharmacy && (
        <PharmacyProfileModal
          pharmacy={selectedPharmacy}
          onClose={() => setSelectedPharmacy(null)}
        />
      )}
    </div>
  );
}
