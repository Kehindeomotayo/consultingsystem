'use client';

import { useState } from 'react';

export default function Messages() {
  // State to store the messages
  const [messages, setMessages] = useState([
    {
      sender: 'Dr. Amina Mburu',
      text: 'Your lab results are ready. Please review them.',
      timestamp: 'May 5, 2025 - 10:15 AM',
    },
    {
      sender: 'Lab Team',
      text: 'Sample received. Results will be ready in 24 hours.',
      timestamp: 'May 4, 2025 - 3:47 PM',
    },
  ]);

  // State for the new message input
  const [newMessage, setNewMessage] = useState('');

  // Handle adding a new message
  const handleAddMessage = () => {
    if (newMessage.trim()) {
      const newMessageObject = {
        sender: 'You', // Or dynamically set it based on the logged-in user
        text: newMessage,
        timestamp: new Date().toLocaleString(), // Current timestamp
      };
      setMessages([...messages, newMessageObject]);
      setNewMessage(''); // Clear input field
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="text-xl font-semibold mb-4">Messages</h2>
      
      {/* Displaying the messages */}
      <div className="space-y-3">
        {messages.map((message, index) => (
          <div key={index} className="border p-3 rounded bg-gray-50">
            <p className="font-medium">{message.sender}</p>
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
          placeholder="Type your message..."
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
