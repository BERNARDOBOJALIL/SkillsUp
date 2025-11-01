import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { 
  MapPin, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  DollarSign, 
  User, 
  MessageCircle, 
  Bell, 
  Menu,
  X,
  Plus,
  ChevronDown,
  Home,
  Briefcase,
  Calendar,
  Settings
} from 'lucide-react';
import NotificationDropdown from './components/NotificationDropdown';
import ChatWindow from './components/ChatWindow';
import UserMenu from './components/UserMenu';
import MyServicesView from './components/MyServicesView';
import AddServiceForm from './components/AddServiceForm';
import HireServiceModal from './components/HireServiceModal';

const SkillsUpApp = () => {
  const [activeTab, setActiveTab] = useState('buscar');
  const [selectedService, setSelectedService] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAddServiceForm, setShowAddServiceForm] = useState(false);
  const [showHireModal, setShowHireModal] = useState(false);
  const [serviceToHire, setServiceToHire] = useState(null);

  // Datos simulados
  const services = [
    {
      id: 1,
      title: "Manejo de Redes Sociales",
      category: "Tecnología",
  provider: "Miriam Pineda",
      rating: 4.9,
      reviews: 127,
      price: 1800,
      duration: "2-3 horas",
      distance: "1.2 km",
      avatar: "/m.png",
      description: "Comunicóloga experta",
      location: { lat: 19.0414, lng: -98.2063 }
    },
    {
      id: 2,
      title: "Reparación de Plomería",
      category: "Hogar",
      provider: "Carlos Méndez",
      rating: 4.8,
      reviews: 89,
      price: 300,
      duration: "1-2 horas",
      distance: "0.8 km",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      description: "Plomero profesional con herramientas propias",
      location: { lat: 19.0384, lng: -98.2034 }
    },
    
    {
      id: 4,
      title: "Clases de Guitarra",
      category: "Educación",
      provider: "Roberto Silva",
      rating: 4.7,
      reviews: 56,
      price: 200,
      duration: "1 hora",
      distance: "1.5 km",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      description: "Músico profesional con 10 años enseñando",
      location: { lat: 19.0424, lng: -98.2083 }
    },
    
  ];

  const categories = [
    { name: "Traducción", count: 45, color: "bg-blue-500" },
    { name: "Hogar", count: 123, color: "bg-green-500" },
    { name: "Diseño", count: 67, color: "bg-purple-500" },
    { name: "Educación", count: 89, color: "bg-orange-500" },
    { name: "Limpieza", count: 78, color: "bg-pink-500" },
    { name: "Tecnología", count: 92, color: "bg-indigo-500" }
  ];

  const recentJobs = [
    { id: 1, title: "Traducción de contrato", status: "Completado", date: "Hace 2 días", amount: 180 },
    { id: 2, title: "Reparación de grifo", status: "En progreso", date: "Hoy", amount: 300 },
    { id: 3, title: "Logo para startup", status: "Pendiente", date: "Mañana", amount: 500 }
  ];

  // Icono personalizado para los marcadores
  const customIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    shadowSize: [41, 41]
  });

  const MapComponent = () => (
    <div className="w-full h-96 rounded-xl overflow-hidden z-10 relative">
  <MapContainer center={[19.0414, -98.2063]} zoom={13} style={{ height: '100%', width: '100%', zIndex: 1 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {services.map((service) => (
          <Marker
            key={service.id}
            position={[service.location.lat, service.location.lng]}
            icon={customIcon}
            eventHandlers={{
              click: () => setSelectedService(service)
            }}
          >
            {selectedService && selectedService.id === service.id && (
              <Popup
                position={[service.location.lat, service.location.lng]}
                onClose={() => setSelectedService(null)}
              >
                <div>
                  <h3 className="font-semibold text-sm">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-2">{service.provider}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-green-600">${service.price}</span>
                    <span className="ml-2 flex items-center"><Star className="w-3 h-3 text-yellow-400 fill-current" /> {service.rating}</span>
                  </div>
                </div>
              </Popup>
            )}
          </Marker>
        ))}
      </MapContainer>
    </div>
  );

  const ServiceCard = ({ service }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 mb-4">
      <div className="flex items-start space-x-3">
        <img
          src={service.avatar}
          alt={service.provider}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-gray-900">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.provider}</p>
            </div>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              {service.category}
            </span>
          </div>
          
          <p className="text-sm text-gray-700 mb-3">{service.description}</p>
          
          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                <span>{service.rating} ({service.reviews})</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{service.distance}</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-green-600">${service.price}</span>
            <button 
              onClick={() => {
                setServiceToHire(service);
                setShowHireModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Contratar
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
  <header className="bg-white shadow-sm border-b sticky top-0 z-[1000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/WhatsApp%20Image%202025-09-16%20at%208.11.17%20AM.jpeg"
                alt="Logo SkillsUp"
                className="w-10 h-10 rounded-lg object-cover mr-3 border border-gray-200 shadow"
              />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SkillsUp
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setActiveTab('buscar')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'buscar' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Buscar Servicios
              </button>
              <button
                onClick={() => setActiveTab('ofrecer')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'ofrecer' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Ofrecer Servicios
              </button>
              <button
                onClick={() => setActiveTab('trabajos')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'trabajos' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Mis Trabajos
              </button>
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-gray-400 hover:text-gray-600 relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button 
                onClick={() => setShowChat(!showChat)}
                className="p-2 text-gray-400 hover:text-gray-600 relative"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
              </button>
              <div 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors"
              >
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=32&h=32&fit=crop&crop=face"
                  alt="Usuario"
                  className="w-8 h-8 rounded-full"
                />
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <button
                className="md:hidden p-2"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              <button
                onClick={() => { setActiveTab('buscar'); setShowMobileMenu(false); }}
                className="block w-full text-left px-3 py-2 rounded text-gray-700"
              >
                Buscar Servicios
              </button>
              <button
                onClick={() => { setActiveTab('ofrecer'); setShowMobileMenu(false); }}
                className="block w-full text-left px-3 py-2 rounded text-gray-700"
              >
                Ofrecer Servicios
              </button>
              <button
                onClick={() => { setActiveTab('trabajos'); setShowMobileMenu(false); }}
                className="block w-full text-left px-3 py-2 rounded text-gray-700"
              >
                Mis Trabajos
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'buscar' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Desktop fijo (sticky) */}
              <div className="hidden lg:block sticky top-24">
                {/* Search (mismo tamaño) */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <h2 className="text-xl font-semibold mb-4">Buscar Servicios</h2>
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="¿Qué necesitas?"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Ubicación"
                        value="Puebla, Puebla"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                      <Search className="w-5 h-5 mr-2" />
                      Buscar
                    </button>
                  </div>
                </div>
                {/* Categories (mismo tamaño) */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4">Categorías</h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full ${category.color} mr-3`}></div>
                          <span className="text-gray-700">{category.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">{category.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile/tablet normal */}
              <div className="block lg:hidden">
                {/* Search */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <h2 className="text-xl font-semibold mb-4">Buscar Servicios</h2>
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="¿Qué necesitas?"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Ubicación"
                        value="Puebla, Puebla"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                      <Search className="w-5 h-5 mr-2" />
                      Buscar
                    </button>
                  </div>
                </div>
                {/* Categories */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4">Categorías</h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full ${category.color} mr-3`}></div>
                          <span className="text-gray-700">{category.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">{category.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Map */}
              <div className="mb-6">
                <MapComponent />
              </div>

              {/* Services List */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Servicios Disponibles</h2>
                  <div className="flex items-center space-x-2">
                    <Filter className="w-5 h-5 text-gray-400" />
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                      <option>Más cercanos</option>
                      <option>Mejor calificados</option>
                      <option>Precio menor</option>
                      <option>Precio mayor</option>
                    </select>
                  </div>
                </div>
                
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ofrecer' && (
          <>
            {!showAddServiceForm ? (
              <MyServicesView onAddNew={() => setShowAddServiceForm(true)} />
            ) : (
              <AddServiceForm onBack={() => setShowAddServiceForm(false)} />
            )}
          </>
        )}

        {activeTab === 'trabajos' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="text-3xl font-bold text-green-600">12</div>
                <div className="text-sm text-gray-600">Trabajos Completados</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="text-3xl font-bold text-blue-600">3</div>
                <div className="text-sm text-gray-600">En Progreso</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="text-3xl font-bold text-purple-600">4.8</div>
                <div className="text-sm text-gray-600">Calificación</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="text-3xl font-bold text-orange-600">$2,340</div>
                <div className="text-sm text-gray-600">Ganado este mes</div>
              </div>
            </div>

            {/* Recent Jobs */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">Trabajos Recientes</h2>
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-gray-900">{job.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          job.status === 'Completado' 
                            ? 'bg-green-100 text-green-800'
                            : job.status === 'En progreso'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {job.status}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{job.date}</span>
                        <span className="font-semibold text-green-600">${job.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Próximos Trabajos</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="font-medium text-sm">Traducción contrato</div>
                    <div className="text-xs text-gray-600">Mañana 10:00 AM</div>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="font-medium text-sm">Clase de guitarra</div>
                    <div className="text-xs text-gray-600">Viernes 3:00 PM</div>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="font-medium text-sm">Diseño logo</div>
                    <div className="text-xs text-gray-600">Lunes 9:00 AM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-4 py-2">
          <button
            onClick={() => setActiveTab('buscar')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'buscar' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Search className="w-6 h-6" />
            <span className="text-xs mt-1">Buscar</span>
          </button>
          <button
            onClick={() => setActiveTab('ofrecer')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'ofrecer' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs mt-1">Ofrecer</span>
          </button>
          <button
            onClick={() => setActiveTab('trabajos')}
            className={`flex flex-col items-center py-2 ${
              activeTab === 'trabajos' ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            <Briefcase className="w-6 h-6" />
            <span className="text-xs mt-1">Trabajos</span>
          </button>
          <button className="flex flex-col items-center py-2 text-gray-400">
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </nav>

      {/* Dropdowns y Ventanas */}
      <NotificationDropdown 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)} 
      />
      <ChatWindow 
        isOpen={showChat} 
        onClose={() => setShowChat(false)} 
      />
      <UserMenu 
        isOpen={showUserMenu} 
        onClose={() => setShowUserMenu(false)} 
      />
      <HireServiceModal
        service={serviceToHire}
        onClose={() => {
          setShowHireModal(false);
          setServiceToHire(null);
        }}
      />
    </div>
  );
};

export default SkillsUpApp;