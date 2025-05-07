"use client"

import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // Initialize socket connection when component mounts
        const socketInstance = io(process.env.NEXT_PUBLIC_BACKEND_URL, {
            path: "/api/socketio",
            // addTrailingSlash: false,
            withCredentials: true,
            autoConnect: false, // Wait until we have auth token
        });

        setSocket(socketInstance);

        return () => {
            // Cleanup on unmount
            socketInstance.disconnect();
        };
    }, []);

    const connectSocket = (token) => {
        if (socket) {
            socket.auth = { token };
            socket.connect();

            socket.on("connect", () => {
                console.log("Socket connected");
                setIsConnected(true);
            });

            socket.on("disconnect", () => {
                console.log("Socket disconnected");
                setIsConnected(false);
            });
        }
    };

    const disconnectSocket = () => {
        if (socket) {
            socket.disconnect();
        }
    };

    return (
        <SocketContext.Provider value={{ socket, isConnected, connectSocket, disconnectSocket }}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => useContext(SocketContext);