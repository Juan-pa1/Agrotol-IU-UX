import { Card } from '../ui/card';
import { FileText, Calendar, DollarSign, Award, ExternalLink, CheckCircle } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface TramitesApoyosProps {
  municipio: string;
}

export function TramitesApoyos({ municipio }: TramitesApoyosProps) {
  const tramitesICA = [
    {
      titulo: 'Registro de Predio',
      descripcion: 'Obligatorio para productores agropecuarios. Permite movilizar productos y acceder a subsidios.',
      pasos: [
        'Diligenciar formulario de solicitud',
        'Adjuntar cédula del propietario',
        'Certificado de tradición y libertad del predio',
        'Presentar en oficina ICA del municipio'
      ],
      costo: 'Gratuito',
      tiempo: '5-10 días hábiles',
      enlace: 'https://www.ica.gov.co'
    },
    {
      titulo: 'Guía de Movilización',
      descripcion: 'Documento para transportar productos agropecuarios dentro del territorio nacional.',
      pasos: [
        'Tener predio registrado en el ICA',
        'Solicitar guía en oficina ICA o en línea',
        'Indicar origen, destino y cantidad del producto',
        'Presentar documento de identidad'
      ],
      costo: 'Gratuito',
      tiempo: 'Inmediato',
      enlace: 'https://www.ica.gov.co'
    },
    {
      titulo: 'Registro como Productor de Café',
      descripcion: 'Certificación para acceder a programas de la Federación Nacional de Cafeteros.',
      pasos: [
        'Acercarse al Comité de Cafeteros local',
        'Presentar cédula y certificado del predio',
        'Verificación del cultivo',
        'Obtención de cédula cafetera'
      ],
      costo: 'Gratuito',
      tiempo: '1-2 semanas',
      enlace: 'https://www.federaciondecafeteros.org'
    }
  ];

  const subsidios = [
    {
      titulo: 'Incentivo a la Capitalización Rural (ICR)',
      entidad: 'Finagro',
      descripcion: 'Subsidio hasta del 40% para inversiones en proyectos productivos agropecuarios.',
      beneficiarios: 'Pequeños y medianos productores',
      monto: 'Hasta 40% del valor del proyecto',
      fechas: 'Convocatorias periódicas durante el año',
      requisitos: ['Proyecto productivo viable', 'Predio registrado', 'No tener deudas con Finagro'],
      estado: 'Abierta'
    },
    {
      titulo: 'Fondo Agropecuario de Garantías (FAG)',
      entidad: 'Finagro',
      descripcion: 'Garantía para acceder a créditos agropecuarios sin necesidad de garantías propias.',
      beneficiarios: 'Pequeños productores',
      monto: 'Hasta el 80% del crédito',
      fechas: 'Permanente',
      requisitos: ['Proyecto agropecuario', 'Capacidad de pago', 'Sin historial crediticio negativo'],
      estado: 'Permanente'
    },
    {
      titulo: 'Líneas Especiales de Crédito (LEC)',
      entidad: 'Finagro / Banco Agrario',
      descripcion: 'Créditos con tasas preferenciales para capital de trabajo y pequeñas inversiones.',
      beneficiarios: 'Pequeños productores',
      monto: 'Hasta $50 millones',
      fechas: 'Permanente',
      requisitos: ['Ser productor agropecuario', 'Proyecto viable', 'Garantías (puede usar FAG)'],
      estado: 'Permanente'
    },
    {
      titulo: 'Apoyo al Almacenamiento (CER)',
      entidad: 'Bolsa Mercantil de Colombia',
      descripcion: 'Certificados de depósito para financiar almacenamiento y evitar vender en épocas de precios bajos.',
      beneficiarios: 'Productores con productos almacenables',
      monto: 'Según valor del producto',
      fechas: 'Permanente',
      requisitos: ['Producto en almacén certificado', 'Documentación del producto'],
      estado: 'Permanente'
    }
  ];

  const eventos = [
    {
      titulo: 'Jornada de Vacunación - Fiebre Aftosa',
      fecha: '1-15 de Diciembre 2025',
      lugar: `Puestos de vacunación en ${municipio}`,
      descripcion: 'Vacunación gratuita para bovinos y bufalinos. Obligatoria.',
      tipo: 'Sanitario'
    },
    {
      titulo: 'Capacitación: Manejo Integrado de Plagas',
      fecha: '20 de Noviembre 2025',
      lugar: `Casa Campesina - ${municipio}`,
      descripcion: 'Taller gratuito sobre control de plagas sin uso excesivo de químicos.',
      tipo: 'Capacitación'
    },
    {
      titulo: 'Feria Agrícola del Tolima',
      fecha: '5-8 de Diciembre 2025',
      lugar: 'Ibagué - Parque de Exposiciones',
      descripcion: 'Feria de maquinaria, insumos y comercialización de productos.',
      tipo: 'Comercial'
    }
  ];

  const getEstadoBadge = (estado: string) => {
    if (estado === 'Abierta') return <Badge className="bg-green-100 text-green-700">🟢 Abierta</Badge>;
    if (estado === 'Permanente') return <Badge className="bg-blue-100 text-blue-700">🔵 Permanente</Badge>;
    return <Badge className="bg-gray-100 text-gray-700">{estado}</Badge>;
  };

  const getTipoEventoBadge = (tipo: string) => {
    switch (tipo) {
      case 'Sanitario': return <Badge className="bg-red-100 text-red-700">Sanitario</Badge>;
      case 'Capacitación': return <Badge className="bg-blue-100 text-blue-700">Capacitación</Badge>;
      case 'Comercial': return <Badge className="bg-green-100 text-green-700">Comercial</Badge>;
      default: return <Badge>{tipo}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-[#90BA04]/10 rounded-lg">
            <FileText className="w-6 h-6 text-[#90BA04]" />
          </div>
          <div>
            <h3 className="text-[#003B02]">Trámites y Apoyos para {municipio}</h3>
            <p className="text-sm text-gray-600">Información sobre registros, subsidios y convocatorias</p>
          </div>
        </div>

        <Tabs defaultValue="tramites" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="tramites">
              <FileText className="w-4 h-4 mr-2" />
              Trámites ICA
            </TabsTrigger>
            <TabsTrigger value="subsidios">
              <DollarSign className="w-4 h-4 mr-2" />
              Subsidios
            </TabsTrigger>
            <TabsTrigger value="eventos">
              <Calendar className="w-4 h-4 mr-2" />
              Eventos
            </TabsTrigger>
          </TabsList>

          {/* Trámites ICA */}
          <TabsContent value="tramites" className="space-y-4">
            {tramitesICA.map((tramite, index) => (
              <Card key={index} className="p-5 border-2 hover:border-[#90BA04] transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h4 className="text-[#003B02]">{tramite.titulo}</h4>
                  <a 
                    href={tramite.enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#90BA04] hover:text-[#003B02] transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-gray-600 text-sm mb-4">{tramite.descripcion}</p>

                <div className="mb-4">
                  <h5 className="text-sm text-[#003B02] mb-2">Pasos a seguir:</h5>
                  <ol className="space-y-2">
                    {tramite.pasos.map((paso, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-[#90BA04] flex-shrink-0">{idx + 1}.</span>
                        <span>{paso}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span><strong>Costo:</strong> {tramite.costo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span><strong>Tiempo:</strong> {tramite.tiempo}</span>
                  </div>
                </div>
              </Card>
            ))}

            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500 mt-4">
              <p className="text-sm text-blue-900">
                <strong>Oficina ICA {municipio}:</strong> Consulte horarios y dirección en <a href="https://www.ica.gov.co" target="_blank" rel="noopener" className="underline">www.ica.gov.co</a> o llame a la línea nacional 01-8000-91-8080
              </p>
            </div>
          </TabsContent>

          {/* Subsidios y Créditos */}
          <TabsContent value="subsidios" className="space-y-4">
            {subsidios.map((subsidio, index) => (
              <Card key={index} className="p-5 border-2 hover:border-[#90BA04] transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <h4 className="text-[#003B02] mb-1">{subsidio.titulo}</h4>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{subsidio.entidad}</span>
                    </div>
                  </div>
                  {getEstadoBadge(subsidio.estado)}
                </div>

                <p className="text-gray-600 text-sm mb-4">{subsidio.descripcion}</p>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="text-xs text-green-700 mb-1">Beneficiarios</div>
                    <div className="text-sm text-green-900">{subsidio.beneficiarios}</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-xs text-blue-700 mb-1">Monto</div>
                    <div className="text-sm text-blue-900">{subsidio.monto}</div>
                  </div>
                </div>

                <div className="mb-3">
                  <h5 className="text-sm text-[#003B02] mb-2">Requisitos principales:</h5>
                  <div className="space-y-1">
                    {subsidio.requisitos.map((req, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-[#90BA04] mt-0.5 flex-shrink-0" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  <strong>Fechas:</strong> {subsidio.fechas}
                </div>
              </Card>
            ))}

            <div className="p-4 bg-amber-50 rounded-lg border-l-4 border-amber-500 mt-4">
              <p className="text-sm text-amber-900">
                <strong>💡 Importante:</strong> Para más información y aplicar, acérquese a las oficinas del Banco Agrario, Finagro o la Secretaría de Agricultura de {municipio}. También puede consultar en <a href="https://www.finagro.com.co" target="_blank" rel="noopener" className="underline">www.finagro.com.co</a>
              </p>
            </div>
          </TabsContent>

          {/* Eventos y Convocatorias */}
          <TabsContent value="eventos" className="space-y-4">
            {eventos.map((evento, index) => (
              <Card key={index} className="p-5 border-2 hover:border-[#90BA04] transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h4 className="text-[#003B02]">{evento.titulo}</h4>
                  {getTipoEventoBadge(evento.tipo)}
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span><strong>Fecha:</strong> {evento.fecha}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-green-600" />
                    <span><strong>Lugar:</strong> {evento.lugar}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm">{evento.descripcion}</p>
              </Card>
            ))}

            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500 mt-4">
              <p className="text-sm text-green-900">
                <strong>📅 Manténgase informado:</strong> Consulte con la Secretaría de Agricultura, UMATA o la alcaldía de {municipio} para conocer más eventos y jornadas en su región.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
