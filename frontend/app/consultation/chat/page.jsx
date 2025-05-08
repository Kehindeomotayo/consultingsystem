"use client";

import { useSocket } from "@/context/SocketContext";

export default function Chat() {
    const { socket, isConnected } = useSocket();

    const sendMessage = () => {
        if (socket) {
            socket.emit("send_message", {
                consultationId: "abc123",
                content: "Hello from the frontend!",
            });
        }
    };

    return (
        <div>
            <p>Status: {isConnected ? "🟢 Connected" : "🔴 Disconnected"}</p>
            <button onClick={sendMessage}>Send Message</button>
        </div>
    );
}
