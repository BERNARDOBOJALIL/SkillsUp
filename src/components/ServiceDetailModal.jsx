import React, { useState } from 'react';
import { X, Star, MapPin, Clock, DollarSign, Eye, MessageCircle, Calendar, TrendingUp, Users, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';

const ServiceDetailModal = ({ service, onClose, onEdit }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!service) return null;

  // Datos simulados de estadísticas
  const stats = {
    totalViews: 1247,
    profileViews: 423,
    contactRequests: 89,
    bookings: 34,
    revenue: service.price * 34,
    avgRating: 4.8,
    responseTime: '2 horas'
  };

  // Solicitudes simuladas
  const requests = [
    {
      id: 1,
      clientName: 'Ana García',
      clientAvatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
      date: '2025-11-05',
      time: '10:00',
      status: 'pending',
      message: 'Necesito ayuda con la estrategia de contenido para Instagram',
      budget: service.price
    },
    {
      id: 2,
      clientName: 'Carlos Ruiz',
      clientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      date: '2025-11-06',
      time: '14:00',
      status: 'pending',
      message: 'Quiero mejorar el engagement en mis redes',
      budget: service.price
    },
    {
      id: 3,
      clientName: 'Laura Mendez',
      clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      date: '2025-11-03',
      time: '09:00',
      status: 'accepted',
      message: 'Necesito un calendario editorial para mis redes sociales',
      budget: service.price
    }
  ];

  // Reseñas simuladas
  const reviews = [
    {
      id: 1,
      clientName: 'María Torres',
      clientAvatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      date: '2025-10-28',
      comment: 'Excelente servicio! Muy profesional y los resultados superaron mis expectativas. Totalmente recomendado.',
      helpful: 12
    },
    {
      id: 2,
      clientName: 'Pedro Sánchez',
      clientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      rating: 5,
      date: '2025-10-25',
      comment: 'Gran experiencia. Muy atento a los detalles y entrega a tiempo.',
      helpful: 8
    },
    {
      id: 3,
      clientName: 'Sofia López',
      clientAvatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&h=150&fit=crop&crop=face',
      rating: 4,
      date: '2025-10-20',
      comment: 'Buen servicio, aunque tardó un poco más de lo esperado. Pero el resultado final fue muy bueno.',
      helpful: 5
    }
  ];

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: TrendingUp },
    { id: 'requests', name: 'Solicitudes', icon: MessageCircle, badge: requests.filter(r => r.status === 'pending').length },
    { id: 'reviews', name: 'Reseñas', icon: Star, badge: reviews.length }
  ];

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    accepted: 'bg-green-100 text-green-800 border-green-300',
    rejected: 'bg-red-100 text-red-800 border-red-300',
    completed: 'bg-blue-100 text-blue-800 border-blue-300'
  };

  const statusLabels = {
    pending: 'Pendiente',
    accepted: 'Aceptada',
    rejected: 'Rechazada',
    completed: 'Completada'
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[1001] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">{service.title}</h2>
            <p className="text-white/80 text-sm mt-1">{service.category}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onEdit(service)}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors font-medium"
            >
              Editar
            </button>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Service Status Banner */}
        <div className="px-6 py-3 bg-green-50 border-b border-green-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-green-800 font-medium">Servicio activo y visible</span>
          </div>
          <button className="text-sm text-green-700 hover:text-green-900 font-medium">
            Pausar servicio
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex px-6">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-4 border-b-2 transition-colors relative ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="font-medium">{tab.name}</span>
                  {tab.badge > 0 && (
                    <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[calc(100vh-400px)] overflow-y-auto">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <Eye className="w-5 h-5 text-blue-600" />
                    <TrendingUp className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-blue-900">{stats.totalViews}</div>
                  <div className="text-sm text-blue-700">Vistas totales</div>
                </div>

                <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold text-purple-900">{stats.profileViews}</div>
                  <div className="text-sm text-purple-700">Visitas al perfil</div>
                </div>

                <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-green-900">{stats.contactRequests}</div>
                  <div className="text-sm text-green-700">Solicitudes</div>
                </div>

                <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
                  <div className="flex items-center justify-between mb-2">
                    <DollarSign className="w-5 h-5 text-yellow-600" />
                    <TrendingUp className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div className="text-2xl font-bold text-yellow-900">${stats.revenue}</div>
                  <div className="text-sm text-yellow-700">Ingresos totales</div>
                </div>
              </div>

              {/* Service Details */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">Información del servicio</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Precio</div>
                        <div className="font-semibold text-gray-900">${service.price}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Clock className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Duración</div>
                        <div className="font-semibold text-gray-900">{service.duration}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Ubicación</div>
                        <div className="font-semibold text-gray-900">{service.distance}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Star className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Calificación</div>
                        <div className="font-semibold text-gray-900">{service.rating} ⭐ ({service.reviews} reseñas)</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">Descripción</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Rendimiento</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Tiempo de respuesta:</span>
                        <span className="font-medium text-blue-900">{stats.responseTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Trabajos completados:</span>
                        <span className="font-medium text-blue-900">{stats.bookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Tasa de aceptación:</span>
                        <span className="font-medium text-blue-900">87%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-4">Actividad reciente</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">Nueva solicitud de <strong>Ana García</strong></p>
                      <p className="text-xs text-gray-500 mt-1">Hace 2 horas</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <Star className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">Nueva reseña de 5 estrellas de <strong>María Torres</strong></p>
                      <p className="text-xs text-gray-500 mt-1">Hace 3 días</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <Eye className="w-5 h-5 text-purple-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">Tu servicio ha recibido <strong>47 vistas</strong> esta semana</p>
                      <p className="text-xs text-gray-500 mt-1">Actualizado hoy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Requests Tab */}
          {activeTab === 'requests' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 text-lg">
                  Solicitudes ({requests.length})
                </h3>
                <div className="flex space-x-2">
                  <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                    Todas
                  </button>
                  <button className="px-3 py-1.5 text-sm border border-yellow-300 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100">
                    Pendientes
                  </button>
                </div>
              </div>

              {requests.map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <img
                        src={request.clientAvatar}
                        alt={request.clientName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{request.clientName}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                          <Calendar className="w-4 h-4" />
                          <span>{request.date} a las {request.time}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[request.status]}`}>
                      {statusLabels[request.status]}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-3 pl-15">
                    {request.message}
                  </p>

                  <div className="flex items-center justify-between pl-15">
                    <div className="flex items-center space-x-1 text-green-600 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span>${request.budget}</span>
                    </div>

                    {request.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium">
                          Rechazar
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                          Aceptar
                        </button>
                      </div>
                    )}

                    {request.status === 'accepted' && (
                      <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
                        <span>Ver detalles</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Rating Summary */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-yellow-600">{service.rating}</div>
                    <div className="flex items-center justify-center mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{service.reviews} reseñas</div>
                  </div>

                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const percentage = rating === 5 ? 85 : rating === 4 ? 10 : rating === 3 ? 5 : 0;
                      return (
                        <div key={rating} className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600 w-8">{rating} ⭐</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-yellow-400 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 w-12">{percentage}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-4">Todas las reseñas</h3>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start space-x-3">
                          <img
                            src={review.clientAvatar}
                            alt={review.clientName}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-900">{review.clientName}</h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`w-4 h-4 ${
                                      star <= review.rating
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-3">
                        {review.comment}
                      </p>

                      <div className="flex items-center space-x-4 text-sm">
                        <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-1">
                          <span>👍</span>
                          <span>Útil ({review.helpful})</span>
                        </button>
                        <button className="text-gray-500 hover:text-blue-600">
                          Responder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 rounded-b-2xl border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
          >
            Cerrar
          </button>
          <button
            onClick={() => onEdit(service)}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
          >
            Editar Servicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailModal;
