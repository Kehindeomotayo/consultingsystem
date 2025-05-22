'use client';

import { useState } from 'react';

export default function ChatWindow({ contact, goBack }) {
  const [messages, setMessages] = useState([
    { from: 'them', text: "That's Great", time: '9h ago' },
    { from: 'me', text: "I'm interested in your work...", time: '3:00 PM' },
    { from: 'them', text: 'Sure, check this link...', time: '3:02 PM' },
    { from: 'me', text: 'Awesome, will get in touch...', time: '10 mins ago' },
    { from: 'them', text: 'Have a great day!', time: '2 mins ago' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { from: 'me', text: input, time: 'Now' }]);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex items-center p-4 border-b bg-gray-50">
        <button onClick={goBack} className="mr-4 text-lg">←</button>
        <img src={contact.avatar} className="w-10 h-10 rounded-full mr-2" alt={contact.name} />
        <span className="font-semibold">{contact.name}</span>
      </div>

      <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-4 flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`p-3 rounded-lg max-w-xs ${
                msg.from === 'me'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-blue-200 text-black'
              }`}
            >
              {msg.text}
              <div className="text-[10px] mt-1 text-right">{msg.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center p-4 border-t bg-white">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-full px-4 py-2 mr-2"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 py-2 rounded-full"
        >
          Send
        </button>
      </div>
    </div>
  );
}
