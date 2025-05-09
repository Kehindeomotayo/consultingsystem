'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FlaskConical, MessageCircle } from 'lucide-react';
import LabProfileModal from './LabModal';

const labs = [
    {
        id: 1,
        name: 'Alpha Diagnostics Lab',
        type: 'Clinical Pathology',
        image: '/images/lab1.jpg',
        description: 'Specializes in comprehensive blood tests, hormone panels, and allergy testing with quick turnaround times.',
        phone: '+254-701234567',
        email: 'info@alphalab.co.ke',
        license: 'LAB-KEN-10293',
        address: '123 Medical Plaza, Nairobi'
    },
    {
        id: 2,
        name: 'BioScan Labs',
        type: 'Molecular Biology',
        image: '/images/lab2.jpg',
        description: 'Pioneers in genetic sequencing, COVID-19 PCR testing, and cancer marker analysis with cutting-edge technology.',
        phone: '+254-722456789',
        email: 'support@bioscan.co.ke',
        license: 'LAB-KEN-20495',
        address: '456 Science Park, Mombasa Road'
    },
    {
        id: 3,
        name: 'Precision Path Labs',
        type: 'Histopathology',
        image: '/images/lab1.jpg',
        description: 'Experts in tissue analysis, biopsy interpretation, and cytology services with board-certified pathologists.',
        phone: '+254-733678901',
        email: 'contact@precisionpath.co.ke',
        license: 'LAB-KEN-30712',
        address: '789 Hospital Lane, Westlands'
    },
    {
        id: 4,
        name: 'Metro Toxicology Center',
        type: 'Forensic Toxicology',
        image: '/images/lab2.jpg',
        description: 'Specialized in drug screening, workplace testing, and post-mortem toxicology analysis for legal cases.',
        phone: '+254-744890123',
        email: 'tests@metrotox.co.ke',
        license: 'LAB-KEN-40983',
        address: '321 Justice Avenue, Upper Hill'
    },
    {
        id: 5,
        name: 'Pediatric Lab Plus',
        type: 'Pediatric Diagnostics',
        image: '/images/lab1.jpg',
        description: 'Child-friendly testing facility specializing in newborn screening and pediatric metabolic disorders.',
        phone: '+254-755012345',
        email: 'care@pedilab.co.ke',
        license: 'LAB-KEN-50261',
        address: '654 Childrens Way, Karen'
    },
    {
        id: 6,
        name: 'Veterinary Diagnostic Hub',
        type: 'Veterinary Pathology',
        image: '/images/lab2.jpg',
        description: 'Comprehensive animal testing including zoonotic disease screening and livestock health monitoring.',
        phone: '+254-766123456',
        email: 'vet@diagnostichub.co.ke',
        license: 'LAB-KEN-60574',
        address: '987 Animal Care Center, Limuru Road'
    },
    {
        id: 7,
        name: 'Fertility Insights Lab',
        type: 'Reproductive Testing',
        image: '/images/lab1.jpg',
        description: 'Advanced fertility hormone panels, semen analysis, and IVF support testing with discrete services.',
        phone: '+254-777234567',
        email: 'privacy@fertilityinsights.co.ke',
        license: 'LAB-KEN-70892',
        address: '246 Hope Street, Kilimani'
    },
    {
        id: 8,
        name: 'Diabetes Care Center',
        type: 'Endocrine Testing',
        image: '/images/lab2.jpg',
        description: 'Specialized in HbA1c, continuous glucose monitoring, and comprehensive diabetes management panels.',
        phone: '+254-788345678',
        email: 'help@diabetescare.co.ke',
        license: 'LAB-KEN-80135',
        address: '135 Sugar Lane, Parklands'
    },
    {
        id: 9,
        name: 'Allergy & Asthma Lab',
        type: 'Immunology',
        image: '/images/lab1.jpg',
        description: 'Complete allergy testing including food, environmental, and patch testing with immunotherapy options.',
        phone: '+254-799456789',
        email: 'breathe@allergylab.co.ke',
        license: 'LAB-KEN-90472',
        address: '579 Fresh Air Boulevard, Runda'
    },
    {
        id: 10,
        name: 'Occupational Health Labs',
        type: 'Workplace Screening',
        image: '/images/lab2.jpg',
        description: 'DOT physicals, drug testing, and occupational exposure monitoring for corporate clients.',
        phone: '+254-710567890',
        email: 'corporate@ohlabs.co.ke',
        license: 'LAB-KEN-100356',
        address: '864 Business Park, Industrial Area'
    }
];

export default function Labslist() {
    const [selectedLab, setSelectedLab] = useState(null);

    return (
        <div className="space-y-4 p-4">
            <h1 className="text-2xl font-semibold">Laboratories List</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {labs.map((lab) => (
                    <div
                        key={lab.id}
                        className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
                            <Image src={lab.image} alt={lab.name} fill className="object-cover" />
                        </div>
                        <div className="flex items-center -mt-12 justify-center">
                            <Image
                                src={lab.image}
                                alt={lab.name}
                                width={80}
                                height={80}
                                className="rounded-full border-4 border-white shadow-md"
                            />
                        </div>
                        <h3 className="text-lg font-bold text-center mt-2">{lab.name}</h3>
                        <p className="text-center text-sm text-gray-500">{lab.type}</p>
                        <p className="text-sm mt-2 text-gray-600">{lab.description}</p>

                        <div className="flex gap-2 mt-4">
                            <button
                                onClick={() => setSelectedLab(lab)}
                                className="flex-1 bg-blue-600 text-white py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition"
                            >
                                View Profile
                            </button>
                            <button
                                onClick={() => alert(`Message ${lab.name}`)}
                                className="flex-1 bg-green-600 text-white py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition"
                            >
                                Message
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedLab && (
                <LabProfileModal lab={selectedLab} onClose={() => setSelectedLab(null)} />
            )}
        </div>
    );
}
