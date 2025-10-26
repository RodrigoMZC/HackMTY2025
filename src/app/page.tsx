import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-pink-500 to-red-600 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-xl mb-8">
          <div className="text-4xl mb-2">🏆</div>
          <h1 className="text-2xl font-bold">¡Bienvenido a PackPro!</h1>
          <p className="text-red-100 text-sm">Tu asistente personal de productividad</p>
        </div>

        <p className="text-gray-600 mb-8 text-lg">¿Es tu primera vez usando el sistema?</p>

        <div className="space-y-4">
          {/* Opción para nuevos usuarios */}
          <Link 
            href="/training"
            className="block w-full p-6 border-2 border-red-200 rounded-xl hover:border-red-300 hover:bg-red-50 transition-all group"
          >
            <div className="text-4xl mb-3 text-red-500">📚</div>
            <h3 className="font-semibold text-gray-800 mb-2">Sí, soy nuevo</h3>
            <p className="text-gray-600 text-sm">Ver entrenamiento y guías</p>
          </Link>

          {/* Opción para usuarios existentes */}
          <Link 
            href="/dashboard"
            className="block w-full p-6 border-2 border-red-200 rounded-xl hover:border-red-300 hover:bg-red-50 transition-all group"
          >
            <div className="text-4xl mb-3 text-red-500">⚡</div>
            <h3 className="font-semibold text-gray-800 mb-2">Ya conozco el sistema</h3>
            <p className="text-gray-600 text-sm">Ir directo a registrar</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
