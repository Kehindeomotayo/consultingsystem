// components/SupportChat/SupportChatButton.js
'use client';
import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';
import SupportChatWindow from './SupportChatWindow';

export default function SupportChatButton() {
    const [isOpen, setIsOpen] = useState(false);
    const isProcessing = useRef(false);

    const handleClick = () => {
        if (isProcessing.current) return;
        isProcessing.current = true;
        setIsOpen(true);
        setTimeout(() => {
            isProcessing.current = false;
        }, 1000); // 1 second cooldown
    };

    return (
        <>
            <Button
                onClick={handleClick}
                className="fixed bottom-20 right-6 rounded-full p-4 shadow-lg cursor-pointer"
            >
                <MessageSquare className="h-6 w-6" />
            </Button>
            {isOpen && <SupportChatWindow onClose={() => setIsOpen(false)} />}
        </>
    );
}