import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { PageType } from '../App';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavigation = (page: PageType) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = {
    producto: [
      { name: 'Características', page: 'funcionamiento' as PageType },
      { name: 'Para Agricultores', page: 'para-quien' as PageType },
      { name: 'Para Agrónomos', page: 'para-quien' as PageType }
    ],
    empresa: [
      { name: 'Sobre Nosotros', page: 'inicio' as PageType },
      { name: 'Blog', page: null },
      { name: 'Soporte', page: null }
    ],
    legal: [
      { name: 'Privacidad', page: null },
      { name: 'Términos', page: null },
      { name: 'Cookies', page: null }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#003B02] to-[#003B02]/95 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <button 
              onClick={() => handleNavigation('inicio')}
              className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity"
            >
              <Logo size="lg" showText={true} textColor="text-white" />
            </button>
            <p className="text-white/70 mb-4 leading-relaxed">
              Transformamos el clima en decisiones para tu cultivo.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-white/10 rounded-lg hover:bg-[#F7D807] hover:text-[#003B02] transition-all"
                >
                  <social.icon className="w-5 h-5" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {/* Producto */}
          <div>
            <h3 className="mb-4">Producto</h3>
            <ul className="space-y-2">
              {links.producto.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => link.page && handleNavigation(link.page)}
                    className="text-white/70 hover:text-[#F7D807] transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="mb-4">Empresa</h3>
            <ul className="space-y-2">
              {links.empresa.map((link, index) => (
                <li key={index}>
                  {link.page ? (
                    <button
                      onClick={() => handleNavigation(link.page!)}
                      className="text-white/70 hover:text-[#F7D807] transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href="#"
                      className="text-white/70 hover:text-[#F7D807] transition-colors"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="mailto:contacto@agrotol.com"
                  className="flex items-center gap-2 text-white/70 hover:text-[#F7D807] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>contacto@agrotol.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+573209255542"
                  className="flex items-center gap-2 text-white/70 hover:text-[#F7D807] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>320 925 5542</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © {currentYear} AGROTOL. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              {links.legal.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-white/60 hover:text-[#F7D807] text-sm transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}