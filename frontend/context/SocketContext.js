import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // Initialize socket connection when component mounts
        const socketInstance = io(process.env.NEXT_PUBLIC_API_BASE_URL, {
            path: "/api/socketio",
            addTrailingSlash: false,
            withCredentials: true,
            autoConnect: false, // Wait until we have auth token
        });

        setSocket(socketInstance);

        return () => {
            // Cleanup on unmount
            socketInstance.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!socket) return;

        const onConnect = () => setIsConnected(true);
        const onDisconnect = () => setIsConnected(false);

        socket.on("connect", onConnect);
        socket.on("disconnect", onDisconnect);

        return () => {
            socket.off("connect", onConnect);
            socket.off("disconnect", onDisconnect);
        };
    }, [socket]);

    return (
        <SocketContext.Provider value={{ socket, isConnected }}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => useContext(SocketContext);