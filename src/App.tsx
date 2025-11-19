import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/pages/HomePage';
import { FuncionamientoPage } from './components/pages/FuncionamientoPage';
import { ParaQuienPage } from './components/pages/ParaQuienPage';
import { ContactoPage } from './components/pages/ContactoPage';
import { TodoPage } from './components/pages/TodoPage';
import { GraficosPage } from './components/pages/GraficosPage';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { AIChat } from './components/AIChat';
import { AccessibilityControls } from './components/AccessibilityControls';

export type PageType = 'inicio' | 'funcionamiento' | 'para-quien' | 'contacto' | 'todo' | 'graficos';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('inicio');

  const renderPage = () => {
    switch (currentPage) {
      case 'inicio':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'funcionamiento':
        return <FuncionamientoPage />;
      case 'para-quien':
        return <ParaQuienPage />;
      case 'contacto':
        return <ContactoPage />;
      case 'todo':
        return <TodoPage />;
      case 'graficos':
        return <GraficosPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <AccessibilityControls />
      <div className="pt-10">
        {renderPage()}
      </div>
      <Footer onNavigate={setCurrentPage} />
      <AIChat />
      <Toaster />
    </div>
  );
}