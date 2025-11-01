import React, { useState } from 'react';
import { X, Upload, MapPin, DollarSign, Clock, Tag, FileText, Image as ImageIcon, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';

const EditServiceModal = ({ service, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: service?.title || '',
    category: service?.category || '',
    description: service?.description || '',
    price: service?.price || '',
    duration: service?.duration || '',
    location: service?.location || '',
    modality: 'presencial',
    images: []
  });

  const [previewImages, setPreviewImages] = useState([service?.avatar || '/m.png']);
  const [isDirty, setIsDirty] = useState(false);

  if (!service) return null;

  const categories = [
    { name: 'Tecnología', color: 'bg-blue-500' },
    { name: 'Diseño', color: 'bg-purple-500' },
    { name: 'Hogar', color: 'bg-green-500' },
    { name: 'Educación', color: 'bg-yellow-500' },
    { name: 'Salud', color: 'bg-red-500' },
    { name: 'Eventos', color: 'bg-pink-500' },
    { name: 'Transporte', color: 'bg-indigo-500' },
    { name: 'Otros', color: 'bg-gray-500' }
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setIsDirty(true);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPreviewImages([...previewImages, ...newPreviews]);
    setIsDirty(true);
  };

  const removeImage = (index) => {
    setPreviewImages(previewImages.filter((_, i) => i !== index));
    setIsDirty(true);
  };

  const handleSave = () => {
    // Aquí iría la lógica para guardar los cambios
    console.log('Saving service:', formData);
    onSave && onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[1002] flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Editar Servicio</h2>
            <p className="text-white/80 text-sm mt-1">Actualiza la información de tu servicio</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Dirty State Warning */}
        {isDirty && (
          <div className="px-6 py-3 bg-yellow-50 border-b border-yellow-200 flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-yellow-600" />
            <span className="text-yellow-800 text-sm">Tienes cambios sin guardar</span>
          </div>
        )}

        {/* Form Content */}
        <div className="p-6 max-h-[calc(100vh-300px)] overflow-y-auto space-y-6">
          {/* Images Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <ImageIcon className="w-4 h-4 inline mr-2" />
              Imágenes del servicio
            </label>
            
            <div className="grid grid-cols-4 gap-4">
              {previewImages.map((img, index) => (
                <div key={index} className="relative group">
                  <img
                    src={img}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  {index === 0 && (
                    <span className="absolute bottom-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                      Principal
                    </span>
                  )}
                </div>
              ))}

              {previewImages.length < 6 && (
                <label className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500 text-center px-2">Agregar imagen</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Máximo 6 imágenes. La primera será la imagen principal.
            </p>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FileText className="w-4 h-4 inline mr-2" />
              Título del servicio *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="Ej: Manejo profesional de redes sociales"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={80}
            />
            <div className="flex justify-between mt-1">
              <p className="text-xs text-gray-500">Sé claro y específico</p>
              <p className="text-xs text-gray-500">{formData.title.length}/80</p>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Tag className="w-4 h-4 inline mr-2" />
              Categoría *
            </label>
            <div className="grid grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleInputChange('category', cat.name)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.category === cat.name
                      ? `${cat.color} border-transparent text-white`
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="text-sm font-medium">{cat.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción detallada *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe tu servicio en detalle. Incluye qué incluye, qué necesitas del cliente, tiempo de entrega, etc."
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              maxLength={1000}
            ></textarea>
            <div className="flex justify-between mt-1">
              <p className="text-xs text-gray-500">Mínimo 50 caracteres</p>
              <p className="text-xs text-gray-500">{formData.description.length}/1000</p>
            </div>
          </div>

          {/* Price and Duration */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="w-4 h-4 inline mr-2" />
                Precio (MXN) *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  placeholder="0"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Recuerda que la plataforma cobra 10% de comisión
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-2" />
                Duración estimada *
              </label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                placeholder="Ej: 2-3 horas"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Aproximado del tiempo necesario
              </p>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-2" />
              Ubicación
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Ej: Ciudad de México, CDMX"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Modality */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Modalidad del servicio *
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'presencial', label: 'Presencial', icon: '🏢' },
                { value: 'remoto', label: 'Remoto', icon: '💻' },
                { value: 'ambos', label: 'Ambos', icon: '🔄' }
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleInputChange('modality', option.value)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.modality === option.value
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-300 text-gray-700'
                  }`}
                >
                  <div className="text-2xl mb-1">{option.icon}</div>
                  <div className="text-sm font-medium">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Settings */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Configuración adicional</h4>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                <span className="text-sm text-gray-700">Aceptar solicitudes instantáneas</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                <span className="text-sm text-gray-700">Permitir pagos en línea</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Ofrecer descuento para primera compra (10%)</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                <span className="text-sm text-gray-700">Recibir notificaciones de nuevas solicitudes</span>
              </label>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Tips para mejorar tu servicio
            </h4>
            <ul className="text-sm text-blue-800 space-y-1.5">
              <li>✓ Usa imágenes de alta calidad que muestren tu trabajo</li>
              <li>✓ Sé específico en la descripción sobre qué incluye el servicio</li>
              <li>✓ Establece un precio competitivo basado en tu experiencia</li>
              <li>✓ Mantén tu disponibilidad actualizada</li>
              <li>✓ Responde rápido a las solicitudes para mejor ranking</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 rounded-b-2xl border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
          >
            Cancelar
          </button>
          <div className="flex space-x-3">
            <button
              className="px-6 py-3 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors font-medium"
            >
              Eliminar Servicio
            </button>
            <button
              onClick={handleSave}
              disabled={!isDirty || !formData.title || !formData.category || !formData.description || !formData.price}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditServiceModal;
