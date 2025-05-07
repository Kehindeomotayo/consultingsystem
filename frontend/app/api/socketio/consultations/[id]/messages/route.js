import { NextResponse } from "next/server";

export async function GET(request) {
    // In a real app, you would fetch from your database
    const mockMessages = [
        { id: "1", content: "Hello, how can I help you?" },
        { id: "2", content: "I'm experiencing headaches" },
    ];

    return NextResponse.json(mockMessages);
}