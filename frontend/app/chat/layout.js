import { Inter } from 'next/font/google';
import ConsultationList from '@/components/consultation/ConsultationList';
import '../globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'Health App Chat',
    description: 'Chat with your healthcare provider',
};

export default function ChatLayout({
    children,
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className} suppressHydrationWarning>
                <div className="flex h-screen">
                    <div className="hidden md:block md:w-80 lg:w-96 border-r">
                        <div className="h-full flex flex-col">
                            <div className="p-4 border-b">
                                <h2 className="text-xl font-semibold">Conversations</h2>
                            </div>
                            <ConsultationList />
                        </div>
                    </div>
                    {children}
                </div>
            </body>
        </html>
    );
}