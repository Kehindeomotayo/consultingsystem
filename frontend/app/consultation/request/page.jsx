"use client";

import { useSocket } from "@/context/SocketContext";
import { useState, useEffect } from "react";

export default function ConsultationRequest() {
    const { socket, isConnected } = useSocket();
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {
        if (!socket) return;

        const onConsultationResponse = (response) => {
            setStatus(response.message);
        };

        socket.on("consultation:response", onConsultationResponse);

        return () => {
            socket.off("consultation:response", onConsultationResponse);
        };
    }, [socket]);

    const handleSubmit = () => {
        if (socket && isConnected) {
            console.log(socket);
            console.log(isConnected);
            socket.emit("consultation_request", {
                message,
                timestamp: new Date().toISOString(),
            });
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Request Consultation</h1>
            <textarea
                className="w-full p-2 border rounded mb-4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your symptoms..."
            />
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
                onClick={handleSubmit}
                disabled={!isConnected}
            >
                {isConnected ? "Send Request" : "Connecting..."}
            </button>
            {status && <p className="mt-4">Status: {status}</p>}
        </div>
    );
}