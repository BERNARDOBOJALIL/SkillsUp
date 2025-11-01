import React from 'react';
import { User, Settings, CreditCard, Bell, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

const UserMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const currentUser = {
    name: 'Juan Pérez',
    email: 'juan.perez@email.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    rating: 4.8,
    completedJobs: 47,
    verified: true
  };

  const menuItems = [
    {
      id: 'profile',
      label: 'Mi Perfil',
      description: 'Ver y editar información personal',
      icon: User,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      id: 'settings',
      label: 'Configuración',
      description: 'Preferencias de la aplicación',
      icon: Settings,
      color: 'text-gray-600 bg-gray-50'
    },
    {
      id: 'payments',
      label: 'Pagos y Facturación',
      description: 'Métodos de pago y historial',
      icon: CreditCard,
      color: 'text-green-600 bg-green-50'
    },
    {
      id: 'notifications',
      label: 'Notificaciones',
      description: 'Configurar alertas y avisos',
      icon: Bell,
      color: 'text-purple-600 bg-purple-50'
    },
    {
      id: 'privacy',
      label: 'Privacidad y Seguridad',
      description: 'Contraseña y datos personales',
      icon: Shield,
      color: 'text-orange-600 bg-orange-50'
    },
    {
      id: 'help',
      label: 'Ayuda y Soporte',
      description: 'Centro de ayuda y contacto',
      icon: HelpCircle,
      color: 'text-indigo-600 bg-indigo-50'
    }
  ];

  return (
    <div className="absolute top-16 right-4 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
      {/* User Info */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-white"
            />
            {currentUser.verified && (
              <div className="absolute bottom-0 right-0 bg-green-500 border-2 border-white rounded-full p-0.5">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold">{currentUser.name}</h3>
            <p className="text-white/80 text-sm">{currentUser.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-white text-xs font-medium">{currentUser.rating}</span>
              </div>
              <span className="text-white/60 text-xs">•</span>
              <span className="text-white/80 text-xs">{currentUser.completedJobs} trabajos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-2">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              className="w-full px-4 py-3 flex items-center space-x-3 hover:bg-gray-50 transition-colors"
            >
              <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center flex-shrink-0`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-sm font-medium text-gray-900">{item.label}</h4>
                <p className="text-xs text-gray-500">{item.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="border-t border-gray-200 p-2">
        <button className="w-full px-4 py-3 flex items-center space-x-3 hover:bg-red-50 transition-colors rounded-lg">
          <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="flex-1 text-left text-sm font-medium text-red-600">Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
