'use client';

import { useState, useEffect } from 'react';
import ChatWindow from './ChatWindow';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';
import Image from 'next/image';

export default function MessagesPage({ onClose }) {
    const { socket } = useSocket();
    const user = useAuthStore((state) => state.user?.profile || null);
    const [conversations, setConversations] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const res = await fetch('/api/consultations');
                if (!res.ok) throw new Error('Failed to fetch conversations');
                const data = await res.json();
                setConversations(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchConversations();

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
            name: `${other?.role === 'doctor' ? 'Dr. ' : ''}${profile?.firstName || 'Unknown'} ${profile?.lastName || ''}`.trim(),
            avatar: profile?.avatar || '',
        };
    };
    

    return (
        <div className="bg-white shadow rounded-xl p-4">
            <div className="bg-white rounded-xl w-full max-w-5xl h-[90vh] flex overflow-hidden shadow-lg relative">
                {!selectedChat ? (
                    <div className="p-2 overflow-y-auto w-full">
                        <h2 className="text-xl font-semibold mb-4">Messages</h2>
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
                    </div>
                ) : (
                    <ChatWindow conversation={selectedChat} goBack={() => setSelectedChat(null)} />
                )}
            </div>
        </div>
    );
}
