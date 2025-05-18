'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const times = [
    { time: '10 AM - 12 PM', disabled: true },
    { time: '2 PM - 4 PM', disabled: false },
    { time: '4 PM - 6 PM', disabled: false },
    { time: '6 PM - 8 PM', disabled: false },
];

export default function AppointmentModal({ doctor, onClose }) {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    const handleBook = () => {
        alert(`Appointment booked with ${doctor.name} on ${selectedDate} at ${selectedTime}`);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
                >
                    <X />
                </button>

                <div className="text-center mb-4">
                    <h2 className="text-xl font-bold">Book Appointment</h2>
                    <p className="text-sm text-gray-600 mt-1">{doctor.name} – {doctor.specialization}</p>
                </div>

                <label className="block text-sm font-semibold mb-1">Select Date</label>
                <input
                    type="date"
                    className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
                    onChange={(e) => setSelectedDate(e.target.value)}
                />

                <label className="block text-sm font-semibold mb-2">Available Time Slots</label>
                <div className="grid grid-cols-2 gap-2">
                    {times.map((slot, index) => (
                        <button
                            key={index}
                            disabled={slot.disabled}
                            onClick={() => setSelectedTime(slot.time)}
                            className={`py-2 rounded-lg text-sm font-medium border ${
                                slot.disabled
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : selectedTime === slot.time
                                    ? 'bg-purple-600 text-white'
                                    : 'bg-white hover:bg-purple-100'
                            }`}
                        >
                            {slot.time}
                        </button>
                    ))}
                </div>

                <button
                    onClick={handleBook}
                    disabled={!selectedDate || !selectedTime}
                    className="mt-6 w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50"
                >
                    Confirm Appointment
                </button>
            </div>
        </div>
    );
}
