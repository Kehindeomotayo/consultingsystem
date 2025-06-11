// app/admin/support/page.js
'use client';
import { useEffect, useState } from 'react';
import { useSocket } from '@/context/SocketContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { MessageSquare, User } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';

export default function AdminSupportPage() {
    const [activeRequests, setActiveRequests] = useState([]);
    const [activeChats, setActiveChats] = useState([]);
    const [currentChat, setCurrentChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');
    const { socket, isConnected } = useSocket();

    const user = useAuthStore((state) => state.user);

    useEffect(() => {
        console.log('Socket connected:', socket);
        if (!socket) return;

        // Join support room as admin
        socket.emit('join-support');

        socket.on('new-support-request', (request) => {
            console.log('New support request:', request);
            setActiveRequests(prev => [...prev, request]);
        });

        socket.on('new-support-message', (msg) => {
            if (currentChat?.room === msg.room) {
                setMessages(prev => [...prev, msg]);
            }
        });

        return () => {
            socket.off('new-support-request');
            socket.off('new-support-message');
        };
    }, [socket, currentChat]);

    const acceptRequest = (request) => {
        socket.emit('accept-support-request', { userId: request.userId });
        setCurrentChat({
            room: request.room,
            user: request.userInfo
        });
        setActiveRequests(prev => prev.filter(req => req.userId !== request.userId));
        setActiveChats(prev => [...prev, {
            room: request.room,
            user: request.userInfo
        }]);
    };

    const sendMessage = () => {
        if (message.trim() && currentChat) {
            socket.emit('send-support-message', {
                room: currentChat.room,
                content: message
            });
            setMessage('');
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
            <Card className="md:col-span-1">
                <CardHeader>
                    <CardTitle>Active Requests</CardTitle>
                </CardHeader>
                <CardContent>
                    {activeRequests.length === 0 ? (
                        <p className="text-gray-500">No active requests</p>
                    ) : (
                        <div className="space-y-2">
                            {activeRequests.map((request) => (
                                <div key={request.userId} className="flex items-center justify-between p-2 border rounded">
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        <span>{request.userInfo.name}</span>
                                    </div>
                                    <Button size="sm" onClick={() => acceptRequest(request)}>
                                        Accept
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle>
                        {currentChat ? `Chat with ${currentChat.user.name}` : 'Support Chat'}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {currentChat ? (
                        <>
                            <div className="h-64 border rounded p-3 overflow-y-auto mb-3">
                                {messages.map((msg, i) => (
                                    <div
                                        key={i}
                                        className={`mb-2 ${msg.senderId === user.id ? 'text-right' : 'text-left'}`}
                                    >
                                        <div className={`inline-block p-2 rounded-lg ${msg.senderId === user.id ? 'bg-blue-100 text-blue-900' : 'bg-gray-100 text-gray-900'}`}>
                                            {msg.content}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            {msg.senderId === user.id ? 'You' : msg.senderName} • {new Date(msg.timestamp).toLocaleTimeString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <Input
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                    placeholder="Type your message..."
                                />
                                <Button onClick={sendMessage} disabled={!message.trim()}>
                                    <Send className="h-4 w-4 mr-2" /> Send
                                </Button>
                            </div>
                        </>
                    ) : (
                        <div className="text-center text-gray-500 py-8">
                            <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                            <p>Select a chat to begin</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}