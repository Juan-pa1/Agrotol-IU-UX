import { Home, Settings, Users, Mail, FileText, ArrowDown } from 'lucide-react';
import { Logo } from '../Logo';

export function Sitemap() {
  const pages = [
    {
      id: 'inicio',
      name: 'Inicio',
      icon: Home,
      description: 'Página principal con Hero y Propósito',
      children: [
        { name: 'Hero Section', description: 'Mensaje principal y botones CTA' },
        { name: 'Propósito', description: 'Por qué AGROTOL existe' }
      ]
    },
    {
      id: 'funcionamiento',
      name: 'Funcionamiento',
      icon: Settings,
      description: 'Funciones y características técnicas',
      children: [
        { name: 'Medición en Tiempo Real', description: 'Datos climáticos actualizados' },
        { name: 'Alertas Tempranas', description: 'Notificaciones de riesgos' },
        { name: 'Reportes Claros', description: 'Información sin tecnicismos' },
        { name: 'Recomendaciones', description: 'Acciones prácticas' }
      ]
    },
    {
      id: 'para-quien',
      name: 'Para Quién',
      icon: Users,
      description: 'Audiencias objetivo',
      children: [
        { name: 'Agricultores', description: 'Herramientas para proteger cultivos' },
        { name: 'Agrónomos', description: 'Datos para asesoramiento profesional' }
      ]
    },
    {
      id: 'contacto',
      name: 'Contacto',
      icon: Mail,
      description: 'Formulario y datos de contacto',
      children: [
        { name: 'Formulario', description: 'Solicitud de información' },
        { name: 'Información', description: 'Email, teléfono, ubicación' }
      ]
    },
    {
      id: 'todo',
      name: 'Información Completa',
      icon: FileText,
      description: 'Vista completa de toda la información',
      children: [
        { name: 'Propósito', description: 'Razón de ser' },
        { name: 'Funcionamiento', description: 'Características completas' },
        { name: 'Para Quién', description: 'Audiencias detalladas' },
        { name: 'Contacto', description: 'Formulario completo' }
      ]
    }
  ];

  return (
    <div className="relative">
      {/* Root */}
      <div className="flex justify-center mb-12">
        <div className="bg-white px-8 py-6 rounded-2xl shadow-xl border-4 border-[#003B02]">
          <div className="flex flex-col items-center gap-3">
            <Logo size="lg" />
            <p className="text-sm text-[#003B02]">Aplicación Principal</p>
          </div>
        </div>
      </div>

      {/* Arrow */}
      <div className="flex justify-center mb-6">
        <ArrowDown className="w-6 h-6 text-[#90BA04]" strokeWidth={3} />
      </div>

      {/* Main Pages Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {pages.map((page, index) => (
          <div key={page.id} className="relative">
            {/* Connecting Line */}
            {index < 3 && (
              <div className="hidden lg:block absolute -top-6 left-1/2 w-0.5 h-6 bg-[#90BA04]/30"></div>
            )}
            
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#90BA04] hover:shadow-lg transition-all">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-[#90BA04]/10 rounded-lg">
                  <page.icon className="w-6 h-6 text-[#90BA04]" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-[#003B02] mb-1">
                    {page.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {page.description}
                  </p>
                </div>
              </div>

              {/* Children */}
              <div className="space-y-2 mt-4 pt-4 border-t border-gray-100">
                {page.children.map((child, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-[#F7D807] rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm text-[#003B02]">
                        {child.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {child.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-12 p-6 bg-white border-2 border-dashed border-gray-300 rounded-xl">
        <h4 className="text-[#003B02] mb-4">Leyenda</h4>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#003B02] rounded"></div>
            <span className="text-sm text-gray-600">Página Principal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#90BA04] rounded"></div>
            <span className="text-sm text-gray-600">Página de Navegación</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-[#F7D807] rounded-full"></div>
            <span className="text-sm text-gray-600">Sección de Contenido</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>
            <span className="text-sm text-gray-600">Componente</span>
          </div>
        </div>
      </div>
    </div>
  );
}
