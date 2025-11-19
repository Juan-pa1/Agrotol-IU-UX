import { Card } from '../ui/card';
import { Store, Phone, MapPin, CheckCircle, Info } from 'lucide-react';
import { Badge } from '../ui/badge';

interface DirectorioComercializacionProps {
  municipio: string;
  cultivo: string;
}

// Directorio de compradores por municipio y cultivo
const compradoresPorMunicipio: Record<string, Array<{
  nombre: string;
  tipo: string;
  cultivos: string[];
  direccion: string;
  telefono: string;
  requisitos: string[];
  precioReferencia?: string;
}>> = {
  'ibagué': [
    {
      nombre: 'Cooperativa Agropecuaria del Tolima',
      tipo: 'Cooperativa',
      cultivos: ['Café', 'Plátano', 'Yuca'],
      direccion: 'Calle 42 #5-18, Ibagué',
      telefono: '(8) 261-4500',
      requisitos: ['Producto limpio y seco', 'Calidad estándar', 'Factura o documento'],
      precioReferencia: 'Según mercado diario'
    },
    {
      nombre: 'Molino El Progreso',
      tipo: 'Molino',
      cultivos: ['Arroz', 'Maíz'],
      direccion: 'Km 3 Vía al Espinal',
      telefono: '(8) 277-3200',
      requisitos: ['Humedad máx 14%', 'Mínimo 5 bultos', 'Grano limpio'],
      precioReferencia: '$85,000 - $95,000 / bulto'
    },
    {
      nombre: 'Plaza de Mercado La 21',
      tipo: 'Plaza de Mercado',
      cultivos: ['Plátano', 'Yuca', 'Cítricos', 'Aguacate'],
      direccion: 'Carrera 5 con Calle 21, Ibagué',
      telefono: '(8) 263-1800',
      requisitos: ['Producto fresco', 'Presentación adecuada'],
      precioReferencia: 'Negociable según calidad'
    }
  ],
  'espinal': [
    {
      nombre: 'Molino Roa y Cía',
      tipo: 'Molino',
      cultivos: ['Arroz', 'Sorgo'],
      direccion: 'Calle 18 #8-45, Espinal',
      telefono: '(8) 248-3100',
      requisitos: ['Arroz paddy seco', 'Humedad 12-14%', 'Grano entero'],
      precioReferencia: '$90,000 / bulto (arroz)'
    },
    {
      nombre: 'Acopio Don Pedro',
      tipo: 'Punto de Acopio',
      cultivos: ['Maíz', 'Soya', 'Sorgo'],
      direccion: 'Vereda Chicoral, Espinal',
      telefono: '312-456-7890',
      requisitos: ['Grano seco', 'Limpio de impurezas', 'Mínimo 10 bultos'],
      precioReferencia: 'Precio del día'
    }
  ],
  'líbano': [
    {
      nombre: 'Cooperativa de Caficultores del Líbano',
      tipo: 'Cooperativa',
      cultivos: ['Café'],
      direccion: 'Carrera 6 #7-32, Líbano',
      telefono: '(8) 255-2100',
      requisitos: ['Café pergamino seco', 'Humedad máx 12%', 'Factor de rendimiento 90+'],
      precioReferencia: 'Según precio FNC del día'
    },
    {
      nombre: 'Comercializadora Fruver Líbano',
      tipo: 'Comercializadora',
      cultivos: ['Cítricos', 'Aguacate', 'Plátano'],
      direccion: 'Calle 8 #5-20, Líbano',
      telefono: '315-234-5678',
      requisitos: ['Fruta en buen estado', 'Calibre uniforme'],
      precioReferencia: 'Negociable'
    }
  ],
  'default': [
    {
      nombre: 'Federación Nacional de Cafeteros',
      tipo: 'Cooperativa',
      cultivos: ['Café'],
      direccion: 'Consultar punto de compra local',
      telefono: 'Línea nacional 018000-93-8200',
      requisitos: ['Café pergamino seco', 'Humedad 10-12%', 'Calidad estándar'],
      precioReferencia: 'Precio nacional FNC'
    },
    {
      nombre: 'Plaza de Mercado Municipal',
      tipo: 'Plaza de Mercado',
      cultivos: ['Plátano', 'Yuca', 'Frijol', 'Maíz'],
      direccion: 'Centro del municipio',
      telefono: 'Consultar alcaldía',
      requisitos: ['Producto fresco', 'Buena presentación'],
      precioReferencia: 'Variable según temporada'
    }
  ]
};

export function DirectorioComercializacion({ municipio, cultivo }: DirectorioComercializacionProps) {
  const compradores = compradoresPorMunicipio[municipio.toLowerCase()] || compradoresPorMunicipio['default'];
  
  // Filtrar compradores que compren el cultivo seleccionado
  const compradoresRelevantes = compradores.filter(comprador => 
    comprador.cultivos.some(c => c.toLowerCase().includes(cultivo.toLowerCase()))
  );

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'Cooperativa': return 'bg-blue-100 text-blue-700';
      case 'Molino': return 'bg-purple-100 text-purple-700';
      case 'Plaza de Mercado': return 'bg-green-100 text-green-700';
      case 'Comercializadora': return 'bg-orange-100 text-orange-700';
      case 'Punto de Acopio': return 'bg-teal-100 text-teal-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-[#90BA04]/10 rounded-lg">
            <Store className="w-6 h-6 text-[#90BA04]" />
          </div>
          <div>
            <h3 className="text-[#003B02]">Dónde Vender {cultivo} en {municipio}</h3>
            <p className="text-sm text-gray-600">Directorio de compradores y puntos de comercialización</p>
          </div>
        </div>

        {compradoresRelevantes.length > 0 ? (
          <div className="space-y-4">
            {compradoresRelevantes.map((comprador, index) => (
              <div key={index} className="p-5 border-2 rounded-lg hover:border-[#90BA04] hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-[#003B02]">{comprador.nombre}</h4>
                      <Badge className={getTipoColor(comprador.tipo)}>
                        {comprador.tipo}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{comprador.direccion}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{comprador.telefono}</span>
                      </div>
                    </div>
                  </div>

                  {comprador.precioReferencia && (
                    <div className="text-right">
                      <div className="text-xs text-gray-500 mb-1">Precio de Referencia</div>
                      <div className="text-lg text-[#90BA04]">{comprador.precioReferencia}</div>
                    </div>
                  )}
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm mb-2">
                    <span className="text-gray-600">Cultivos que compran:</span>{' '}
                    {comprador.cultivos.map((c, i) => (
                      <Badge key={i} variant="outline" className="ml-1">
                        {c}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <div className="text-sm text-gray-700 mb-1">
                    <strong>Requisitos de Calidad:</strong>
                  </div>
                  {comprador.requisitos.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-gray-600 ml-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Store className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No se encontraron compradores específicos para {cultivo} en {municipio}.</p>
            <p className="text-sm text-gray-400 mt-2">Consulte en la plaza de mercado municipal o con su asistente técnico.</p>
          </div>
        )}

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-900">
              <strong>Consejo:</strong> Siempre confirme precios y requisitos antes de llevar su producto. Los precios varían diariamente según la oferta y demanda del mercado.
            </div>
          </div>
        </div>
      </Card>

      {/* Tips adicionales */}
      <Card className="p-6 bg-gradient-to-r from-[#90BA04]/10 to-[#F7D807]/10">
        <h4 className="text-[#003B02] mb-3">💡 Tips para Vender Mejor</h4>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-[#90BA04]">✓</span>
            <span><strong>Coseche en el momento óptimo</strong> - El producto en su punto de madurez alcanza mejor precio</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#90BA04]">✓</span>
            <span><strong>Clasifique su producto</strong> - Separe por tamaños y calidades</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#90BA04]">✓</span>
            <span><strong>Compare precios</strong> - Consulte varios compradores antes de decidir</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#90BA04]">✓</span>
            <span><strong>Mantenga registros</strong> - Anote precios y fechas para planificar futuras siembras</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#90BA04]">✓</span>
            <span><strong>Considere asociarse</strong> - Las cooperativas suelen ofrecer mejores condiciones</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
