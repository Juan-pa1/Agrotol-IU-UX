import { Volume2 } from 'lucide-react';
import { useState } from 'react';

interface SpeakButtonProps {
  text: string;
  className?: string;
}

export function SpeakButton({ text, className = '' }: SpeakButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = () => {
    // Cancelar cualquier lectura en curso
    window.speechSynthesis.cancel();

    // Crear nueva lectura
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9; // Velocidad de lectura
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <button
      onClick={isSpeaking ? stopSpeaking : speak}
      className={`p-2 rounded-lg transition-all hover:scale-110 ${
        isSpeaking 
          ? 'bg-[#90BA04] text-white animate-pulse' 
          : 'bg-gray-100 hover:bg-[#90BA04] hover:text-white text-gray-600'
      } ${className}`}
      aria-label={isSpeaking ? 'Detener lectura' : 'Leer en voz alta'}
      title={isSpeaking ? 'Detener lectura' : 'Escuchar precio'}
    >
      <Volume2 className="w-4 h-4" />
    </button>
  );
}
