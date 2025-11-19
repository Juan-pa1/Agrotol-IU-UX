import { useState } from 'react';
import { Sprout, Droplet, ThermometerSun, Wind, CloudRain, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface CropData {
  name: string;
  icon: string;
  optimalTemp: string;
  waterNeeds: string;
  season: string;
  growthTime: string;
  currentStatus: 'optimal' | 'warning' | 'alert';
  recommendations: string[];
  alerts: string[];
}

export function CropInformation() {
  const crops: CropData[] = [
    {
      name: 'Maíz',
      icon: '🌽',
      optimalTemp: '21-30°C',
      waterNeeds: 'Media-Alta (500-800mm)',
      season: 'Primavera-Verano',
      growthTime: '90-120 días',
      currentStatus: 'optimal',
      recommendations: [
        'Condiciones actuales son óptimas para crecimiento',
        'Mantener riego cada 3-4 días',
        'Aplicar fertilizante nitrogenado en 2 semanas'
      ],
      alerts: []
    },
    {
      name: 'Frijol',
      icon: '🫘',
      optimalTemp: '18-24°C',
      waterNeeds: 'Media (300-500mm)',
      season: 'Todo el año (según clima)',
      growthTime: '60-90 días',
      currentStatus: 'warning',
      recommendations: [
        'Temperatura ligeramente baja en las noches',
        'Reducir frecuencia de riego',
        'Revisar nivel de humedad del suelo'
      ],
      alerts: ['Posible helada en 3 días - considerar protección']
    },
    {
      name: 'Tomate',
      icon: '🍅',
      optimalTemp: '20-30°C',
      waterNeeds: 'Alta (600-900mm)',
      season: 'Primavera-Verano',
      growthTime: '80-100 días',
      currentStatus: 'optimal',
      recommendations: [
        'Temperatura y humedad ideales',
        'Riego constante en horas tempranas',
        'Monitorear plagas por alta humedad'
      ],
      alerts: []
    },
    {
      name: 'Café',
      icon: '☕',
      optimalTemp: '15-24°C',
      waterNeeds: 'Alta (1500-2000mm)',
      season: 'Todo el año',
      growthTime: '3-4 años (primera cosecha)',
      currentStatus: 'alert',
      recommendations: [
        'Sequía prolongada detectada',
        'Aumentar riego inmediatamente',
        'Aplicar cobertura para conservar humedad'
      ],
      alerts: [
        'Alerta: Nivel crítico de agua',
        'Riesgo de estrés hídrico en 2 días'
      ]
    },
    {
      name: 'Aguacate',
      icon: '🥑',
      optimalTemp: '20-30°C',
      waterNeeds: 'Alta (1000-1200mm)',
      season: 'Todo el año',
      growthTime: '3-5 años (primera cosecha)',
      currentStatus: 'optimal',
      recommendations: [
        'Condiciones climáticas favorables',
        'Mantener riego profundo semanal',
        'Época ideal para poda de formación'
      ],
      alerts: []
    },
    {
      name: 'Arroz',
      icon: '🌾',
      optimalTemp: '20-35°C',
      waterNeeds: 'Muy Alta (900-2000mm)',
      season: 'Época de lluvias',
      growthTime: '120-150 días',
      currentStatus: 'warning',
      recommendations: [
        'Lluvias por debajo del promedio',
        'Verificar nivel de inundación en parcelas',
        'Preparar sistema de riego complementario'
      ],
      alerts: ['Pronóstico: Reducción de lluvias próxima semana']
    }
  ];

  const [selectedCrop, setSelectedCrop] = useState<CropData>(crops[0]);

  const weatherData = {
    temp: '26°C',
    humidity: '68%',
    rain: '15mm (últimos 7 días)',
    wind: '12 km/h'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'alert':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'optimal':
        return <CheckCircle className="w-5 h-5" />;
      case 'warning':
      case 'alert':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'Condiciones Óptimas';
      case 'warning':
        return 'Atención Requerida';
      case 'alert':
        return 'Alerta Activa';
      default:
        return 'Estado Desconocido';
    }
  };

  return (
    <section id="informacion-cultivos" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-[#90BA04]/10 text-[#90BA04] px-4 py-2 rounded-full mb-6">
            <Sprout className="w-4 h-4 inline mr-2" />
            Información de Cultivos
          </div>
          <h2 className="text-4xl md:text-5xl text-[#003B02] mb-4">
            Datos Climáticos para tus Cultivos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Información personalizada y recomendaciones prácticas para cada tipo de cultivo
          </p>
        </div>

        {/* Current Weather Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <ThermometerSun className="w-5 h-5 text-[#F7D807]" />
                <CardTitle className="text-sm">Temperatura</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl text-[#003B02]">{weatherData.temp}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-blue-500" />
                <CardTitle className="text-sm">Humedad</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl text-[#003B02]">{weatherData.humidity}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-sm">Lluvia</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#003B02]">{weatherData.rain}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-gray-500" />
                <CardTitle className="text-sm">Viento</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl text-[#003B02]">{weatherData.wind}</p>
            </CardContent>
          </Card>
        </div>

        {/* Crop Selection */}
        <Tabs defaultValue={crops[0].name} className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-8 h-auto">
            {crops.map((crop) => (
              <TabsTrigger
                key={crop.name}
                value={crop.name}
                onClick={() => setSelectedCrop(crop)}
                className="flex flex-col items-center gap-1 p-3"
              >
                <span className="text-2xl">{crop.icon}</span>
                <span className="text-xs">{crop.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {crops.map((crop) => (
            <TabsContent key={crop.name} value={crop.name} className="space-y-6">
              {/* Status Banner */}
              <div className={`p-6 rounded-xl border-2 flex items-center gap-4 ${getStatusColor(crop.currentStatus)}`}>
                {getStatusIcon(crop.currentStatus)}
                <div className="flex-1">
                  <h3 className="mb-1">
                    {getStatusText(crop.currentStatus)}
                  </h3>
                  <p className="text-sm opacity-80">
                    Estado actual para {crop.name} basado en condiciones climáticas
                  </p>
                </div>
              </div>

              {/* Alerts */}
              {crop.alerts.length > 0 && (
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-800">
                      <AlertTriangle className="w-5 h-5" />
                      Alertas Activas
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {crop.alerts.map((alert, index) => (
                        <li key={index} className="text-red-700 flex items-start gap-2">
                          <span className="text-red-500 mt-1">•</span>
                          <span>{alert}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                {/* Crop Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sprout className="w-5 h-5 text-[#90BA04]" />
                      Información del Cultivo
                    </CardTitle>
                    <CardDescription>
                      Características y requisitos de {crop.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Temperatura Óptima</p>
                      <p className="text-[#003B02]">{crop.optimalTemp}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Necesidades de Agua</p>
                      <p className="text-[#003B02]">{crop.waterNeeds}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Época de Siembra</p>
                      <p className="text-[#003B02]">{crop.season}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Tiempo de Crecimiento</p>
                      <p className="text-[#003B02]">{crop.growthTime}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#90BA04]" />
                      Recomendaciones
                    </CardTitle>
                    <CardDescription>
                      Acciones sugeridas para los próximos días
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {crop.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#90BA04] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Additional Tips */}
              <Card className="bg-gradient-to-br from-[#003B02] to-[#003B02]/90 text-white">
                <CardHeader>
                  <CardTitle>Consejos Adicionales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-white/90">
                    • Revisa las condiciones climáticas cada mañana para ajustar tu plan de trabajo
                  </p>
                  <p className="text-white/90">
                    • Las alertas tempranas te ayudarán a prevenir pérdidas por eventos climáticos
                  </p>
                  <p className="text-white/90">
                    • Mantén un registro de las recomendaciones aplicadas para mejorar resultados
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
