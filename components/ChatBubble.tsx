
import React from 'react';
import { ChatMessage, MessageRole } from '../types';

interface ChatBubbleProps {
  message: ChatMessage;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isMentor = message.role === MessageRole.MENTOR;

  return (
    <div className={`flex w-full mb-6 ${isMentor ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] lg:max-w-[70%] rounded-2xl p-4 shadow-sm transition-all duration-300 ${
        isMentor 
          ? 'bg-white border border-gray-100 text-gray-800' 
          : 'bg-blue-600 text-white'
      }`}>
        <div className="flex items-center mb-2">
          <span className={`text-[10px] font-bold uppercase tracking-wider ${isMentor ? 'text-blue-600' : 'text-blue-100'}`}>
            {isMentor ? 'Mentore SwiftUI' : 'Studente'}
          </span>
          <span className="ml-2 text-[10px] opacity-40">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div className="prose prose-sm max-w-none break-words">
          {message.content.split('\n').map((line, i) => (
            <p key={i} className={line.trim() === '' ? 'h-2' : 'mb-1 leading-relaxed'}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
