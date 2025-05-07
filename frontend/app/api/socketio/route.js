import { NextApiRequest, NextApiResponse } from "next";
import { Server } from "socket.io";

// This is a workaround for Next.js 13+ App Router
export default async function handler(req, res) {
    if (res.socket.server.io) {
        console.log("Socket is already running");
        res.end();
        return;
    }

    console.log("Initializing Socket.io server");
    const io = new Server(res.socket.server);
    res.socket.server.io = io;

    io.on("connection", (socket) => {
        console.log(`Client connected: ${socket.id}`);

        socket.on("disconnect", () => {
            console.log(`Client disconnected: ${socket.id}`);
        });
    });

    res.end();
}