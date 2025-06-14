'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

export default function ConsultationWindow() {
    const [consultations, setConsultations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedConsultation, setSelectedConsultation] = useState(null);

    useEffect(() => {
        const fetchConsultations = async () => {
            try {
                const res = await fetch('/api/patientscheduled', {
                    method: 'GET',
                    credentials: 'include',
                });

                const data = await res.json();
                console.log('Fetched consultation data:', data);

                if (!res.ok) {
                    throw new Error(data.error || 'Failed to fetch consultations');
                }

                const parsed = Array.isArray(data) ? data : data.consultations || [];
                console.log('Parsed consultations:', parsed);
                setConsultations(parsed);
            } catch (err) {
                console.error('Error fetching consultations:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchConsultations();
    }, []);

    return (
        <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-xl font-semibold mb-4">Scheduled Consultations</h2>

            {loading ? (
                <p className="text-sm text-gray-500">Loading consultations...</p>
            ) : error ? (
                <p className="text-sm text-red-500">{error}</p>
            ) : consultations.length === 0 ? (
                <p className="text-sm text-gray-500">No scheduled consultations found.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {consultations.map((consultation, index) => (
                        <div
                            key={consultation.id || index}
                            className="border border-gray-200 p-4 rounded bg-white shadow-sm hover:shadow-md transition"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-semibold text-gray-800">
                                        Dr. {consultation?.doctor?.doctorProfile?.firstName}{' '}
                                        {consultation?.doctor?.doctorProfile?.lastName}
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        {new Date(consultation.scheduledAt).toLocaleString()}
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">{consultation.notes}</p>
                                    <p className="text-sm text-gray-500">
                                        Status: {consultation.status}
                                    </p>
                                    <br />
                                    <button
                                        onClick={() => setSelectedConsultation(consultation)}
                                        className="text-gray-500 hover:text-blue-600 transition"
                                        title="View details"
                                    >
                                        <Eye className="w-5 h-5" />
                                    </button>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {selectedConsultation && (
                <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
                    <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
                        <button
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                            onClick={() => setSelectedConsultation(null)}
                        >
                            &times;
                        </button>
                        <h3 className="text-lg font-semibold mb-2">Consultation Details</h3>
                        <div className="space-y-1 text-sm text-gray-700">
                            <p>
                                <strong>Doctor:</strong>{' '}
                                {selectedConsultation.doctor?.doctorProfile?.firstName}{' '}
                                {selectedConsultation.doctor?.doctorProfile?.lastName}
                            </p>
                            <p>
                                <strong>Email:</strong> {selectedConsultation.doctor?.email}
                            </p>
                            <p>
                                <strong>Date:</strong>{' '}
                                {new Date(selectedConsultation.scheduledAt).toLocaleString()}
                            </p>
                            <p>
                                <strong>Status:</strong> {selectedConsultation.status}
                            </p>
                            <p>
                                <strong>Type:</strong> {selectedConsultation.type}
                            </p>
                            {selectedConsultation.notes && (
                                <p>
                                    <strong>Notes:</strong> {selectedConsultation.notes}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
