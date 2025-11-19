import { Database, Cloud, Bell, BarChart3, Smartphone, ArrowRight } from 'lucide-react';

export function SystemExplanation() {
  const steps = [
    {
      icon: Cloud,
      title: 'Recolección de Datos',
      description: 'Sensores climáticos capturan información en tiempo real',
      details: [
        'Estaciones meteorológicas locales',
        'Satélites y radares meteorológicos',
        'Sensores de temperatura, humedad y lluvia'
      ],
      color: 'bg-blue-500'
    },
    {
      icon: Database,
      title: 'Procesamiento',
      description: 'Los datos se analizan y organizan automáticamente',
      details: [
        'Validación de información',
        'Comparación con datos históricos',
        'Generación de pronósticos'
      ],
      color: 'bg-purple-500'
    },
    {
      icon: BarChart3,
      title: 'Análisis Especializado',
      description: 'Sistema inteligente genera recomendaciones agrícolas',
      details: [
        'Evaluación de condiciones para cada cultivo',
        'Identificación de riesgos climáticos',
        'Cálculo de necesidades de riego'
      ],
      color: 'bg-[#90BA04]'
    },
    {
      icon: Bell,
      title: 'Alertas y Notificaciones',
      description: 'Te avisamos cuando necesitas tomar acción',
      details: [
        'Alertas de heladas, sequías o tormentas',
        'Recordatorios de riego y fertilización',
        'Avisos de condiciones óptimas'
      ],
      color: 'bg-[#F7D807]'
    },
    {
      icon: Smartphone,
      title: 'Acceso Fácil',
      description: 'Consulta la información desde cualquier dispositivo',
      details: [
        'Interfaz simple y clara',
        'Disponible 24/7',
        'Gráficos fáciles de entender'
      ],
      color: 'bg-[#003B02]'
    }
  ];

  return (
    <section id="sistema-funcionamiento" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#003B02]/10 text-[#003B02] px-4 py-2 rounded-full mb-6">
            Cómo Funciona el Sistema
          </div>
          <h2 className="text-4xl md:text-5xl text-[#003B02] mb-4">
            De los Datos a tus Decisiones
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Así es como transformamos información climática en acciones prácticas para tu cultivo
          </p>
        </div>

        {/* Process Flow */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Icon and Number */}
                <div className="flex-shrink-0">
                  <div className={`${step.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    <step.icon className="w-8 h-8" strokeWidth={2} />
                  </div>
                  <div className="mt-3 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-600">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100 hover:border-[#90BA04]/30 transition-all hover:shadow-lg">
                  <h3 className="text-[#003B02] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {step.description}
                  </p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <ArrowRight className="w-4 h-4 text-[#90BA04] flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute left-8 top-20 w-0.5 h-12 bg-gradient-to-b from-gray-300 to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        {/* Data Accuracy Section */}
        <div className="mt-16 bg-gradient-to-br from-[#003B02] to-[#003B02]/90 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl mb-2 text-[#F7D807]">
                99.8%
              </div>
              <p className="text-white/80">Precisión en datos</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl mb-2 text-[#F7D807]">
                24/7
              </div>
              <p className="text-white/80">Monitoreo continuo</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl mb-2 text-[#F7D807]">
                5 min
              </div>
              <p className="text-white/80">Actualización de datos</p>
            </div>
          </div>
        </div>

        {/* Simple Explanation */}
        <div className="mt-12 bg-[#F7D807]/10 border-2 border-[#F7D807]/30 rounded-2xl p-8">
          <h3 className="text-2xl text-[#003B02] mb-4 text-center">
            En Palabras Simples
          </h3>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            AGROTOL funciona como un asistente personal que vigila el clima por ti. 
            Recibe información del tiempo constantemente, la compara con lo que tu cultivo necesita, 
            y te avisa cuando debes regar, fertilizar o proteger tus plantas. 
            Todo presentado de forma clara, sin palabras técnicas complicadas.
          </p>
        </div>
      </div>
    </section>
  );
}
