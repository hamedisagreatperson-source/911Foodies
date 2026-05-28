'use client';

import { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';

interface Message {
  id: string;
  from: string;
  role: 'driver' | 'admin';
  message: string;
  time: string;
  isMe?: boolean;
}

const sampleMessages: Message[] = [
  { id: '1', from: 'Admin 911', role: 'admin', message: 'New batch of orders coming in! Peak hour started. Stay alert.', time: '5 min ago' },
  { id: '2', from: 'Nassim R.', role: 'driver', message: 'Route de Constantine has heavy traffic right now. Avoid if possible.', time: '12 min ago' },
  { id: '3', from: 'Karim D.', role: 'driver', message: 'I just finished order 911-0039. Heading back to the restaurant now.', time: '15 min ago', isMe: true },
  { id: '4', from: 'Yacine H.', role: 'driver', message: 'Can someone cover Cité 500 area? I\'m stuck in traffic near centre-ville.', time: '20 min ago' },
  { id: '5', from: 'Admin 911', role: 'admin', message: 'Please prioritize order 911-0042, customer is waiting. Thanks!', time: '25 min ago' },
  { id: '6', from: 'Karim D.', role: 'driver', message: 'Heading to pick up 911-0042 now!', time: '23 min ago', isMe: true },
  { id: '7', from: 'Nassim R.', role: 'driver', message: 'I can cover Cité 500 after my current delivery, about 10 min.', time: '18 min ago' },
];

export default function MessagesPage() {
  const [messages, setMessages] = useState(sampleMessages);
  const [newMessage, setNewMessage] = useState('');

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages(ms => [{
      id: `msg-${Date.now()}`, from: 'You', role: 'driver' as const,
      message: newMessage, time: 'Just now', isMe: true,
    }, ...ms]);
    setNewMessage('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-brand-black tracking-wide flex items-center gap-2">
          <MessageSquare size={28} className="text-brand-orange" /> DRIVER CHAT
        </h1>
        <p className="font-body font-bold text-gray-500 mt-1">Share info with other drivers and admin</p>
      </div>

      {/* Online drivers */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="font-display text-sm text-gray-500">ONLINE:</span>
        {['Karim D. (You)', 'Nassim R.', 'Admin 911'].map((name, i) => (
          <span key={i} className="flex items-center gap-1.5 bg-brand-green/10 border border-brand-green/30 rounded-full px-3 py-1">
            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
            <span className="font-display text-xs">{name}</span>
          </span>
        ))}
        <span className="flex items-center gap-1.5 bg-gray-100 border border-gray-200 rounded-full px-3 py-1">
          <div className="w-2 h-2 bg-gray-300 rounded-full" />
          <span className="font-display text-xs text-gray-400">Yacine H.</span>
        </span>
      </div>

      {/* Message input */}
      <div className="comic-card p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message to all drivers..."
            className="flex-1 px-4 py-2.5 border-3 border-brand-black rounded font-body font-bold focus:outline-none focus:border-brand-orange transition-colors"
          />
          <button onClick={sendMessage} className="btn-comic btn-comic-red px-5 py-2.5">
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={`comic-card p-4 ${msg.isMe ? 'border-l-4 border-l-brand-green' : msg.role === 'admin' ? 'border-l-4 border-l-brand-red' : ''}`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-display text-xs border-2 border-brand-black ${
                msg.role === 'admin' ? 'bg-gradient-to-br from-brand-red to-brand-orange' : 'bg-gradient-to-br from-brand-blue-bright to-brand-cyan'
              }`}>
                {msg.from.charAt(0)}
              </div>
              <span className="font-display text-sm">{msg.from}</span>
              {msg.role === 'admin' && (
                <span className="font-display text-[10px] bg-brand-red/10 text-brand-red px-1.5 py-0.5 rounded">ADMIN</span>
              )}
              {msg.isMe && (
                <span className="font-display text-[10px] bg-brand-green/10 text-brand-green px-1.5 py-0.5 rounded">YOU</span>
              )}
              <span className="text-xs text-gray-400 ml-auto font-body">{msg.time}</span>
            </div>
            <p className="font-body font-bold text-gray-700 ml-10">{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
