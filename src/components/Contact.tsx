import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    userType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('¡Gracias por tu interés! Nos pondremos en contacto pronto.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      userType: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'agrotol@gmail.com',
      link: 'mailto:agrotol@gmail.com'
    },
    {
      icon: Phone,
      title: 'Teléfono',
      value: '320 925 5542',
      link: 'tel:+573209255542'
    },
    {
      icon: MapPin,
      title: 'Ubicación',
      value: 'Disponible en toda la región',
      link: null
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#003B02]/10 text-[#003B02] px-4 py-2 rounded-full mb-6">
            Contáctanos
          </div>
          <h2 className="text-4xl md:text-5xl text-[#003B02] mb-4">
            Comienza a Transformar tu Agricultura
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Déjanos tus datos y te mostraremos cómo AGROTOL puede ayudarte
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border-2 border-gray-100">
            <h3 className="text-2xl text-[#003B02] mb-6">
              Solicita Más Información
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[#003B02] mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#90BA04] focus:ring-2 focus:ring-[#90BA04]/20 outline-none transition-all"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[#003B02] mb-2">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#90BA04] focus:ring-2 focus:ring-[#90BA04]/20 outline-none transition-all"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-[#003B02] mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#90BA04] focus:ring-2 focus:ring-[#90BA04]/20 outline-none transition-all"
                  placeholder="+52 xxx xxx xxxx"
                />
              </div>

              <div>
                <label htmlFor="userType" className="block text-[#003B02] mb-2">
                  Soy... *
                </label>
                <select
                  id="userType"
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#90BA04] focus:ring-2 focus:ring-[#90BA04]/20 outline-none transition-all"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="agricultor">Agricultor</option>
                  <option value="agronomo">Agrónomo</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[#003B02] mb-2">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#90BA04] focus:ring-2 focus:ring-[#90BA04]/20 outline-none transition-all resize-none"
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#90BA04] text-white px-8 py-4 rounded-lg hover:bg-[#90BA04]/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Enviar Solicitud
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/95 p-8 rounded-2xl text-white mb-8">
              <h3 className="text-2xl mb-6">
                Información de Contacto
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 bg-[#F7D807] rounded-lg">
                      <info.icon className="w-6 h-6 text-[#003B02]" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm mb-1">{info.title}</p>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-white hover:text-[#F7D807] transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#F7D807] to-[#F7D807]/90 p-8 rounded-2xl">
              <h3 className="text-2xl text-[#003B02] mb-4">
                ¿Por qué elegirnos?
              </h3>
              <ul className="space-y-3 text-[#003B02]">
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Tecnología simple y fácil de usar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Datos precisos y confiables 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Soporte dedicado en tu idioma</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Inversión que protege tu producción</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
