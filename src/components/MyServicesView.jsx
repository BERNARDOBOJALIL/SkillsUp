import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Eye, MoreVertical, Star, MapPin, Clock, DollarSign, TrendingUp, Users } from 'lucide-react';
import ServiceDetailModal from './ServiceDetailModal';
import EditServiceModal from './EditServiceModal';

const MyServicesView = ({ onAddNew }) => {
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const myServices = [
    {
      id: 1,
      title: 'Manejo de Redes Sociales',
      category: 'Tecnología',
      description: 'Servicio profesional de gestión de redes sociales. Incluye creación de contenido, programación de publicaciones, análisis de métricas y estrategia de crecimiento.',
      price: 1800,
      duration: '2-3 horas',
      rating: 4.9,
      reviews: 127,
      views: 342,
      activeRequests: 5,
      status: 'active',
      earnings: 18750,
      avatar: '/m.png',
      distance: '2.5 km',
      provider: 'Miriam Pineda'
    },
    {
      id: 2,
      title: 'Traducción Inglés-Español',
      category: 'Traducción',
      description: 'Traducciones profesionales certificadas para documentos oficiales, académicos y comerciales. Entrega rápida y revisión incluida.',
      price: 200,
      duration: '1-2 días',
      rating: 5.0,
      reviews: 89,
      views: 256,
      activeRequests: 3,
      status: 'active',
      earnings: 15600,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      distance: '3.1 km',
      provider: 'Miriam Pineda'
    },
    {
      id: 3,
      title: 'Diseño de Presentaciones',
      category: 'Diseño',
      description: 'Presentaciones corporativas y académicas con diseño profesional. Incluye plantillas personalizadas, gráficos y animaciones.',
      price: 180,
      duration: '3-4 horas',
      rating: 4.8,
      reviews: 65,
      views: 189,
      activeRequests: 2,
      status: 'paused',
      earnings: 11700,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      distance: '1.8 km',
      provider: 'Miriam Pineda'
    }
  ];

  const stats = [
    {
      label: 'Servicios Activos',
      value: myServices.filter(s => s.status === 'active').length,
      icon: TrendingUp,
      color: 'text-green-600 bg-green-50'
    },
    {
      label: 'Total Ganancias',
      value: `$${myServices.reduce((acc, s) => acc + s.earnings, 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      label: 'Solicitudes Activas',
      value: myServices.reduce((acc, s) => acc + s.activeRequests, 0),
      icon: Users,
      color: 'text-purple-600 bg-purple-50'
    },
    {
      label: 'Promedio Rating',
      value: (myServices.reduce((acc, s) => acc + s.rating, 0) / myServices.length).toFixed(1),
      icon: Star,
      color: 'text-yellow-600 bg-yellow-50'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Mis Servicios</h2>
          <p className="text-gray-600 mt-1">Gestiona tus servicios activos y crea nuevos</p>
        </div>
        <button
          onClick={onAddNew}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">Nuevo Servicio</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full ${stat.color} flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Services List */}
      <div className="space-y-4">
        {myServices.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              {/* Service Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      service.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {service.status === 'active' ? 'Activo' : 'Pausado'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {service.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">{service.description}</p>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <div>
                      <p className="text-xs text-gray-500">Precio</p>
                      <p className="text-sm font-semibold text-gray-900">${service.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-500">Duración</p>
                      <p className="text-sm font-semibold text-gray-900">{service.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <div>
                      <p className="text-xs text-gray-500">Rating</p>
                      <p className="text-sm font-semibold text-gray-900">{service.rating} ({service.reviews})</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-500">Vistas</p>
                      <p className="text-sm font-semibold text-gray-900">{service.views}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-indigo-600" />
                    <div>
                      <p className="text-xs text-gray-500">Solicitudes</p>
                      <p className="text-sm font-semibold text-gray-900">{service.activeRequests}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 ml-4">
                <button 
                  onClick={() => {
                    setSelectedService(service);
                    setShowEditModal(true);
                  }}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit3 className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Earnings */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Ganancias totales</p>
                  <p className="text-lg font-bold text-green-600">${service.earnings.toLocaleString()}</p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedService(service);
                    setShowDetailModal(true);
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Ver detalles →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (si no hay servicios) */}
      {myServices.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No tienes servicios activos</h3>
          <p className="text-gray-600 mb-4">Comienza a ofrecer tus habilidades y conocimientos</p>
          <button
            onClick={onAddNew}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 inline-flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Crear mi primer servicio</span>
          </button>
        </div>
      )}

      {/* Modals */}
      {showDetailModal && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedService(null);
          }}
          onEdit={(service) => {
            setShowDetailModal(false);
            setSelectedService(service);
            setShowEditModal(true);
          }}
        />
      )}

      {showEditModal && (
        <EditServiceModal
          service={selectedService}
          onClose={() => {
            setShowEditModal(false);
            setSelectedService(null);
          }}
          onSave={(updatedService) => {
            console.log('Service updated:', updatedService);
            // Aquí iría la lógica para actualizar el servicio
          }}
        />
      )}
    </div>
  );
};

export default MyServicesView;
