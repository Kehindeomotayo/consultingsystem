import { Inter } from 'next/font/google';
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
        <html lang="en">
            <body className={inter.className} suppressHydrationWarning>
                <div className="flex h-screen">
                    {children}
                </div>
            </body>
        </html>
    );
}