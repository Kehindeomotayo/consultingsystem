import ConsultationList from '@/components/consultation/ConsultationList';
import ChatMessages from '@/components/consultation/ChatMessages';

export default function ConversationPage({
    params,
}) {
    if (!params) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <p>Loading conversation...</p>
            </div>
        );
    }
    return (
        <>
            <div className="hidden md:block md:w-80 lg:w-96 border-r">
                <div className="h-full flex flex-col">
                    <div className="p-4 border-b">
                        <h2 className="text-xl font-semibold">Conversations</h2>
                    </div>
                    <ConsultationList />
                </div>
            </div>
            {params.consultationId ? (
                <ChatMessages consultationId={params.consultationId} />
            ) : (
                <div className="flex items-center justify-center h-full">
                    <p>Select a conversation to start chatting</p>
                </div>
            )}
        </>
    );
}