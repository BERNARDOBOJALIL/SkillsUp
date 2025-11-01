import React from 'react';
import { Bell, X, Check, AlertCircle, MessageCircle, Star, Calendar } from 'lucide-react';

const NotificationDropdown = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      type: 'message',
      title: 'Nuevo mensaje de Carlos Méndez',
      description: 'Te envió un mensaje sobre el servicio de plomería',
      time: 'Hace 5 min',
      read: false,
      icon: MessageCircle,
      color: 'text-blue-500 bg-blue-50'
    },
    {
      id: 2,
      type: 'booking',
      title: 'Nueva solicitud de servicio',
      description: 'Ana Rodríguez quiere contratar tu servicio de traducción',
      time: 'Hace 1 hora',
      read: false,
      icon: Calendar,
      color: 'text-green-500 bg-green-50'
    },
    {
      id: 3,
      type: 'review',
      title: 'Nueva calificación recibida',
      description: 'Roberto Silva te dio 5 estrellas por tu trabajo',
      time: 'Hace 3 horas',
      read: false,
      icon: Star,
      color: 'text-yellow-500 bg-yellow-50'
    },
    {
      id: 4,
      type: 'alert',
      title: 'Recordatorio de pago',
      description: 'Tienes un pago pendiente de $300 por confirmar',
      time: 'Hace 1 día',
      read: true,
      icon: AlertCircle,
      color: 'text-orange-500 bg-orange-50'
    },
    {
      id: 5,
      type: 'message',
      title: 'Mensaje de Lucía Morales',
      description: 'Pregunta sobre disponibilidad para el viernes',
      time: 'Hace 2 días',
      read: true,
      icon: MessageCircle,
      color: 'text-blue-500 bg-blue-50'
    }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="absolute top-16 right-4 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bell className="w-5 h-5 text-white" />
          <h3 className="text-white font-semibold">Notificaciones</h3>
          {unreadCount > 0 && (
            <span className="bg-white text-blue-600 text-xs font-bold px-2 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Actions */}
      <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          Marcar todas como leídas
        </button>
        <button className="text-sm text-gray-600 hover:text-gray-700">
          Ver todas
        </button>
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {notifications.map((notification) => {
          const IconComponent = notification.icon;
          return (
            <div
              key={notification.id}
              className={`px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${
                !notification.read ? 'bg-blue-50/30' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-full ${notification.color} flex items-center justify-center flex-shrink-0`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <h4 className={`text-sm font-medium text-gray-900 ${!notification.read ? 'font-semibold' : ''}`}>
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full ml-2 flex-shrink-0"></div>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">
                    {notification.description}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-center">
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          Configuración de notificaciones
        </button>
      </div>
    </div>
  );
};

export default NotificationDropdown;
