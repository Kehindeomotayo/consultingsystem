"use client";

import { useSocket } from "@/context/SocketContext";
import { useState, useEffect, useRef } from "react";

export default function ConsultationChat(params) {
    const { socket, isConnected } = useSocket();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (socket) {
            socket.on('new_consultation_request', (data) => {
                console.log('New consultation request for you:', data);
                // Update your UI to show the new request
            });

            socket.on('new_message', (message) => {
                console.log('New message:', message);
                // Update your chat UI
            });

            // Example of emitting an event (when a doctor sends a message)
            const handleSendMessage = (consultationId, content) => {
                socket.emit('send_message', { consultationId, content });
            };

            // Clean up event listeners
            return () => {
                socket.off('new_consultation_request');
                socket.off('new_message');
            };
        }
    }, [socket]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (newMessage.trim() && socket) {
            socket.emit("consultation:message", {
                consultationId: params.id,
                content: newMessage,
            });
            setNewMessage("");
        }
    };

    return (
        // <div className="flex flex-col h-screen p-4">
        //     <h1 className="text-2xl font-bold mb-4">Consultation Chat</h1>
        //     <div className="flex-1 overflow-y-auto mb-4">
        //         {messages.map((msg) => (
        //             <div key={msg.id} className="mb-2 p-2 bg-gray-100 rounded">
        //                 <p>{msg.content}</p>
        //             </div>
        //         ))}
        //         <div ref={messagesEndRef} />
        //     </div>
        //     <div className="flex gap-2">
        //         <input
        //             type="text"
        //             className="flex-1 p-2 border rounded"
        //             value={newMessage}
        //             onChange={(e) => setNewMessage(e.target.value)}
        //             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        //             placeholder="Type your message..."
        //         />
        //         <button
        //             className="bg-blue-500 text-white px-4 py-2 rounded"
        //             onClick={sendMessage}
        //         >
        //             Send
        //         </button>
        //     </div>
        // </div>
        <div>
            <h1>Doctor Consultations</h1>
            <p>Socket Connected: {isConnected ? 'Yes' : 'No'}</p>
            {/* UI elements for managing consultations and chat */}
        </div>
    );
}