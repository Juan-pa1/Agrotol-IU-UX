import { Card } from '../ui/card';
import { MapPin, Sprout, ThermometerSun, Droplets, Wind, CloudRain, TrendingUp, Calendar, AlertTriangle, CheckCircle, Info, Bug, Calculator, Store, FileText } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { SanidadVegetal } from '../modules/SanidadVegetal';
import { Calculadoras } from '../modules/Calculadoras';
import { DirectorioComercializacion } from '../modules/DirectorioComercializacion';
import { TramitesApoyos } from '../modules/TramitesApoyos';
import { SpeakButton } from '../SpeakButton';

interface Step3DashboardProps {
  municipio: string;
  cultivo: string;
  onReset: () => void;
}

// Datos de precios por cultivo (actualizados)
const preciosPorCultivo: Record<string, { precioActual: number, unidad: string, historico: Array<{mes: string, precio: number}> }> = {
  'café': {
    precioActual: 2285000,
    unidad: 'Carga',
    historico: [
      { mes: 'Ene', precio: 2100000 },
      { mes: 'Feb', precio: 2150000 },
      { mes: 'Mar', precio: 2200000 },
      { mes: 'Abr', precio: 2180000 },
      { mes: 'May', precio: 2250000 },
      { mes: 'Jun', precio: 2285000 }
    ]
  },
  'cacao': {
    precioActual: 28500,
    unidad: 'Kilo',
    historico: [
      { mes: 'Ene', precio: 26000 },
      { mes: 'Feb', precio: 26500 },
      { mes: 'Mar', precio: 27000 },
      { mes: 'Abr', precio: 27500 },
      { mes: 'May', precio: 28000 },
      { mes: 'Jun', precio: 28500 }
    ]
  },
  'arroz': {
    precioActual: 192000,
    unidad: 'Carga',
    historico: [
      { mes: 'Ene', precio: 180000 },
      { mes: 'Feb', precio: 182000 },
      { mes: 'Mar', precio: 185000 },
      { mes: 'Abr', precio: 187000 },
      { mes: 'May', precio: 190000 },
      { mes: 'Jun', precio: 192000 }
    ]
  },
  'plátano': {
    precioActual: 3200,
    unidad: 'Kilo',
    historico: [
      { mes: 'Ene', precio: 2800 },
      { mes: 'Feb', precio: 2900 },
      { mes: 'Mar', precio: 3000 },
      { mes: 'Abr', precio: 3100 },
      { mes: 'May', precio: 3150 },
      { mes: 'Jun', precio: 3200 }
    ]
  },
  'maíz': {
    precioActual: 95000,
    unidad: 'Bulto',
    historico: [
      { mes: 'Ene', precio: 85000 },
      { mes: 'Feb', precio: 88000 },
      { mes: 'Mar', precio: 91000 },
      { mes: 'Abr', precio: 87000 },
      { mes: 'May', precio: 92000 },
      { mes: 'Jun', precio: 95000 }
    ]
  },
  'default': {
    precioActual: 95000,
    unidad: 'Unidad',
    historico: [
      { mes: 'Ene', precio: 85000 },
      { mes: 'Feb', precio: 88000 },
      { mes: 'Mar', precio: 91000 },
      { mes: 'Abr', precio: 87000 },
      { mes: 'May', precio: 92000 },
      { mes: 'Jun', precio: 95000 }
    ]
  }
};

// Datos climáticos simulados basados en municipios
const climaData: Record<string, any> = {
  'ibagué': { temp: 24, humedad: 68, viento: 12, lluvia: 2.5 },
  'espinal': { temp: 29, humedad: 65, viento: 8, lluvia: 0 },
  'chaparral': { temp: 26, humedad: 75, viento: 10, lluvia: 5.2 },
  'líbano': { temp: 22, humedad: 78, viento: 9, lluvia: 3.8 },
  'honda': { temp: 31, humedad: 60, viento: 15, lluvia: 0 },
  'default': { temp: 25, humedad: 70, viento: 10, lluvia: 1.5 }
};

// Recomendaciones por cultivo
const recomendaciones: Record<string, any> = {
  'arroz': {
    clima: 'Condiciones óptimas para riego de inundación. Mantener lámina de agua de 10-15 cm.',
    fertilizacion: 'Aplicar nitrógeno fraccionado. Próxima aplicación en 5 días.',
    alerta: 'Vigilar posible aparición de sogata'
  },
  'café': {
    clima: 'Temperatura ideal para floración. Evitar exceso de riego.',
    fertilizacion: 'Época para aplicación de fertilizante 10-20-20. Dosis: 200g por planta.',
    alerta: 'Monitorear broca del café'
  },
  'maíz': {
    clima: 'Buenas condiciones para desarrollo vegetativo. Riego moderado.',
    fertilizacion: 'Aplicar urea en etapa V6. Dosis: 150 kg/ha.',
    alerta: 'Época de gusano cogollero'
  },
  'default': {
    clima: 'Condiciones climáticas favorables para el cultivo.',
    fertilizacion: 'Seguir programa de fertilización establecido.',
    alerta: 'Realizar monitoreo regular de plagas'
  }
};

export function Step3Dashboard({ municipio, cultivo, onReset }: Step3DashboardProps) {
  const clima = climaData[municipio.toLowerCase()] || climaData['default'];
  const reco = recomendaciones[cultivo.toLowerCase()] || recomendaciones['default'];
  const precioInfo = preciosPorCultivo[cultivo.toLowerCase()] || preciosPorCultivo['default'];
  const priceData = precioInfo.historico;

  return (
    <div className="px-4 py-8">
      {/* Header con contexto */}
      <div className="max-w-7xl mx-auto mb-8">
        <Card className="p-6 bg-gradient-to-r from-[#003B02] to-[#005803] text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#90BA04]" />
                <span>{municipio}</span>
              </div>
              <div className="h-6 w-px bg-white/30" />
              <div className="flex items-center gap-2">
                <Sprout className="w-5 h-5 text-[#90BA04]" />
                <span>{cultivo}</span>
              </div>
            </div>
            <button
              onClick={onReset}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              Cambiar consulta
            </button>
          </div>
        </Card>
      </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Widget de Clima */}
        <div>
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[#003B02] flex items-center gap-2">
                <ThermometerSun className="w-6 h-6 text-[#90BA04]" />
                Clima en {municipio} y su efecto en {cultivo}
              </h3>
              <SpeakButton 
                text={`Clima actual en ${municipio}. Temperatura de ${clima.temp} grados centígrados, humedad del ${clima.humedad} por ciento, viento de ${clima.viento} kilómetros por hora, y lluvia de ${clima.lluvia} milímetros`}
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <ThermometerSun className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-gray-600">Temperatura</span>
                </div>
                <div className="text-2xl text-orange-600">{clima.temp}°C</div>
              </div>

              <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">Humedad</span>
                </div>
                <div className="text-2xl text-blue-600">{clima.humedad}%</div>
              </div>

              <div className="p-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Wind className="w-5 h-5 text-teal-600" />
                  <span className="text-sm text-gray-600">Viento</span>
                </div>
                <div className="text-2xl text-teal-600">{clima.viento} km/h</div>
              </div>

              <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CloudRain className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm text-gray-600">Lluvia</span>
                </div>
                <div className="text-2xl text-indigo-600">{clima.lluvia} mm</div>
              </div>
            </div>

            <div className="p-4 bg-[#90BA04]/10 rounded-lg border-l-4 border-[#90BA04]">
              <p className="text-[#003B02]">
                <strong>Recomendación:</strong> {reco.clima}
              </p>
            </div>
          </Card>
        </div>

        {/* Grid de 2 columnas */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Widget de Precios */}
          <div>
            <Card className="p-6">
              <h3 className="mb-4 text-[#003B02] flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-[#90BA04]" />
                Precio de Referencia ({cultivo})
              </h3>
              
              <div className="mb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex-1">
                    <div className="text-3xl text-[#003B02] mb-1">
                      ${precioInfo.precioActual.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">
                      por {precioInfo.unidad}
                    </div>
                  </div>
                  <SpeakButton 
                    text={`El precio actual de ${cultivo} es de ${precioInfo.precioActual.toLocaleString()} pesos colombianos por ${precioInfo.unidad}`}
                    className="flex-shrink-0"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-700">
                    ↑ +3.2% vs mes anterior
                  </Badge>
                </div>
              </div>

              {/* Gráfica simplificada con barras */}
              <div className="space-y-2">
                {priceData.map((data, index) => {
                  const maxPrice = Math.max(...priceData.map(d => d.precio));
                  const percentage = (data.precio / maxPrice) * 100;
                  return (
                    <div key={data.mes} className="flex items-center gap-3">
                      <div className="w-10 text-sm text-gray-600">{data.mes}</div>
                      <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                        <div
                          style={{ width: `${percentage}%` }}
                          className="h-full bg-gradient-to-r from-[#90BA04] to-[#003B02] rounded-full flex items-center justify-end pr-2 transition-all duration-500"
                        >
                          <span className="text-xs text-white">${(data.precio / 1000).toFixed(0)}k</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-900">
                <Info className="w-4 h-4 inline mr-2" />
                Precios promedio del mercado regional
              </div>
            </Card>
          </div>

          {/* Widget de Calendario */}
          <div>
            <Card className="p-6">
              <h3 className="mb-4 text-[#003B02] flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#90BA04]" />
                Calendario ({cultivo})
              </h3>
              
              <div className="space-y-3">
                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="text-green-900 mb-1">Época de siembra</div>
                      <div className="text-sm text-green-700">Óptima hasta: 30 días</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-[#F7D807]">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-yellow-700 mt-0.5" />
                    <div>
                      <div className="text-yellow-900 mb-1">Fertilización</div>
                      <div className="text-sm text-yellow-700">{reco.fertilizacion}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start gap-3">
                    <Droplets className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-blue-900 mb-1">Control fitosanitario</div>
                      <div className="text-sm text-blue-700">Próxima aplicación preventiva en 7 días</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Widget de Alertas */}
        <div>
          <Card className="p-6">
            <h3 className="mb-4 text-[#003B02] flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-[#90BA04]" />
              Alertas para {municipio}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-red-900 mb-1">Alerta Fitosanitaria</div>
                    <div className="text-sm text-red-700">{reco.alerta}</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-blue-900 mb-1">Evento ICA</div>
                    <div className="text-sm text-blue-700">Jornada de capacitación técnica - 25 de Nov</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-green-900 mb-1">Buen momento</div>
                    <div className="text-sm text-green-700">Condiciones favorables para aplicación de productos</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                <div className="flex items-start gap-3">
                  <Wind className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-orange-900 mb-1">Condiciones climáticas</div>
                    <div className="text-sm text-orange-700">Se esperan vientos moderados en las próximas 48h</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs para módulos adicionales */}
        <div>
          <Card className="p-6">
            <h3 className="mb-6 text-[#003B02]">Más Herramientas para tu Cultivo</h3>
            
            <Tabs defaultValue="sanidad" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6">
                <TabsTrigger value="sanidad">
                  <Bug className="w-4 h-4 mr-2" />
                  Plagas
                </TabsTrigger>
                <TabsTrigger value="calculadoras">
                  <Calculator className="w-4 h-4 mr-2" />
                  Calculadoras
                </TabsTrigger>
                <TabsTrigger value="comercializacion">
                  <Store className="w-4 h-4 mr-2" />
                  Dónde Vender
                </TabsTrigger>
                <TabsTrigger value="apoyos">
                  <FileText className="w-4 h-4 mr-2" />
                  Trámites
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="sanidad" className="mt-6">
                <SanidadVegetal municipio={municipio} cultivo={cultivo} />
              </TabsContent>
              
              <TabsContent value="calculadoras" className="mt-6">
                <Calculadoras cultivo={cultivo} />
              </TabsContent>
              
              <TabsContent value="comercializacion" className="mt-6">
                <DirectorioComercializacion municipio={municipio} cultivo={cultivo} />
              </TabsContent>
              
              <TabsContent value="apoyos" className="mt-6">
                <TramitesApoyos municipio={municipio} />
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}