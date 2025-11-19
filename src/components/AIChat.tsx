import { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: '¡Hola! Soy el asistente virtual de AGROTOL. ¿En qué puedo ayudarte hoy?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  // Respuestas automáticas del bot
  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('hola') || msg.includes('buenos') || msg.includes('buenas')) {
      return '¡Hola! ¿Cómo puedo ayudarte con AGROTOL? Puedo responder preguntas sobre clima, plagas, cultivos, calculadoras y más.';
    }
    
    if (msg.includes('cómo') && (msg.includes('funciona') || msg.includes('usar'))) {
      return 'AGROTOL es muy fácil de usar:\n\n1️⃣ Ve a "Funcionamiento"\n2️⃣ Selecciona tu municipio del Tolima\n3️⃣ Elige tu cultivo\n4️⃣ Accede a clima, precios, plagas, calculadoras y más\n\n¿Tienes alguna pregunta específica?';
    }
    
    if (msg.includes('precio') || msg.includes('costo') || msg.includes('cuánto')) {
      return 'La información básica de AGROTOL es gratuita para todos los agricultores del Tolima. Incluye datos de clima, alertas de plagas, precios de mercado y calculadoras. Para más información, contacta al 320 925 5542.';
    }
    
    if (msg.includes('municipio')) {
      return 'AGROTOL cubre los 47 municipios del Tolima, incluyendo Ibagué, Espinal, Líbano, Chaparral, Honda, y muchos más. Selecciona tu municipio en el Centro de Consulta Regional.';
    }
    
    if (msg.includes('cultivo')) {
      return 'Tenemos información para múltiples cultivos: Arroz, Café, Maíz, Plátano, Yuca, Cítricos, Aguacate, Cacao, Frijol, Sorgo y más. Cada uno con datos específicos de plagas, fertilización y calendario.';
    }
    
    if (msg.includes('plaga') || msg.includes('enfermedad') || msg.includes('broca') || msg.includes('roya')) {
      return 'En la sección de "Sanidad Vegetal" encontrarás:\n✅ Alertas fitosanitarias de tu municipio\n✅ Fichas técnicas de plagas\n✅ Métodos de control químico, biológico y cultural\n✅ Recomendaciones del ICA';
    }
    
    if (msg.includes('calculadora') || msg.includes('calcular')) {
      return 'Tenemos 3 calculadoras útiles:\n📊 Fertilización (calcula bultos necesarios)\n🌱 Densidad de siembra (plantas por hectárea)\n💰 Rentabilidad (costos vs ganancia)\n\nEncuéntralas en el dashboard de tu cultivo.';
    }
    
    if (msg.includes('vender') || msg.includes('comprador') || msg.includes('dónde')) {
      return 'En "Directorio de Comercialización" encontrarás:\n🏪 Cooperativas\n🏭 Molinos\n🛒 Plazas de mercado\n📞 Teléfonos y direcciones\n💵 Precios de referencia';
    }
    
    if (msg.includes('trámite') || msg.includes('ica') || msg.includes('subsidio')) {
      return 'En "Trámites y Apoyos" puedes consultar:\n📋 Registro de predio ICA\n📄 Guías de movilización\n💵 Subsidios de Finagro\n📅 Eventos y capacitaciones\n\nToda la información oficial en un solo lugar.';
    }
    
    if (msg.includes('contacto') || msg.includes('teléfono') || msg.includes('correo')) {
      return 'Puedes contactarnos:\n📧 Email: contacto@agrotol.com\n📱 WhatsApp: 320 925 5542\n\n¡Estamos para ayudarte!';
    }
    
    if (msg.includes('gracias')) {
      return '¡Con mucho gusto! Si tienes más preguntas, aquí estoy. 🌱';
    }
    
    // Respuesta por defecto
    return 'Gracias por tu pregunta. Puedo ayudarte con:\n\n🌤️ Clima y pronósticos\n🐛 Plagas y enfermedades\n🧮 Calculadoras agrícolas\n🏪 Dónde vender\n📋 Trámites del ICA\n\n¿Sobre qué tema necesitas información?';
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);

    // Simular respuesta del bot después de un breve delay
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Botón flotante */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 z-50 w-16 h-16 bg-[#90BA04] hover:bg-[#90BA04]/90 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 group"
          aria-label="Abrir chat de ayuda"
        >
          <MessageCircle className="w-8 h-8" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
        </button>
      )}

      {/* Ventana de chat */}
      {isOpen && (
        <Card className="fixed bottom-6 left-6 z-50 w-full max-w-96 h-[600px] max-h-[80vh] shadow-2xl flex flex-col overflow-hidden md:w-96 mx-4 md:mx-0">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#003B02] to-[#005803] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#90BA04] rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm">Asistente AGROTOL</h3>
                <p className="text-xs opacity-80">Siempre disponible</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${
                  message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === 'user'
                      ? 'bg-[#90BA04]'
                      : 'bg-[#003B02]'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <User className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    message.sender === 'user'
                      ? 'bg-[#90BA04] text-white'
                      : 'bg-white border border-gray-200 text-gray-800'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === 'user'
                        ? 'text-white/70'
                        : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('es-CO', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe tu pregunta..."
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                className="bg-[#90BA04] hover:bg-[#90BA04]/90 px-4"
                disabled={!inputMessage.trim()}
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              💡 Pregunta sobre clima, plagas, cultivos o trámites
            </p>
          </div>
        </Card>
      )}
    </>
  );
}