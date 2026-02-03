import React, { useState } from 'react';

interface ChatWindowProps {
  onStartVideoCall: () => void;
}

export default function ChatWindow({ onStartVideoCall }: ChatWindowProps) {
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    // Logic for sending a message
    console.log('Message sent:', message);
    setMessage('');
  };

  return (
    <div className="space-y-6">
      {/* Chat messages */}
      <div className="h-56 overflow-y-auto p-4 bg-white bg-opacity-30 rounded-lg shadow-lg">
        <div className="space-y-2">
          <div className="bg-gray-300 text-black p-2 rounded-lg max-w-[70%]">Hi, How can I help you today?</div>
          <div className="bg-blue-400 text-white p-2 rounded-lg max-w-[70%] ml-auto">I have a headache.</div>
        </div>
      </div>

      {/* Input field for new messages */}
      <div className="flex items-center space-x-4 mt-4">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-grow p-3 rounded-lg bg-white text-gray-700 border border-gray-300 focus:outline-none"
        />
        <button
          onClick={handleSendMessage}
          className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300"
        >
          Send
        </button>
      </div>

      {/* Video Call Button */}
      <div className="mt-4">
        <button
          onClick={onStartVideoCall}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-all duration-300"
        >
          Start Video Call
        </button>
      </div>
    </div>
  );
}
