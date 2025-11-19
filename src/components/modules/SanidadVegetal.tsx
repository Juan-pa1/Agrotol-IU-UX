import { useState } from 'react';
import { Card } from '../ui/card';
import { Bug, MapPin, AlertTriangle, Shield, Leaf, ImageIcon } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface SanidadVegetalProps {
  municipio: string;
  cultivo: string;
}

// Datos de alertas fitosanitarias por región
const alertasPorMunicipio: Record<string, Array<{plaga: string, severidad: 'alta' | 'media' | 'baja', reportes: number}>> = {
  'líbano': [
    { plaga: 'Roya del café', severidad: 'alta', reportes: 12 },
    { plaga: 'Broca del café', severidad: 'media', reportes: 8 }
  ],
  'planadas': [
    { plaga: 'Broca del café', severidad: 'alta', reportes: 15 },
    { plaga: 'Minador de la hoja', severidad: 'baja', reportes: 3 }
  ],
  'espinal': [
    { plaga: 'Sogata del arroz', severidad: 'alta', reportes: 10 },
    { plaga: 'Gusano cogollero', severidad: 'media', reportes: 6 }
  ],
  'default': [
    { plaga: 'Monitoreo regular', severidad: 'baja', reportes: 2 }
  ]
};

// Fichas técnicas de plagas por cultivo
const plagasPorCultivo: Record<string, Array<{
  nombre: string;
  nombreCientifico: string;
  sintomas: string[];
  controlQuimico: string;
  controlBiologico: string;
  controlCultural: string;
}>> = {
  'arroz': [
    {
      nombre: 'Sogata (Salta hojas)',
      nombreCientifico: 'Tagosodes orizicolus',
      sintomas: [
        'Hojas con manchas amarillas o anaranjadas',
        'Plantas achaparradas o enanas',
        'Secamiento de hojas desde la punta'
      ],
      controlQuimico: 'Imidacloprid o Thiamethoxam en tratamiento de semilla',
      controlBiologico: 'Hongos entomopatógenos como Metarhizium',
      controlCultural: 'Eliminar socas y malezas hospederas. Rotación de cultivos'
    },
    {
      nombre: 'Gusano cogollero',
      nombreCientifico: 'Spodoptera frugiperda',
      sintomas: [
        'Perforaciones en hojas tiernas',
        'Excremento visible en el cogollo',
        'Daño en el punto de crecimiento'
      ],
      controlQuimico: 'Clorpirifos o Bacillus thuringiensis',
      controlBiologico: 'Avispas parasitoides (Trichogramma)',
      controlCultural: 'Siembras escalonadas. Monitoreo con trampas'
    }
  ],
  'café': [
    {
      nombre: 'Broca del café',
      nombreCientifico: 'Hypothenemus hampei',
      sintomas: [
        'Perforación circular en el fruto',
        'Caída prematura de frutos',
        'Granos dañados internamente'
      ],
      controlQuimico: 'Endosulfan (con precaución, según normativa ICA)',
      controlBiologico: 'Hongo Beauveria bassiana',
      controlCultural: 'Re-re (recolección de frutos residuales). No dejar frutos en el suelo'
    },
    {
      nombre: 'Roya del café',
      nombreCientifico: 'Hemileia vastatrix',
      sintomas: [
        'Manchas amarillas en hojas',
        'Polvo anaranjado en el envés',
        'Defoliación severa'
      ],
      controlQuimico: 'Fungicidas cúpricos o sistémicos (Triazoles)',
      controlBiologico: 'Manejo de sombra adecuado',
      controlCultural: 'Fertilización balanceada. Poda sanitaria. Variedades resistentes'
    }
  ],
  'maíz': [
    {
      nombre: 'Gusano cogollero',
      nombreCientifico: 'Spodoptera frugiperda',
      sintomas: [
        'Raspado y perforaciones en hojas',
        'Daño en el cogollo (forma de "ventana")',
        'Presencia de excremento negro'
      ],
      controlQuimico: 'Clorpirifos, Lufenuron',
      controlBiologico: 'Bacillus thuringiensis. Avispas Trichogramma',
      controlCultural: 'Siembra temprana. Plantas trampa. Eliminación manual de larvas'
    }
  ],
  'default': [
    {
      nombre: 'Monitoreo general',
      nombreCientifico: 'Varios',
      sintomas: ['Revisar regularmente las plantas', 'Observar cambios en color o forma'],
      controlQuimico: 'Consultar con asistencia técnica',
      controlBiologico: 'Fomentar enemigos naturales',
      controlCultural: 'Rotación de cultivos. Manejo integrado de plagas (MIP)'
    }
  ]
};

export function SanidadVegetal({ municipio, cultivo }: SanidadVegetalProps) {
  const [selectedPlaga, setSelectedPlaga] = useState(0);
  
  const alertas = alertasPorMunicipio[municipio.toLowerCase()] || alertasPorMunicipio['default'];
  const plagas = plagasPorCultivo[cultivo.toLowerCase()] || plagasPorCultivo['default'];

  const getSeveridadColor = (severidad: 'alta' | 'media' | 'baja') => {
    switch (severidad) {
      case 'alta': return 'bg-red-100 text-red-700 border-red-300';
      case 'media': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'baja': return 'bg-green-100 text-green-700 border-green-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Mapa de Alertas Fitosanitarias */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-[#003B02]">Alertas Fitosanitarias en {municipio}</h3>
            <p className="text-sm text-gray-600">Reportes de agricultores de la región</p>
          </div>
        </div>

        <div className="space-y-3">
          {alertas.map((alerta, index) => (
            <div key={index} className="p-4 border rounded-lg hover:border-[#90BA04] transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <Bug className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="mb-2">{alerta.plaga}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{alerta.reportes} reportes en la zona</span>
                    </div>
                  </div>
                </div>
                <Badge className={`${getSeveridadColor(alerta.severidad)} border`}>
                  {alerta.severidad === 'alta' ? '🔴' : alerta.severidad === 'media' ? '🟡' : '🟢'} {alerta.severidad.toUpperCase()}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-sm text-blue-900">
            <strong>¿Detectaste una plaga?</strong> Contacta con tu asistente técnico o el ICA para reportarla y ayudar a otros agricultores.
          </p>
        </div>
      </Card>

      {/* Fichas Técnicas de Plagas */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-[#90BA04]/10 rounded-lg">
            <Shield className="w-6 h-6 text-[#90BA04]" />
          </div>
          <div>
            <h3 className="text-[#003B02]">Guía de Plagas y Enfermedades - {cultivo}</h3>
            <p className="text-sm text-gray-600">Identificación y métodos de control</p>
          </div>
        </div>

        <Tabs defaultValue="0" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-6">
            {plagas.map((plaga, index) => (
              <TabsTrigger key={index} value={index.toString()}>
                <Bug className="w-4 h-4 mr-2" />
                {plaga.nombre.split(' ')[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          {plagas.map((plaga, index) => (
            <TabsContent key={index} value={index.toString()} className="space-y-4">
              {/* Header de la plaga */}
              <div className="p-4 bg-gradient-to-r from-[#003B02] to-[#005803] text-white rounded-lg">
                <h4 className="mb-1">{plaga.nombre}</h4>
                <p className="text-sm opacity-90 italic">{plaga.nombreCientifico}</p>
              </div>

              {/* Imagen placeholder */}
              <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
                <ImageIcon className="w-16 h-16 mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 text-sm">Foto de referencia: {plaga.nombre}</p>
                <p className="text-xs text-gray-400 mt-1">Consultar guía ICA para imágenes detalladas</p>
              </div>

              {/* Síntomas */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Leaf className="w-5 h-5 text-orange-600" />
                  <h5 className="text-[#003B02]">Síntomas</h5>
                </div>
                <ul className="space-y-2">
                  {plaga.sintomas.map((sintoma, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-orange-600 mt-1">•</span>
                      <span>{sintoma}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Métodos de Control */}
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                  <h6 className="text-purple-900 mb-2 flex items-center gap-2">
                    <span>🧪</span> Control Químico
                  </h6>
                  <p className="text-sm text-purple-800">{plaga.controlQuimico}</p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <h6 className="text-green-900 mb-2 flex items-center gap-2">
                    <span>🌿</span> Control Biológico
                  </h6>
                  <p className="text-sm text-green-800">{plaga.controlBiologico}</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <h6 className="text-blue-900 mb-2 flex items-center gap-2">
                    <span>👨‍🌾</span> Control Cultural
                  </h6>
                  <p className="text-sm text-blue-800">{plaga.controlCultural}</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-900">
                  <strong>⚠️ Importante:</strong> Siga siempre las recomendaciones del ICA. Use equipo de protección al aplicar productos químicos y respete los tiempos de carencia antes de la cosecha.
                </p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Card>
    </div>
  );
}
