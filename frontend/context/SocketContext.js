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
            withCredentials: true,
            autoConnect: false, // Wait until we have auth token
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
            transports: ['websocket'],
        });

        setSocket(socketInstance);

        socketInstance.on("connect", () => {
            console.log("✅ Socket connected");
            setIsConnected(true);
        });

        socketInstance.on("disconnect", () => {
            console.log("❌ Socket disconnected");
            setIsConnected(false);
        });

        socketInstance.connect();

        return () => {
            // Cleanup on unmount
            socketInstance.disconnect();
        };
    }, []);


    return (
        <SocketContext.Provider value={{ socket, isConnected }}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => useContext(SocketContext);