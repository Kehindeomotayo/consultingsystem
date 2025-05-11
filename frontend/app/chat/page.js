import ConsultationList from "@/components/consultation/ConsultationList";

export default function ChatPage() {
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
            <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-center h-full bg-gray-50">
                    <div className="text-center p-6 max-w-md">
                        <h3 className="text-lg font-medium text-gray-900">Select a conversation</h3>
                        <p className="mt-2 text-gray-500">
                            Choose a conversation from the sidebar to view messages
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}