'use client';

import { useState } from 'react';

const tabs = ['Chat', 'Video Call', 'Prescribe', 'Test Recommendations', 'Referral Notes'];

export default function ConsultationWindow({ selectedDoctor }) {
    const [activeTab, setActiveTab] = useState('Chat');
    const [chatLog, setChatLog] = useState([]);
    const [message, setMessage] = useState('');
    const [prescription, setPrescription] = useState('');
    const [testRecommendation, setTestRecommendation] = useState('');
    const [referralNote, setReferralNote] = useState('');

    const handleChatSend = () => {
        if (message.trim() === '') return;
        setChatLog([...chatLog, { sender: 'Patient', text: message }]);
        setMessage('');
    };

    return (
        <div className="bg-white p-4 rounded shadow-md">
            <h2 className="text-lg font-semibold mb-4">Consultation with {selectedDoctor || '...'}</h2>

            {/* Tabs */}
            <div className="lex items-center gap-2 space-x-2 mb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        className={`px-4 py-2 mt-3 rounded ${activeTab === tab ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                            }`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content per tab */}
            {activeTab === 'Chat' && (
                <div>
                    <div className="h-40 border border-gray-200 rounded overflow-y-auto p-2 mb-2 bg-gray-50">
                        {chatLog.map((entry, idx) => (
                            <div key={idx} className="mb-1">
                                <span className="font-bold">{entry.sender}:</span> {entry.text}
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            className="flex-1 p-2 border border-gray-300 rounded"
                            placeholder="Type your message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                        <button
                            onClick={handleChatSend}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            Send
                        </button>
                    </div>
                </div>
            )}

            {activeTab === 'Video Call' && (
                <div className="text-center text-blue-700 font-medium">
                    <p>Video call feature will launch here (WebRTC / Twilio integration).</p>
                    <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                        Start Video Call
                    </button>
                </div>
            )}

            {activeTab === 'Prescribe' && (
                <div>
                    <textarea
                        rows={4}
                        value={prescription}
                        onChange={(e) => setPrescription(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded mb-2"
                        placeholder="Write prescription..."
                    />
                    <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                        Save Prescription
                    </button>
                </div>
            )}

            {activeTab === 'Test Recommendations' && (
                <div>
                    <textarea
                        rows={3}
                        value={testRecommendation}
                        onChange={(e) => setTestRecommendation(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded mb-2"
                        placeholder="Enter recommended tests..."
                    />
                    <button className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
                        Save Test Recommendation
                    </button>
                </div>
            )}

            {activeTab === 'Referral Notes' && (
                <div>
                    <textarea
                        rows={3}
                        value={referralNote}
                        onChange={(e) => setReferralNote(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded mb-2"
                        placeholder="Write referral note..."
                    />
                    <button className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">
                        Save Referral Note
                    </button>
                </div>
            )}
        </div>
    );
}
