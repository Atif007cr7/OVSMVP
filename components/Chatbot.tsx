import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage } from '../types';

const ChatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
    </svg>
);

const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
     <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" >
        <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.949a.75.75 0 00.95.539h2.322a.75.75 0 00.539-.95L5.89 3.105a.75.75 0 00-.95-.816H3.105zM4.904 8.252a.75.75 0 00-.539.95l.53 1.853a.75.75 0 00.95.539h2.642a.75.75 0 00.539-.95l-.53-1.853a.75.75 0 00-.95-.539H4.904zM12.95 2.289a.75.75 0 00-.95.816l1.414 4.949a.75.75 0 00.95.539h2.322a.75.75 0 00.826-.95l-1.414-4.949a.75.75 0 00-.95-.539h-2.322zM11.096 8.252a.75.75 0 00-.539.95l.53 1.853a.75.75 0 00.95.539h2.642a.75.75 0 00.539-.95l-.53-1.853a.75.75 0 00-.95-.539h-2.642z" />
        <path fillRule="evenodd" d="M2.5 12.25a.75.75 0 00.75.75h13.5a.75.75 0 000-1.5H3.25a.75.75 0 00-.75.75z" clipRule="evenodd" />
    </svg>
);


const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const chat = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        chat.current = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "You are a friendly and helpful customer support agent for OVS - Online Visa Services. Your goal is to answer user questions about visa applications, destinations, processing times, and required documents. Be concise and clear in your answers. The company's name is OVS.",
            },
        });

        setMessages([{ sender: 'ai', text: 'Hello! How can I help you with your visa application today?' }]);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isLoading || !chat.current) return;

        const userMessage: ChatMessage = { sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await chat.current.sendMessage({ message: inputValue });
            const aiMessage: ChatMessage = { sender: 'ai', text: response.text };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage: ChatMessage = { sender: 'ai', text: "Sorry, I'm having trouble connecting right now. Please try again later." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Chat Window */}
            <div className={`
                fixed bottom-24 right-5 z-[1000]
                ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
                transition-all duration-300 ease-in-out
                w-[calc(100vw-40px)] max-w-sm h-[60vh] bg-brand-gray rounded-2xl shadow-2xl flex flex-col
            `}>
                <header className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
                    <h3 className="text-lg font-bold text-white">OVS AI Assistant</h3>
                    <button onClick={() => setIsOpen(false)} className="text-brand-light-gray hover:text-white">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="flex-grow p-4 overflow-y-auto">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`
                                    max-w-[80%] p-3 rounded-lg 
                                    ${msg.sender === 'user' ? 'bg-brand-accent text-white' : 'bg-brand-dark text-brand-light-gray'}
                                    ${index === 0 && msg.sender === 'ai' ? 'animate-chat-bubble-in' : ''}
                                `}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="max-w-[80%] p-3 rounded-lg bg-brand-dark text-brand-light-gray">
                                    <span className="animate-pulse">...</span>
                                </div>
                            </div>
                        )}
                         <div ref={messagesEndRef} />
                    </div>
                </div>
                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700 flex-shrink-0">
                    <div className="relative">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask anything..."
                            className="w-full bg-brand-dark rounded-full py-2 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                            disabled={isLoading}
                        />
                        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-accent rounded-full disabled:bg-gray-500" disabled={isLoading || !inputValue.trim()}>
                            <SendIcon className="w-4 h-4 text-white" />
                        </button>
                    </div>
                </form>
            </div>

            {/* Floating Button */}
            <button onClick={() => setIsOpen(!isOpen)} className={`
                fixed bottom-5 right-5 z-[1001]
                ${isOpen ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}
                transition-all duration-300 ease-in-out
                bg-brand-accent text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center
            `}>
                <ChatIcon className="w-8 h-8" />
            </button>
        </>
    );
};

export default Chatbot;