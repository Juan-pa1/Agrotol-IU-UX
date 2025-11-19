import { Box, Layers, Component } from 'lucide-react';

export function ComponentDiagram() {
  const architecture = {
    app: {
      name: 'App.tsx',
      description: 'Componente raíz - Gestión de estado y navegación',
      color: '#003B02',
      children: [
        {
          name: 'Navbar',
          description: 'Navegación fija con menú responsive',
          components: ['CloudSun (icon)', 'Menu/X (icons)', 'Navigation items']
        },
        {
          name: 'Pages',
          description: 'Sistema de páginas dinámicas',
          components: [
            'HomePage',
            'FuncionamientoPage', 
            'ParaQuienPage',
            'ContactoPage',
            'TodoPage',
            'GraficosPage'
          ]
        },
        {
          name: 'Footer',
          description: 'Pie de página con links y newsletter',
          components: ['Social Links', 'Navigation', 'Newsletter form']
        },
        {
          name: 'Toaster',
          description: 'Sistema de notificaciones',
          components: ['Toast notifications']
        }
      ]
    },
    pages: [
      {
        name: 'HomePage',
        color: '#90BA04',
        sections: [
          { name: 'Hero', description: 'Mensaje principal y CTAs' },
          { name: 'Purpose', description: 'Propósito de AGROTOL' }
        ]
      },
      {
        name: 'FuncionamientoPage',
        color: '#90BA04',
        sections: [
          { name: 'HowItWorks', description: 'Características y funciones' }
        ]
      },
      {
        name: 'ParaQuienPage',
        color: '#90BA04',
        sections: [
          { name: 'ForWho', description: 'Audiencias objetivo' }
        ]
      },
      {
        name: 'ContactoPage',
        color: '#90BA04',
        sections: [
          { name: 'Contact', description: 'Formulario de contacto' }
        ]
      },
      {
        name: 'TodoPage',
        color: '#F7D807',
        sections: [
          { name: 'Purpose', description: 'Propósito' },
          { name: 'HowItWorks', description: 'Funcionamiento' },
          { name: 'ForWho', description: 'Audiencias' },
          { name: 'Contact', description: 'Contacto' }
        ]
      }
    ],
    components: [
      {
        category: 'Secciones Principales',
        items: [
          { name: 'HowItWorks', uses: ['Activity', 'Bell', 'FileText', 'Lightbulb icons'] },
          { name: 'Purpose', uses: ['Heart', 'TrendingDown', 'CloudOff icons', 'ImageWithFallback'] },
          { name: 'ForWho', uses: ['Users', 'Briefcase icons', 'ImageWithFallback', 'CheckCircle2'] },
          { name: 'Contact', uses: ['Mail', 'Phone', 'MapPin icons', 'Form inputs', 'Toast'] }
        ]
      },
      {
        category: 'UI Components',
        items: [
          { name: 'ImageWithFallback', uses: ['Manejo de imágenes con fallback'] },
          { name: 'Button', uses: ['Botones interactivos'] },
          { name: 'Input', uses: ['Campos de formulario'] },
          { name: 'Select', uses: ['Selectores dropdown'] },
          { name: 'Textarea', uses: ['Áreas de texto'] }
        ]
      }
    ]
  };

  return (
    <div className="space-y-12">
      {/* Main App Structure */}
      <div>
        <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/90 p-8 rounded-2xl text-white mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-[#F7D807] rounded-lg">
              <Box className="w-8 h-8 text-[#003B02]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-2xl">{architecture.app.name}</h3>
              <p className="text-white/70">{architecture.app.description}</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {architecture.app.children.map((child, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                <h4 className="text-lg mb-2">{child.name}</h4>
                <p className="text-sm text-white/70 mb-3">{child.description}</p>
                <div className="space-y-1">
                  {child.components.map((comp, idx) => (
                    <div key={idx} className="text-xs text-white/60 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#F7D807] rounded-full"></div>
                      {comp}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pages Structure */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-6 h-6 text-[#90BA04]" strokeWidth={2} />
          <h3 className="text-2xl text-[#003B02]">Estructura de Páginas</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {architecture.pages.map((page, index) => (
            <div 
              key={index}
              className="bg-white border-2 rounded-xl p-6 hover:shadow-lg transition-all"
              style={{ borderColor: page.color }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: page.color }}
                ></div>
                <h4 className="text-lg text-[#003B02]">{page.name}</h4>
              </div>
              
              <div className="space-y-2">
                {page.sections.map((section, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-[#003B02] mb-1">{section.name}</p>
                    <p className="text-xs text-gray-600">{section.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Components Library */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Component className="w-6 h-6 text-[#F7D807]" strokeWidth={2} />
          <h3 className="text-2xl text-[#003B02]">Biblioteca de Componentes</h3>
        </div>
        
        <div className="space-y-6">
          {architecture.components.map((category, index) => (
            <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <h4 className="text-lg text-[#003B02] mb-4">{category.category}</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {category.items.map((item, idx) => (
                  <div key={idx} className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-100">
                    <p className="text-[#003B02] mb-2">{item.name}</p>
                    <div className="space-y-1">
                      {Array.isArray(item.uses) ? (
                        item.uses.map((use, useIdx) => (
                          <p key={useIdx} className="text-xs text-gray-600 flex items-center gap-2">
                            <span className="w-1 h-1 bg-[#90BA04] rounded-full"></span>
                            {use}
                          </p>
                        ))
                      ) : (
                        <p className="text-xs text-gray-600">{item.uses}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Flow */}
      <div className="bg-gradient-to-br from-[#F7D807] to-[#F7D807]/90 p-8 rounded-2xl">
        <h3 className="text-2xl text-[#003B02] mb-6">Flujo de Datos</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-lg">
            <h4 className="text-[#003B02] mb-3">Estado</h4>
            <ul className="text-sm space-y-2 text-[#003B02]/80">
              <li>• currentPage (PageType)</li>
              <li>• formData (Contact)</li>
              <li>• isScrolled (Navbar)</li>
              <li>• isMobileMenuOpen</li>
            </ul>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-lg">
            <h4 className="text-[#003B02] mb-3">Props</h4>
            <ul className="text-sm space-y-2 text-[#003B02]/80">
              <li>• onNavigate: función</li>
              <li>• currentPage: string</li>
              <li>• Datos de imágenes</li>
              <li>• Configuración</li>
            </ul>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm p-6 rounded-lg">
            <h4 className="text-[#003B02] mb-3">Eventos</h4>
            <ul className="text-sm space-y-2 text-[#003B02]/80">
              <li>• Click de navegación</li>
              <li>• Submit de formulario</li>
              <li>• Scroll de página</li>
              <li>• Toggle de menú</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
