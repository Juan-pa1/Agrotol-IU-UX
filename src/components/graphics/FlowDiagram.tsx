import { ArrowRight, MousePointer, Eye } from 'lucide-react';

export function FlowDiagram() {
  const flows = [
    {
      title: 'Flujo Principal - Usuario Nuevo',
      color: '#90BA04',
      steps: [
        { name: 'Inicio', description: 'Landing en página principal', action: 'Usuario llega' },
        { name: 'Hero', description: 'Ve mensaje y botones', action: 'Lee información' },
        { name: 'Decisión 1', description: '¿Qué botón presiona?', action: 'Elige acción', isDecision: true },
        { name: 'Comenzar Ahora', description: 'Va a Funcionamiento', action: 'Click botón', branch: 'A' },
        { name: 'Ver Cómo Funciona', description: 'Ve toda la info', action: 'Click botón', branch: 'B' }
      ]
    },
    {
      title: 'Flujo A - Conocer Funcionalidad',
      color: '#003B02',
      steps: [
        { name: 'Funcionamiento', description: 'Ve características', action: 'Explora funciones' },
        { name: 'Decisión 2', description: '¿Interesado?', action: 'Evalúa', isDecision: true },
        { name: 'Sí → Para Quién', description: 'Quiere ver beneficios', action: 'Navega' },
        { name: 'Sí → Contacto', description: 'Listo para contactar', action: 'Llena formulario' }
      ]
    },
    {
      title: 'Flujo B - Ver Todo',
      color: '#F7D807',
      steps: [
        { name: 'Información Completa', description: 'Ve todo el contenido', action: 'Scroll completo' },
        { name: 'Propósito', description: 'Entiende el problema', action: 'Lee' },
        { name: 'Funcionamiento', description: 'Ve solución', action: 'Analiza' },
        { name: 'Para Quién', description: 'Se identifica', action: 'Encuentra su perfil' },
        { name: 'Contacto', description: 'Toma acción', action: 'Envía formulario' }
      ]
    },
    {
      title: 'Flujo de Navegación',
      color: '#90BA04',
      steps: [
        { name: 'Barra de Navegación', description: 'Siempre visible', action: 'Acceso rápido' },
        { name: 'Inicio', description: 'Volver al principio', action: 'Click' },
        { name: 'Funcionamiento', description: 'Ver características', action: 'Click' },
        { name: 'Para Quién', description: 'Ver audiencias', action: 'Click' },
        { name: 'Contacto', description: 'Formulario directo', action: 'Click' }
      ]
    }
  ];

  return (
    <div className="space-y-12">
      {flows.map((flow, flowIndex) => (
        <div key={flowIndex} className="relative">
          {/* Flow Title */}
          <div className="mb-6">
            <div 
              className="inline-block px-6 py-3 rounded-lg text-white shadow-lg"
              style={{ backgroundColor: flow.color }}
            >
              <h3 className="text-lg">
                {flow.title}
              </h3>
            </div>
          </div>

          {/* Flow Steps */}
          <div className="relative">
            <div className="flex flex-col md:flex-row md:flex-wrap gap-4">
              {flow.steps.map((step, stepIndex) => (
                <div key={stepIndex} className="flex items-center">
                  {/* Step Card */}
                  <div 
                    className={`relative ${
                      step.isDecision 
                        ? 'transform rotate-45 w-40 h-40 flex items-center justify-center' 
                        : ''
                    }`}
                  >
                    <div 
                      className={`${
                        step.isDecision
                          ? 'w-full h-full border-4 flex items-center justify-center'
                          : 'px-6 py-4 rounded-xl border-2 min-w-[200px]'
                      } bg-white shadow-md hover:shadow-lg transition-all`}
                      style={{ 
                        borderColor: step.branch === 'A' ? '#003B02' : step.branch === 'B' ? '#F7D807' : flow.color 
                      }}
                    >
                      <div className={step.isDecision ? 'transform -rotate-45 text-center' : ''}>
                        <div className="flex items-center gap-2 mb-2">
                          {step.isDecision && <Eye className="w-4 h-4" style={{ color: flow.color }} />}
                          <p 
                            className="text-sm"
                            style={{ color: flow.color }}
                          >
                            {step.name}
                          </p>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">
                          {step.description}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <MousePointer className="w-3 h-3" />
                          <span>{step.action}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  {stepIndex < flow.steps.length - 1 && (
                    <div className="hidden md:block mx-2">
                      <ArrowRight 
                        className="w-6 h-6" 
                        style={{ color: flow.color }}
                        strokeWidth={3}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          {flowIndex < flows.length - 1 && (
            <div className="mt-12 border-t-2 border-dashed border-gray-200"></div>
          )}
        </div>
      ))}

      {/* Summary */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/90 p-6 rounded-xl text-white">
          <h4 className="mb-2">Puntos de Entrada</h4>
          <ul className="text-sm space-y-1 text-white/80">
            <li>• Página de Inicio</li>
            <li>• Barra de Navegación</li>
            <li>• Footer</li>
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-[#90BA04] to-[#90BA04]/90 p-6 rounded-xl text-white">
          <h4 className="mb-2">Acciones Clave</h4>
          <ul className="text-sm space-y-1 text-white/80">
            <li>• Comenzar Ahora</li>
            <li>• Ver Cómo Funciona</li>
            <li>• Enviar Formulario</li>
          </ul>
        </div>
        
        <div className="bg-gradient-to-br from-[#F7D807] to-[#F7D807]/90 p-6 rounded-xl text-[#003B02]">
          <h4 className="mb-2">Objetivos</h4>
          <ul className="text-sm space-y-1">
            <li>• Informar sobre AGROTOL</li>
            <li>• Captar interesados</li>
            <li>• Generar contactos</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
