'use client';

import { useState, useEffect } from 'react';
import ChatWindow from './ChatWindowModal';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';
import Image from 'next/image';

export default function MessagesModal({ recipient = null, onClose }) {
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

                // If a recipient doctor is passed, auto start a chat
                if (recipient) {
                    const existing = data.find(
                        conv =>
                            (conv.doctorId === recipient.userId && conv.patientId === user.userId) ||
                            (conv.patientId === recipient.userId && conv.doctorId === user.userId)
                    );
                    if (existing) {
                        setSelectedChat(existing);
                    } else {
                        await handleStartNewChat(recipient);
                    }
                }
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

        if (socket) {
            const handleNewConversation = (conversation) => {
                setConversations(prev => [...prev, conversation]);
            };
            socket.on('new_conversation', handleNewConversation);
            return () => socket.off('new_conversation', handleNewConversation);
        }
    }, [socket, handleStartNewChat, recipient, user]);

    const getOtherUser = (conversation) => {
        const other = conversation.patientId === user?.userId
            ? conversation.doctor
            : conversation.patient;

        if (!other) {
            return {
                name: 'General Consultation',
                avatar: '/uploads/avatars/default-avatar.jpg',
            };
        }

        const profile = other?.role === 'doctor'
            ? other?.doctorProfile
            : other?.patientProfile;

        return {
            name: `${other.role === 'doctor' ? 'Dr. ' : ''}${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`,
            avatar: profile?.avatar || '/images/patient2.jpg',
        };
    };

    const handleStartNewChat = async (doctor) => {
        try {
            const res = await fetch('/api/consultations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    issue: 'Hello',
                    patientId: user.userId,
                    doctorId: doctor.userId,
                    type: 'text',
                }),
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
                           {/* unnecessary for now  */}
                            {/* <button
                                onClick={() => setShowDoctorList(true)}
                                className="bg-indigo-600 text-white m-3 p-2 rounded hover:bg-indigo-700"
                            >
                                + New Chat
                            </button> */}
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
                                                alt={otherUser.name}
                                                width={58}
                                                height={58}
                                                src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${otherUser.avatar}`}
                                                className="w-12 h-12 rounded-full"
                                            />

                                            <div className="flex-1">
                                                <h3 className="font-semibold">{otherUser.name}</h3>
                                                <p className="text-sm text-gray-500 truncate">{lastMessage?.content || 'No messages yet'}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </>
                        ) : (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Select a Doctor</h3>
                                {doctors.map((doc) => (
                                    <div
                                        key={doc.userId}
                                        className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-300 bg-blue-50 m-1 cursor-pointer"
                                        onClick={() => handleStartNewChat(doc)}
                                    >
                                        <Image
                                            alt={doc.firstName}
                                            width={58}
                                            height={58}
                                            src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${doc.avatar}`}
                                            className="w-12 h-12 rounded-full"
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-semibold">Dr. {doc.firstName} {doc.lastName}</h3>
                                            <p className="text-sm text-gray-500">{doc.specialization || 'General'}</p>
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
