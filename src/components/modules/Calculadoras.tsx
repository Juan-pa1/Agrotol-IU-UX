import { useState } from 'react';
import { Card } from '../ui/card';
import { Calculator, Sprout, DollarSign } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface CalculadorasProps {
  cultivo: string;
}

export function Calculadoras({ cultivo }: CalculadorasProps) {
  // Estados para Calculadora de Fertilización
  const [areaFertilizacion, setAreaFertilizacion] = useState('');
  const [resultadoFertilizacion, setResultadoFertilizacion] = useState<any>(null);

  // Estados para Calculadora de Densidad
  const [distanciaEntreHileras, setDistanciaEntreHileras] = useState('');
  const [distanciaEntrePlantas, setDistanciaEntrePlantas] = useState('');
  const [resultadoDensidad, setResultadoDensidad] = useState<any>(null);

  // Estados para Calculadora de Costos
  const [costoSemilla, setCostoSemilla] = useState('');
  const [costoAbono, setCostoAbono] = useState('');
  const [costoJornales, setCostoJornales] = useState('');
  const [costoOtros, setCostoOtros] = useState('');
  const [precioVenta, setPrecioVenta] = useState('');
  const [resultadoCostos, setResultadoCostos] = useState<any>(null);

  // Datos de fertilización por cultivo (kg por hectárea)
  const fertilizacionData: Record<string, any> = {
    'arroz': { urea: 150, dap: 100, kcl: 50 },
    'café': { urea: 0, triple15: 200, kcl: 0 },
    'maíz': { urea: 180, dap: 120, kcl: 60 },
    'plátano': { urea: 200, triple15: 150, kcl: 100 },
    'default': { urea: 100, dap: 80, kcl: 40 }
  };

  const calcularFertilizacion = () => {
    const area = parseFloat(areaFertilizacion);
    if (isNaN(area) || area <= 0) return;

    const datos = fertilizacionData[cultivo.toLowerCase()] || fertilizacionData['default'];
    
    // Convertir kg a bultos (bulto = 50kg)
    const resultado = {
      area: area,
      urea: datos.urea ? Math.ceil((datos.urea * area) / 50) : 0,
      dap: datos.dap ? Math.ceil((datos.dap * area) / 50) : 0,
      kcl: datos.kcl ? Math.ceil((datos.kcl * area) / 50) : 0,
      triple15: datos.triple15 ? Math.ceil((datos.triple15 * area) / 50) : 0,
      ureaKg: datos.urea * area,
      dapKg: datos.dap * area,
      kclKg: datos.kcl * area,
      triple15Kg: datos.triple15 ? datos.triple15 * area : 0
    };

    setResultadoFertilizacion(resultado);
  };

  const calcularDensidad = () => {
    const hileras = parseFloat(distanciaEntreHileras);
    const plantas = parseFloat(distanciaEntrePlantas);
    
    if (isNaN(hileras) || isNaN(plantas) || hileras <= 0 || plantas <= 0) return;

    // Área por planta en m²
    const areaPorPlanta = hileras * plantas;
    // Plantas por hectárea (10,000 m²)
    const plantasPorHa = Math.floor(10000 / areaPorPlanta);

    setResultadoDensidad({
      distanciaHileras: hileras,
      distanciaPlantas: plantas,
      plantasPorHa: plantasPorHa,
      areaPorPlanta: areaPorPlanta.toFixed(2)
    });
  };

  const calcularCostos = () => {
    const semilla = parseFloat(costoSemilla) || 0;
    const abono = parseFloat(costoAbono) || 0;
    const jornales = parseFloat(costoJornales) || 0;
    const otros = parseFloat(costoOtros) || 0;
    const precio = parseFloat(precioVenta) || 0;

    const costoTotal = semilla + abono + jornales + otros;
    const puntoEquilibrio = costoTotal;
    const ganancia = precio - costoTotal;
    const rentabilidad = costoTotal > 0 ? ((ganancia / costoTotal) * 100) : 0;

    setResultadoCostos({
      costoTotal: costoTotal,
      puntoEquilibrio: puntoEquilibrio,
      ganancia: ganancia,
      rentabilidad: rentabilidad,
      esRentable: ganancia > 0
    });
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-[#90BA04]/10 rounded-lg">
            <Calculator className="w-6 h-6 text-[#90BA04]" />
          </div>
          <div>
            <h3 className="text-[#003B02]">Calculadoras de Producción</h3>
            <p className="text-sm text-gray-600">Herramientas para planificar tu cultivo de {cultivo}</p>
          </div>
        </div>

        <Tabs defaultValue="fertilizacion" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="fertilizacion">
              <Sprout className="w-4 h-4 mr-2" />
              Fertilización
            </TabsTrigger>
            <TabsTrigger value="densidad">
              <Calculator className="w-4 h-4 mr-2" />
              Densidad
            </TabsTrigger>
            <TabsTrigger value="costos">
              <DollarSign className="w-4 h-4 mr-2" />
              Costos
            </TabsTrigger>
          </TabsList>

          {/* Calculadora de Fertilización */}
          <TabsContent value="fertilizacion" className="space-y-4">
            <div className="p-4 bg-[#90BA04]/10 rounded-lg mb-4">
              <h4 className="text-[#003B02] mb-2">Calculadora de Fertilización para {cultivo}</h4>
              <p className="text-sm text-gray-600">Calcula la cantidad de fertilizante necesario según el área de siembra</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="area-fertilizacion">Área de cultivo (hectáreas)</Label>
                  <Input
                    id="area-fertilizacion"
                    type="number"
                    placeholder="Ej: 3.5"
                    value={areaFertilizacion}
                    onChange={(e) => setAreaFertilizacion(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <Button 
                  onClick={calcularFertilizacion}
                  className="w-full bg-[#90BA04] hover:bg-[#90BA04]/90"
                >
                  Calcular Fertilizante
                </Button>
              </div>

              {resultadoFertilizacion && (
                <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                  <h5 className="text-green-900 mb-3">Fertilizante necesario:</h5>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">Para <strong>{resultadoFertilizacion.area} hectáreas</strong>:</p>
                    {resultadoFertilizacion.urea > 0 && (
                      <div className="flex justify-between">
                        <span>Urea:</span>
                        <strong>{resultadoFertilizacion.urea} bultos ({resultadoFertilizacion.ureaKg} kg)</strong>
                      </div>
                    )}
                    {resultadoFertilizacion.dap > 0 && (
                      <div className="flex justify-between">
                        <span>DAP (18-46-0):</span>
                        <strong>{resultadoFertilizacion.dap} bultos ({resultadoFertilizacion.dapKg} kg)</strong>
                      </div>
                    )}
                    {resultadoFertilizacion.kcl > 0 && (
                      <div className="flex justify-between">
                        <span>KCl (Cloruro de Potasio):</span>
                        <strong>{resultadoFertilizacion.kcl} bultos ({resultadoFertilizacion.kclKg} kg)</strong>
                      </div>
                    )}
                    {resultadoFertilizacion.triple15 > 0 && (
                      <div className="flex justify-between">
                        <span>Triple 15 (15-15-15):</span>
                        <strong>{resultadoFertilizacion.triple15} bultos ({resultadoFertilizacion.triple15Kg} kg)</strong>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-3">*Bulto = 50 kg. Estas son cantidades aproximadas. Consulte con asistencia técnica.</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Calculadora de Densidad */}
          <TabsContent value="densidad" className="space-y-4">
            <div className="p-4 bg-[#90BA04]/10 rounded-lg mb-4">
              <h4 className="text-[#003B02] mb-2">Calculadora de Densidad de Siembra</h4>
              <p className="text-sm text-gray-600">Calcula cuántas plantas puedes sembrar por hectárea</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="distancia-hileras">Distancia entre hileras (metros)</Label>
                  <Input
                    id="distancia-hileras"
                    type="number"
                    placeholder="Ej: 2.0"
                    value={distanciaEntreHileras}
                    onChange={(e) => setDistanciaEntreHileras(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="distancia-plantas">Distancia entre plantas (metros)</Label>
                  <Input
                    id="distancia-plantas"
                    type="number"
                    placeholder="Ej: 1.5"
                    value={distanciaEntrePlantas}
                    onChange={(e) => setDistanciaEntrePlantas(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <Button 
                  onClick={calcularDensidad}
                  className="w-full bg-[#90BA04] hover:bg-[#90BA04]/90"
                >
                  Calcular Densidad
                </Button>
              </div>

              {resultadoDensidad && (
                <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <h5 className="text-blue-900 mb-3">Resultado:</h5>
                  <div className="space-y-3">
                    <div className="text-center p-4 bg-white rounded-lg">
                      <div className="text-3xl text-[#90BA04] mb-1">
                        {resultadoDensidad.plantasPorHa.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">plantas por hectárea</div>
                    </div>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>Distancia entre hileras: <strong>{resultadoDensidad.distanciaHileras} m</strong></p>
                      <p>Distancia entre plantas: <strong>{resultadoDensidad.distanciaPlantas} m</strong></p>
                      <p>Área por planta: <strong>{resultadoDensidad.areaPorPlanta} m²</strong></p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Calculadora de Costos */}
          <TabsContent value="costos" className="space-y-4">
            <div className="p-4 bg-[#90BA04]/10 rounded-lg mb-4">
              <h4 className="text-[#003B02] mb-2">Calculadora de Rentabilidad</h4>
              <p className="text-sm text-gray-600">Calcula si tu producción será rentable</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="costo-semilla">Costo de Semilla/Plántulas ($)</Label>
                  <Input
                    id="costo-semilla"
                    type="number"
                    placeholder="Ej: 500000"
                    value={costoSemilla}
                    onChange={(e) => setCostoSemilla(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="costo-abono">Costo de Abonos y Fertilizantes ($)</Label>
                  <Input
                    id="costo-abono"
                    type="number"
                    placeholder="Ej: 1200000"
                    value={costoAbono}
                    onChange={(e) => setCostoAbono(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="costo-jornales">Costo de Jornales ($)</Label>
                  <Input
                    id="costo-jornales"
                    type="number"
                    placeholder="Ej: 2000000"
                    value={costoJornales}
                    onChange={(e) => setCostoJornales(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="costo-otros">Otros Costos ($)</Label>
                  <Input
                    id="costo-otros"
                    type="number"
                    placeholder="Ej: 300000"
                    value={costoOtros}
                    onChange={(e) => setCostoOtros(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="precio-venta">Precio de Venta Estimado ($)</Label>
                  <Input
                    id="precio-venta"
                    type="number"
                    placeholder="Ej: 5000000"
                    value={precioVenta}
                    onChange={(e) => setPrecioVenta(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <Button 
                  onClick={calcularCostos}
                  className="w-full bg-[#90BA04] hover:bg-[#90BA04]/90"
                >
                  Calcular Rentabilidad
                </Button>
              </div>

              {resultadoCostos && (
                <div className={`p-4 rounded-lg border-2 ${
                  resultadoCostos.esRentable 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <h5 className={resultadoCostos.esRentable ? 'text-green-900' : 'text-red-900'}>
                    {resultadoCostos.esRentable ? '✅ Producción Rentable' : '⚠️ Revisar Costos'}
                  </h5>
                  <div className="mt-4 space-y-3">
                    <div className="p-3 bg-white rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Costo Total</div>
                      <div className="text-2xl text-[#003B02]">
                        ${resultadoCostos.costoTotal.toLocaleString()}
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">
                        {resultadoCostos.esRentable ? 'Ganancia Estimada' : 'Pérdida Estimada'}
                      </div>
                      <div className={`text-2xl ${resultadoCostos.esRentable ? 'text-green-600' : 'text-red-600'}`}>
                        ${Math.abs(resultadoCostos.ganancia).toLocaleString()}
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Rentabilidad</div>
                      <div className={`text-2xl ${resultadoCostos.esRentable ? 'text-green-600' : 'text-red-600'}`}>
                        {resultadoCostos.rentabilidad.toFixed(1)}%
                      </div>
                    </div>

                    <div className="text-xs text-gray-600 mt-3 p-2 bg-white/50 rounded">
                      {resultadoCostos.esRentable 
                        ? '💡 Para ser rentable, vende por encima de $' + resultadoCostos.puntoEquilibrio.toLocaleString()
                        : '💡 Necesitas reducir costos o vender a mejor precio'
                      }
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
