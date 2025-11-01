import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, DollarSign, MessageCircle, Shield, Star, CheckCircle, AlertCircle, CreditCard, Wallet, Building } from 'lucide-react';

const HireServiceModal = ({ service, onClose }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [currentStep, setCurrentStep] = useState(1);

  if (!service) return null;

  const steps = [
    { id: 1, name: 'Detalles', icon: Calendar },
    { id: 2, name: 'Pago', icon: CreditCard },
    { id: 3, name: 'Confirmación', icon: CheckCircle }
  ];

  const availableDates = [
    { date: '2025-11-02', label: 'Mañana', available: true },
    { date: '2025-11-03', label: 'Lun 3 Nov', available: true },
    { date: '2025-11-04', label: 'Mar 4 Nov', available: true },
    { date: '2025-11-05', label: 'Mié 5 Nov', available: false },
    { date: '2025-11-06', label: 'Jue 6 Nov', available: true },
    { date: '2025-11-07', label: 'Vie 7 Nov', available: true }
  ];

  const availableTimes = [
    { time: '09:00', available: true },
    { time: '10:00', available: true },
    { time: '11:00', available: false },
    { time: '12:00', available: true },
    { time: '14:00', available: true },
    { time: '15:00', available: true },
    { time: '16:00', available: true },
    { time: '17:00', available: false }
  ];

  const paymentMethods = [
    { id: 'card', name: 'Tarjeta de Crédito/Débito', icon: CreditCard },
    { id: 'paypal', name: 'PayPal', icon: Wallet },
    { id: 'transfer', name: 'Transferencia Bancaria', icon: Building }
  ];

  // Cálculos
  const serviceFee = service.price * 0.1; // 10% comisión
  const total = service.price + serviceFee;

  return (
    <div className="fixed inset-0 bg-black/50 z-[1001] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Contratar Servicio</h2>
            <p className="text-white/80 text-sm mt-1">{service.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Steps */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <React.Fragment key={step.id}>
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <IconComponent className="w-5 h-5" />
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        isActive || isCompleted ? 'text-gray-900' : 'text-gray-400'
                      }`}
                    >
                      {step.name}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-4 rounded ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="p-6 max-h-[calc(100vh-300px)] overflow-y-auto">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              {/* Service Info Card */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-start space-x-4">
                  <img
                    src={service.avatar}
                    alt={service.provider}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{service.provider}</h3>
                    <p className="text-sm text-gray-600">{service.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{service.rating}</span>
                        <span className="text-sm text-gray-500">({service.reviews})</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{service.distance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Selecciona una fecha
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {availableDates.map((date) => (
                    <button
                      key={date.date}
                      disabled={!date.available}
                      onClick={() => setSelectedDate(date.date)}
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        selectedDate === date.date
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : date.available
                          ? 'border-gray-200 hover:border-blue-300 text-gray-700'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="text-sm font-medium">{date.label}</div>
                      {!date.available && (
                        <div className="text-xs text-red-500 mt-1">No disponible</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Selecciona un horario
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {availableTimes.map((time) => (
                    <button
                      key={time.time}
                      disabled={!time.available}
                      onClick={() => setSelectedTime(time.time)}
                      className={`p-2 rounded-lg border-2 text-sm font-medium transition-all ${
                        selectedTime === time.time
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : time.available
                          ? 'border-gray-200 hover:border-blue-300 text-gray-700'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed line-through'
                      }`}
                    >
                      {time.time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MessageCircle className="w-4 h-4 inline mr-2" />
                  Información adicional (opcional)
                </label>
                <textarea
                  placeholder="Describe detalles específicos sobre lo que necesitas..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                ></textarea>
              </div>

              {/* Price Summary */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">Precio del servicio</span>
                  <span className="font-medium text-gray-900">${service.price}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Duración estimada</span>
                  <span className="text-gray-700">{service.duration}</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Payment */}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Payment Method Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Método de pago
                </label>
                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const IconComponent = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                          paymentMethod === method.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            paymentMethod === method.id
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-medium text-gray-900">{method.name}</div>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            paymentMethod === method.id
                              ? 'border-blue-600 bg-blue-600'
                              : 'border-gray-300'
                          }`}
                        >
                          {paymentMethod === method.id && (
                            <CheckCircle className="w-4 h-4 text-white" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Form (Card) */}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número de tarjeta
                    </label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fecha de vencimiento
                      </label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre del titular
                    </label>
                    <input
                      type="text"
                      placeholder="Como aparece en la tarjeta"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Cost Breakdown */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Resumen de pago</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Servicio: {service.title}</span>
                    <span className="text-gray-900">${service.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Comisión de plataforma (10%)</span>
                    <span className="text-gray-900">${serviceFee}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-blue-600">${total}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="flex items-start space-x-2 bg-green-50 rounded-lg p-3 border border-green-200">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-green-800">
                  <p className="font-medium">Pago seguro</p>
                  <p className="text-green-700">Tus datos están protegidos con encriptación de nivel bancario</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {currentStep === 3 && (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  ¡Solicitud enviada!
                </h3>
                <p className="text-gray-600">
                  Tu solicitud ha sido enviada a {service.provider}
                </p>
              </div>

              {/* Booking Details */}
              <div className="bg-gray-50 rounded-xl p-6 text-left">
                <h4 className="font-semibold text-gray-900 mb-4">Detalles de la reserva</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Fecha</div>
                      <div className="font-medium text-gray-900">{selectedDate || 'No seleccionada'}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Horario</div>
                      <div className="font-medium text-gray-900">{selectedTime || 'No seleccionado'}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Total pagado</div>
                      <div className="font-medium text-gray-900">${total}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-left">
                <h4 className="font-semibold text-blue-900 mb-2">Próximos pasos</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>✓ Recibirás una confirmación por correo electrónico</li>
                  <li>✓ El proveedor confirmará tu solicitud en 24 horas</li>
                  <li>✓ Podrás chatear con {service.provider} en la sección de mensajes</li>
                  <li>✓ Te enviaremos recordatorios antes de la cita</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-gray-50 rounded-b-2xl border-t border-gray-200 flex items-center justify-between">
          {currentStep < 3 ? (
            <>
              <button
                onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose()}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
              >
                {currentStep === 1 ? 'Cancelar' : 'Atrás'}
              </button>
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={currentStep === 1 && (!selectedDate || !selectedTime)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentStep === 1 ? 'Continuar' : 'Confirmar y Pagar'}
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
            >
              Ver Mis Reservas
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HireServiceModal;
