'use client';

import { useState } from 'react';
import Link from 'next/link';

const trainingSteps = [
  {
    id: 1,
    title: 'Preparación del Área',
    subtitle: 'Antes de comenzar, asegúrate de que tu área de trabajo esté limpia y organizada.',
    icon: '🎯',
    tips: [
      'Mantén las cajas vacías a tu derecha',
      'Productos a empaquetar a tu izquierda',
      'Cinta y materiales al alcance de la mano',
      'Etiquetas organizadas por categoría'
    ]
  },
  {
    id: 2,
    title: 'Técnica de Empaquetado',
    subtitle: 'La técnica correcta aumenta tu velocidad y reduce errores.',
    icon: '📦',
    tips: [
      'Coloca productos pesados en el fondo',
      'Rellena espacios vacíos con material de amortiguación',
      'Verifica el pedido antes de sellar',
      'Sella con cinta en forma de \'H\' para mayor seguridad'
    ]
  },
  {
    id: 3,
    title: 'Control de Calidad',
    subtitle: 'Un empaquetado de calidad reduce devoluciones y aumenta la satisfacción.',
    icon: '✅',
    tips: [
      'Verifica que el producto coincida con la orden',
      'Asegura que nada se mueva dentro de la caja',
      'Coloca la etiqueta en un lugar visible',
      'Revisa que el sello esté firme'
    ]
  },
  {
    id: 4,
    title: 'Optimización del Tiempo',
    subtitle: 'Trabaja de manera inteligente, no solo rápido.',
    icon: '⏰',
    tips: [
      'Empaqueta productos similares en secuencia',
      'Mantén un ritmo constante, no te apresures',
      'Toma descansos cortos cada hora',
      'Aprende de tus métricas para mejorar'
    ]
  }
];

export default function Training() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  const nextStep = () => {
    if (currentStep < trainingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white">
                📦
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">PackPro Monitor</h1>
                <p className="text-sm text-gray-600">Sistema de Entrenamiento y Monitorización</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">Sesión Activa</div>
                <div className="text-sm text-gray-600">Eficiencia: 92%</div>
              </div>
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                EP
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showVideo ? (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Progress Header */}
            <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Entrenamiento de Empaquetado</h2>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  {currentStep + 1} de {trainingSteps.length}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentStep + 1) / trainingSteps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Step Content */}
            <div className="p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-2xl">
                  {trainingSteps[currentStep].icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Paso {currentStep + 1}: {trainingSteps[currentStep].title}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    {trainingSteps[currentStep].subtitle}
                  </p>
                </div>
              </div>

              {/* Tips */}
              <div className="mb-8">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-red-500">🎯</span>
                  <h4 className="font-semibold text-gray-900">Tips Importantes:</h4>
                </div>
                
                <div className="space-y-3">
                  {trainingSteps[currentStep].tips.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <span className="text-red-500 mt-1">✅</span>
                      <p className="text-gray-700">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <button 
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>←</span>
                  <span>Anterior</span>
                </button>

                {currentStep === trainingSteps.length - 1 ? (
                  <button 
                    onClick={() => setShowVideo(true)}
                    className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium"
                  >
                    <span>Ver Video Tutorial</span>
                    <span>→</span>
                  </button>
                ) : (
                  <button 
                    onClick={nextStep}
                    className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium"
                  >
                    <span>Siguiente</span>
                    <span>→</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Video Tutorial Section */
          <div className="space-y-6">
            {/* Video Tutorial */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-4">
                <div className="flex items-center space-x-2">
                  <span>📹</span>
                  <h2 className="text-xl font-bold">Video Tutorial</h2>
                </div>
              </div>
              
              <div className="p-6">
                <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center mb-6">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl">▶️</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Demostración: Técnicas de Empaquetado Eficiente</h3>
                    <p className="text-gray-300">Duración: 5:30 minutos</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-red-600 mb-3">En este video aprenderás:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start space-x-2">
                      <span className="text-red-500 mt-1">✅</span>
                      <span>Movimientos ergonómicos para evitar lesiones</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-red-500 mt-1">✅</span>
                      <span>Técnicas de empaquetado rápido y seguro</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-red-500 mt-1">✅</span>
                      <span>Optimización del espacio de trabajo</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between">
              <button 
                onClick={() => setShowVideo(false)}
                className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                <span>←</span>
                <span>Volver al Entrenamiento</span>
              </button>

              <Link 
                href="/dashboard"
                className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium"
              >
                <span>Completar Entrenamiento</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}