import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PageType } from '../App';
import { Logo } from './Logo';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (page: PageType) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuItems = [
    { label: 'Inicio', page: 'inicio' as PageType },
    { label: 'Funcionamiento', page: 'funcionamiento' as PageType },
    { label: 'Para Quién', page: 'para-quien' as PageType }
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-lg py-3' 
          : 'bg-gradient-to-r from-[#003B02]/95 to-[#003B02]/90 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => handleNavigation('inicio')}
            className="flex items-center gap-3 group hover:opacity-90 transition-opacity"
          >
            <Logo 
              size="md" 
              showText={true} 
              textColor={isScrolled ? 'text-[#003B02]' : 'text-white'}
            />
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigation(item.page)}
                className={`transition-colors hover:opacity-80 ${
                  currentPage === item.page 
                    ? isScrolled 
                      ? 'text-[#90BA04]' 
                      : 'text-[#F7D807]'
                    : isScrolled 
                      ? 'text-[#003B02]' 
                      : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => handleNavigation('contacto')}
              className="bg-[#90BA04] text-white px-6 py-2 rounded-lg hover:bg-[#90BA04]/90 transition-all"
            >
              Empezar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isScrolled ? 'text-[#003B02]' : 'text-white'}`}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {menuItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigation(item.page)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === item.page
                    ? 'bg-[#90BA04] text-white'
                    : isScrolled 
                      ? 'text-[#003B02] hover:bg-gray-100' 
                      : 'text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => handleNavigation('contacto')}
              className="w-full bg-[#90BA04] text-white px-6 py-2 rounded-lg hover:bg-[#90BA04]/90 transition-all"
            >
              Empezar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}