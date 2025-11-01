import React, { useState } from 'react';
import { MessageCircle, X, Send, Paperclip, Smile, MoreVertical, Search, Phone, Video } from 'lucide-react';

const ChatWindow = ({ isOpen, onClose }) => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const chats = [
    {
      id: 1,
      name: 'Carlos Méndez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      lastMessage: '¿A qué hora puedes venir?',
      time: '10:30 AM',
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'Ana Rodríguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'Perfecto, nos vemos mañana',
      time: 'Ayer',
      unread: 0,
      online: false
    },
    {
      id: 3,
      name: 'Roberto Silva',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      lastMessage: 'Gracias por tu trabajo!',
      time: '2 días',
      unread: 0,
      online: true
    },
    {
      id: 4,
      name: 'Lucía Morales',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      lastMessage: '¿Tienes disponibilidad?',
      time: '3 días',
      unread: 1,
      online: false
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'Carlos Méndez',
      text: 'Hola, necesito el servicio de plomería urgente',
      time: '10:15 AM',
      isOwn: false
    },
    {
      id: 2,
      sender: 'Tú',
      text: 'Claro, ¿cuál es la emergencia?',
      time: '10:18 AM',
      isOwn: true
    },
    {
      id: 3,
      sender: 'Carlos Méndez',
      text: 'Tengo una fuga en la cocina',
      time: '10:20 AM',
      isOwn: false
    },
    {
      id: 4,
      sender: 'Tú',
      text: 'Puedo estar ahí en 30 minutos',
      time: '10:22 AM',
      isOwn: true
    },
    {
      id: 5,
      sender: 'Carlos Méndez',
      text: '¿A qué hora puedes venir?',
      time: '10:30 AM',
      isOwn: false
    }
  ];

  const selectedChatData = chats.find(c => c.id === selectedChat);

  return (
    <div className="fixed bottom-4 right-4 w-[800px] h-[600px] bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden flex">
      {/* Chat List Sidebar */}
      <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
        {/* Sidebar Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-white" />
              <h3 className="text-white font-semibold">Mensajes</h3>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar conversaciones..."
              className="w-full pl-9 pr-3 py-2 bg-white/20 text-white placeholder-white/70 rounded-lg text-sm focus:outline-none focus:bg-white/30"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`px-4 py-3 border-b border-gray-200 hover:bg-white transition-colors cursor-pointer ${
                selectedChat === chat.id ? 'bg-white' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="relative flex-shrink-0">
                  <img
                    src={chat.avatar}
                    alt={chat.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-900 truncate">{chat.name}</h4>
                    <span className="text-xs text-gray-500 ml-2 flex-shrink-0">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="ml-2 bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Content */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="px-4 py-3 bg-white border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={selectedChatData.avatar}
                alt={selectedChatData.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              {selectedChatData.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{selectedChatData.name}</h3>
              <p className="text-xs text-gray-500">{selectedChatData.online ? 'En línea' : 'Desconectado'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md ${msg.isOwn ? 'order-2' : 'order-1'}`}>
                  <div
                    className={`px-4 py-2 rounded-2xl ${
                      msg.isOwn
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                  <p className={`text-xs text-gray-500 mt-1 ${msg.isOwn ? 'text-right' : 'text-left'}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="px-4 py-3 bg-white border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
              <Paperclip className="w-5 h-5" />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe un mensaje..."
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600">
                <Smile className="w-5 h-5" />
              </button>
            </div>
            <button className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded-full">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
