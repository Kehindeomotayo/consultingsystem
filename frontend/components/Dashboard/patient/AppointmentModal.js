'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function AppointmentModal({ doctor, onClose }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [timeSlots, setTimeSlots] = useState([]);

  const doctorName = `${doctor.firstName} ${doctor.lastName}`;
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || '';
  const doctorImage = doctor?.avatar
    ? `${backendUrl}${doctor.avatar}`
    : '/images/patient2.jpg';

  useEffect(() => {
    if (selectedDate) {
      const simulatedSlots = [
        { time: '10 AM - 12 PM', disabled: Math.random() > 0.5 },
        { time: '2 PM - 4 PM', disabled: Math.random() > 0.5 },
        { time: '4 PM - 6 PM', disabled: Math.random() > 0.5 },
        { time: '6 PM - 8 PM', disabled: Math.random() > 0.5 },
      ];
      setTimeSlots(simulatedSlots);
      setSelectedTime('');
    }
  }, [selectedDate]);

  const handleBook = async () => {
    if (!selectedDate || !selectedTime) return;

    try {
      // Convert time slot like "10 AM - 12 PM" into a 24-hour format start time (e.g. "10:00")
      const timeStartRaw = selectedTime.split(' - ')[0]; // "10 AM"
      const timeParts = timeStartRaw.match(/(\d+)(?::(\d+))?\s*(AM|PM)/i);

      if (!timeParts) throw new Error('Invalid time format');

      let [_, hour, minute = '00', period] = timeParts;
      hour = parseInt(hour, 10);
      minute = parseInt(minute, 10);

      if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
      if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;

      const formattedTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

      const appointmentDateTime = new Date(`${selectedDate}T${formattedTime}:00`);

      const payload = {
        doctorId: doctor.id,
        doctorUserId: doctor.userId,
        doctorName,
        appointmentDateTime: appointmentDateTime.toISOString(),
        timeRange: selectedTime,
      };

      const res = await fetch('/api/appointmentbooking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Failed to book appointment');

      alert(`✅ Appointment booked on ${selectedDate} at ${selectedTime}`);
      onClose();
    } catch (err) {
      console.error('Booking error:', err);
      alert('❌ Failed to book appointment');
    }
  };


  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-5 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
        >
          <X />
        </button>

        {/* Doctor Info */}
        <div className="flex flex-col items-center text-center mb-4">
          <div className="w-20 h-20 relative rounded-full overflow-hidden border-4 border-purple-500 shadow mb-2">
            <Image
              src={doctorImage}
              alt={`${doctor?.firstName || ''} ${doctor?.lastName || ''}`}
              width={80}
              height={80}
              className="rounded-full border-4 border-white shadow-md object-cover"
            />
          </div>
          <h2 className="text-xl font-bold">{doctorName}</h2>
          <p className="text-sm text-gray-600">{doctor.specialization}</p>
          <p className="text-sm text-gray-500">
            Email: {doctor.email || 'doctor@example.com'}
          </p>
        </div>

        {/* Date Picker */}
        <label className="block text-sm font-semibold mb-1">Select Date</label>
        <input
          type="date"
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4"
          min={today}
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        {/* Time Slots */}
        {selectedDate && (
          <>
            <label className="block text-sm font-semibold mb-2">Available Time Slots</label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {timeSlots.map((slot, index) => (
                <button
                  key={index}
                  disabled={slot.disabled}
                  onClick={() => setSelectedTime(slot.time)}
                  className={`py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${slot.disabled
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
          </>
        )}

        {/* Confirm Button */}
        <button
          onClick={handleBook}
          disabled={!selectedDate || !selectedTime}
          className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50"
        >
          Confirm Appointment
        </button>
      </div>
    </div>
  );
}
