'use client';

import { useState } from 'react';
import ChatWindow from './ChatWindow';

const mockContacts = [
    {
        id: 1,
        name: 'Maria Elena',
        avatar: '/images/patient2.jpg',
        lastMessage: 'Have a great day!',
        time: '2:14 PM',
    },
    {
        id: 2,
        name: 'Leslie Alexander',
        avatar: '/images/patient2.jpg',
        lastMessage: 'Send a photo',
        time: '1:30 PM',
    },
    {
        id: 3,
        name: 'John Doe',
        avatar: '/images/patient2.jpg',
        lastMessage: 'Some information about your appointment',
        time: '11:30 AM',
    },
    {
        id: 4,
        name: 'Jane Smith',
        avatar: '/images/patient2.jpg',
        lastMessage: 'Your prescription is ready for pickup',
        time: '10:45 AM',
    },
    {
        id: 5,
        name: 'Michael Johnson',
        avatar: '/images/patient2.jpg',
        lastMessage: 'Reminder: Your appointment is tomorrow at 3 PM',
        time: '9:00 AM',
    },
    // Add more mock contacts
];

export default function MessagesModal({ onClose }) {
    const [selectedChat, setSelectedChat] = useState(null);

    return (
        <div
            className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-xl w-full max-w-5xl h-[90vh] flex overflow-hidden shadow-lg relative">
                {!selectedChat ? (
                    <div className="w-1/3 border-r p-4 overflow-y-auto">
                        <h2 className="text-xl font-semibold mb-4">Messages</h2>
                        {mockContacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-300 bg-indigo-100 m-1 cursor-pointer"
                                onClick={() => setSelectedChat(contact)}
                            >
                                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full" />
                                <div className="flex-1">
                                    <h3 className="font-semibold">{contact.name}</h3>
                                    <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
                                </div>
                                <span className="text-xs text-gray-400">{contact.time}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <ChatWindow contact={selectedChat} goBack={() => setSelectedChat(null)} />
                )}
                <button onClick={onClose} className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl font-bold">
                    ×
                </button>
            </div>
        </div>
    );
}
