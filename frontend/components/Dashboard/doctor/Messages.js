'use client';

import { useState } from 'react';

export default function DoctorMessages() {
  // State to store the messages
  const [messages, setMessages] = useState([
    {
      sender: 'Dr. Amina Mburu',
      text: 'Your lab results are ready. Please review them.',
      timestamp: 'May 5, 2025 - 10:15 AM',
      isDoctor: true, // Mark as sent by the doctor
    },
    {
      sender: 'Patient John Doe',
      text: 'Thank you, Dr. Mburu! I will check them now.',
      timestamp: 'May 5, 2025 - 10:30 AM',
      isDoctor: false, // Mark as sent by the patient
    },
    {
      sender: 'Dr. Amina Mburu',
      text: 'Please let me know if you have any questions regarding the results.',
      timestamp: 'May 5, 2025 - 10:45 AM',
      isDoctor: true, // Mark as sent by the doctor
    },
  ]);

  // State for the new message input
  const [newMessage, setNewMessage] = useState('');

  // Handle adding a new message
  const handleAddMessage = () => {
    if (newMessage.trim()) {
      const newMessageObject = {
        sender: 'Dr. Amina Mburu', // Assume the doctor sends the message
        text: newMessage,
        timestamp: new Date().toLocaleString(), // Current timestamp
        isDoctor: true, // Mark as sent by the doctor
      };
      setMessages([...messages, newMessageObject]);
      setNewMessage(''); // Clear input field
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-4">Patient Messages</h2>
      
      {/* Displaying the messages */}
      <div className="space-y-3">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`p-3 rounded bg-${message.isDoctor ? 'blue' : 'green'}-100`}
          >
            <p className={`font-medium ${message.isDoctor ? 'text-blue-600' : 'text-green-600'}`}>
              {message.sender}
            </p>
            <p className="text-sm text-gray-600">{message.text}</p>
            <p className="text-xs text-gray-400 mt-1">{message.timestamp}</p>
          </div>
        ))}
      </div>

      {/* Input for adding a new message */}
      <div className="mt-4">
        <textarea
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="border rounded p-2 w-full"
          rows="3"
          placeholder="Type your response..."
        ></textarea>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          onClick={handleAddMessage}
        >
          Send Message
        </button>
      </div>
    </div>
  );
}
