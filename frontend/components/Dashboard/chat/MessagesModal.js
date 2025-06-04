'use client';

import { useState, useEffect } from 'react';
import ChatWindow from './ChatWindow';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';
import Image from 'next/image';

export default function MessagesModal({ onClose }) {
    const { socket } = useSocket();
    const user = useAuthStore((state) => state.user?.profile || null);
    const [conversations, setConversations] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [showDoctorList, setShowDoctorList] = useState(false);

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const res = await fetch('/api/consultations');
                if (!res.ok) throw new Error('Failed to fetch conversations');
                const data = await res.json();
                setConversations(data);
            } catch (error) {
                console.error('Error loading conversations:', error);
            }
        };

        const fetchDoctors = async () => {
            try {
                const res = await fetch('/api/doctors');
                if (!res.ok) throw new Error('Failed to fetch doctors');
                const data = await res.json();
                setDoctors(data);
            } catch (error) {
                console.error('Error loading doctors:', error);
            }
        };

        fetchConversations();
        fetchDoctors();
        // console.log(doctors);

        if (socket) {
            const handleNewConversation = (conversation) => {
                setConversations(prev => [...prev, conversation]);
            };
            socket.on('new_conversation', handleNewConversation);
            return () => socket.off('new_conversation', handleNewConversation);
        }
    }, [socket]);

    const getOtherUser = (conversation) => {
        const other = conversation.patientId === user?.userId
            ? conversation.doctor
            : conversation.patient;
    
        // If 'other' is null or undefined, return a generic fallback
        if (!other) {
            return {
                name: 'General Consultation',
                avatar: '/uploads/avatars/c049a691-c9c6-4b82-838b-f36a2b63f6dc-1747811386705-734928388.jpg',
            };
        }
    
        const profile = other?.role === 'doctor'
            ? other?.doctorProfile
            : other?.patientProfile;
    
        return {
            name: `${other.role === 'doctor' ? 'Dr. ' : ''}${profile.firstName} ${profile.lastName}`,
            avatar: profile.avatar || '/images/patient2.jpg',
        };
    };

    const handleStartNewChat = async (doctor) => {
        try {
            const res = await fetch('/api/consultations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ doctorId: doctor.userId, type: 'text' }),
            });

            if (!res.ok) throw new Error('Failed to create conversation');
            const newConv = await res.json();
            setConversations((prev) => [...prev, newConv]);
            setSelectedChat(newConv);
            setShowDoctorList(false);
        } catch (err) {
            console.error('Error creating conversation:', err);
        }
    };

    return (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-xl w-full max-w-5xl h-[90vh] flex overflow-hidden shadow-lg relative">
                {!selectedChat ? (
                    <div className="p-4 overflow-y-auto w-full">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">Messages</h2>
                            <button
                                onClick={() => setShowDoctorList(true)}
                                className="bg-indigo-600 text-white m-3 p-2 left rounded hover:bg-indigo-700"
                            >
                                + New Chat
                            </button>
                        </div>

                        {!showDoctorList ? (
                            <>
                        {conversations.map((conv) => {
                            const otherUser = getOtherUser(conv);
                            const lastMessage = conv.messages?.[0];

                            return (
                                <div
                                    key={conv.id}
                                    className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-300 bg-indigo-100 m-1 cursor-pointer"
                                    onClick={() => setSelectedChat(conv)}
                                >
                                    <Image 
                                    width={58} height={58}
                                    src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${otherUser.avatar}`} alt={otherUser.name} className="w-12 h-12 rounded-full" />
                                    <div className="flex-1">
                                        <h3 className="font-semibold">{otherUser.name}</h3>
                                        <p className="text-sm text-gray-500 truncate">{lastMessage?.content || 'No messages yet'}</p>
                                    </div>
                                    <span className="text-xs text-gray-400">{/* lastMessage?.time || '' */}</span>
                                </div>
                            );
                        })}
                            </>
                        ) : (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Select a Doctor</h3>
                                {/* {console.log(doctors)} */}
                                {doctors.map((doc) => (
                                    <div
                                        key={doc.userId}
                                        className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-300 bg-blue-50 m-1 cursor-pointer"
                                        onClick={() => handleStartNewChat(doc)}
                                    >
                                        
                                        <Image
                                                width={58} height={58}
                                                src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${doc.avatar}`} alt={doc.name} className="w-12 h-12 rounded-full" />
                                        <div className="flex-1">
                                            <h3 className="font-semibold">Dr. {doc?.firstName} {doc?.lastName}</h3>
                                            <p className="text-sm text-gray-500">{doc?.specialization || 'General'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <ChatWindow conversation={selectedChat} goBack={() => setSelectedChat(null)} />
                )}

                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl font-bold"
                >
                    ×
                </button>
            </div>
        </div>
    );
}
