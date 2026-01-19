
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, MessageRole } from './types';
import { getMentorResponse } from './services/geminiService';
import ChatBubble from './components/ChatBubble';
import CodeArea from './components/CodeArea';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [studentInput, setStudentInput] = useState('');
  const [isMentorThinking, setIsMentorThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initial prompt
  useEffect(() => {
    const startLearning = async () => {
      setIsMentorThinking(true);
      const initialMessage: ChatMessage = {
        id: 'start',
        role: MessageRole.STUDENT,
        content: "Inizia con: 'Cos’è Swift e come funziona davvero un’app SwiftUI sotto il cofano'",
        timestamp: new Date()
      };
      
      const firstResponseText = await getMentorResponse([initialMessage]);
      
      const mentorMsg: ChatMessage = {
        id: Date.now().toString(),
        role: MessageRole.MENTOR,
        content: firstResponseText,
        timestamp: new Date()
      };
      
      setMessages([mentorMsg]);
      setIsMentorThinking(false);
    };

    startLearning();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isMentorThinking]);

  const handleSubmitAnswer = async () => {
    if (!studentInput.trim() || isMentorThinking) return;

    const studentMsg: ChatMessage = {
      id: Date.now().toString(),
      role: MessageRole.STUDENT,
      content: studentInput,
      timestamp: new Date()
    };

    const newMessages = [...messages, studentMsg];
    setMessages(newMessages);
    setStudentInput('');
    setIsMentorThinking(true);

    const mentorText = await getMentorResponse(newMessages);
    
    const mentorMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: MessageRole.MENTOR,
      content: mentorText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, mentorMsg]);
    setIsMentorThinking(false);
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-gray-50 overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-6 flex items-center justify-between z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">SwiftUI Mentor</h1>
            <p className="text-xs text-green-500 font-medium flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></span>
              Live Session
            </p>
          </div>
        </div>
        <div className="hidden md:flex space-x-4">
          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase font-bold">Progress</p>
            <div className="w-32 h-2 bg-gray-100 rounded-full mt-1 overflow-hidden">
              <div className="w-1/12 h-full bg-blue-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col md:flex-row overflow-hidden">
        {/* Chat Section */}
        <section className="flex-grow md:w-1/2 flex flex-col h-full border-r border-gray-200">
          <div 
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-6 scroll-smooth"
          >
            {messages.length === 0 && !isMentorThinking && (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                <p className="text-sm font-medium">Inizializzazione Mentore...</p>
              </div>
            )}
            
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}

            {isMentorThinking && (
              <div className="flex justify-start mb-6 animate-pulse">
                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Interaction Section */}
        <section className="flex-grow md:w-1/2 flex flex-col bg-gray-100/50 p-6 md:p-8">
          <div className="flex-grow flex flex-col space-y-4 h-full">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Swift Playground</h2>
              <span className="text-[10px] text-gray-400">Powered by Gemini 3 Pro</span>
            </div>
            
            <div className="flex-grow">
              <CodeArea 
                value={studentInput}
                onChange={setStudentInput}
                onSubmit={handleSubmitAnswer}
                isLoading={isMentorThinking}
              />
            </div>

            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <div className="flex items-start space-x-3">
                <div className="text-blue-500 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-blue-800">Suggerimento del Mentore</h4>
                  <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                    Ricorda: Swift è il linguaggio, SwiftUI è il framework. 
                    Usa il box sopra per scrivere il tuo codice o rispondere alle domande.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
