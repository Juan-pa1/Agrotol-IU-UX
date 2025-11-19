import { useRef, useState } from 'react';
import { Sitemap } from '../graphics/Sitemap';
import { FlowDiagram } from '../graphics/FlowDiagram';
import { ComponentDiagram } from '../graphics/ComponentDiagram';
import { Download, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { toast } from 'sonner@2.0.3';

export function GraficosPage() {
  const sitemapRef = useRef<HTMLDivElement>(null);
  const flowDiagramRef = useRef<HTMLDivElement>(null);
  const componentDiagramRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const captureElement = async (element: HTMLElement) => {
    // Función para convertir cualquier color a RGB
    const toRgb = (color: string): string => {
      if (!color || color === 'transparent' || color === 'none' || color === '') {
        return 'transparent';
      }
      
      // Si ya es RGB, devolverlo
      if (color.startsWith('rgb')) {
        return color;
      }
      
      // Si es hex, convertir a RGB
      if (color.startsWith('#')) {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `rgb(${r}, ${g}, ${b})`;
      }
      
      // Para cualquier otro formato, usar canvas para convertir
      try {
        const ctx = document.createElement('canvas').getContext('2d');
        if (ctx) {
          ctx.fillStyle = color;
          const computed = ctx.fillStyle;
          
          // Convertir hex a RGB si es necesario
          if (computed.startsWith('#')) {
            const hex = computed.replace('#', '');
            const r = parseInt(hex.substring(0, 2), 16);
            const g = parseInt(hex.substring(2, 4), 16);
            const b = parseInt(hex.substring(4, 6), 16);
            return `rgb(${r}, ${g}, ${b})`;
          }
          
          return computed.startsWith('rgb') ? computed : 'rgb(0, 0, 0)';
        }
      } catch (e) {
        // Fallback
      }
      
      return 'rgb(0, 0, 0)';
    };

    // Clonar profundamente el elemento
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Función para aplicar estilos inline de forma recursiva
    const applyInlineStyles = (original: Element, cloned: Element) => {
      if (!(original instanceof HTMLElement) || !(cloned instanceof HTMLElement)) {
        return;
      }

      const computed = window.getComputedStyle(original);
      
      // Propiedades importantes de estilo
      const styleProps = [
        'display', 'position', 'top', 'left', 'right', 'bottom',
        'width', 'height', 'maxWidth', 'maxHeight', 'minWidth', 'minHeight',
        'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
        'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
        'border', 'borderWidth', 'borderStyle', 'borderRadius',
        'fontSize', 'fontFamily', 'fontWeight', 'lineHeight', 'textAlign',
        'opacity', 'transform', 'boxShadow', 'flexDirection', 'alignItems',
        'justifyContent', 'gap', 'gridTemplateColumns', 'gridTemplateRows'
      ];
      
      // Propiedades de color que necesitan conversión
      const colorProps = [
        'color', 'backgroundColor', 
        'borderColor', 'borderTopColor', 'borderRightColor', 
        'borderBottomColor', 'borderLeftColor',
        'outlineColor', 'fill', 'stroke'
      ];
      
      // Aplicar estilos normales
      styleProps.forEach(prop => {
        const value = computed.getPropertyValue(prop.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`));
        if (value && value !== 'none' && value !== 'auto') {
          cloned.style.setProperty(prop.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`), value);
        }
      });
      
      // Aplicar colores convertidos a RGB
      colorProps.forEach(prop => {
        const value = computed.getPropertyValue(prop.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`));
        if (value && value !== 'none' && value !== '') {
          const rgbValue = toRgb(value);
          cloned.style.setProperty(prop.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`), rgbValue);
        }
      });
      
      // Eliminar todas las clases para evitar que Tailwind aplique colores oklch/oklab
      cloned.className = '';
      
      // Procesar hijos recursivamente
      const originalChildren = Array.from(original.children);
      const clonedChildren = Array.from(cloned.children);
      
      originalChildren.forEach((originalChild, index) => {
        if (clonedChildren[index]) {
          applyInlineStyles(originalChild, clonedChildren[index]);
        }
      });
    };
    
    // Aplicar todos los estilos inline
    applyInlineStyles(element, clone);
    
    // Añadir al DOM temporalmente
    clone.style.position = 'absolute';
    clone.style.left = '-99999px';
    clone.style.top = '0';
    document.body.appendChild(clone);
    
    try {
      // Esperar a que se renderice
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Capturar con html2canvas
      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        foreignObjectRendering: false,
        imageTimeout: 0,
        removeContainer: true
      });
      
      return canvas;
    } finally {
      // Limpiar
      document.body.removeChild(clone);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      setIsGenerating(true);
      toast.info('Generando PDF... Esto puede tomar unos segundos');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 10;
      const contentWidth = pageWidth - (2 * margin);

      // Cover Page
      pdf.setFillColor(0, 59, 2);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      
      pdf.setTextColor(247, 216, 7);
      pdf.setFontSize(40);
      pdf.text('AGROTOL', pageWidth / 2, 80, { align: 'center' });
      
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(20);
      pdf.text('Gráficos y Diagramas', pageWidth / 2, 100, { align: 'center' });
      
      pdf.setFontSize(12);
      pdf.text('Arquitectura del Sitio Web', pageWidth / 2, 120, { align: 'center' });
      
      pdf.setFontSize(10);
      const date = new Date().toLocaleDateString('es-ES', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      pdf.text(date, pageWidth / 2, pageHeight - 20, { align: 'center' });

      // Sitemap
      if (sitemapRef.current) {
        pdf.addPage();
        pdf.setTextColor(0, 59, 2);
        pdf.setFontSize(18);
        pdf.text('Mapa del Sitio', margin, 20);
        
        const canvas = await captureElement(sitemapRef.current);
        
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = contentWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        let yPosition = 30;
        let remainingHeight = imgHeight;
        let sourceY = 0;
        
        while (remainingHeight > 0) {
          const availableHeight = pageHeight - yPosition - margin;
          const heightToAdd = Math.min(remainingHeight, availableHeight);
          
          pdf.addImage(
            imgData,
            'PNG',
            margin,
            yPosition,
            imgWidth,
            heightToAdd,
            undefined,
            'FAST',
            0,
            sourceY
          );
          
          remainingHeight -= heightToAdd;
          sourceY += heightToAdd;
          
          if (remainingHeight > 0) {
            pdf.addPage();
            yPosition = margin;
          }
        }
      }

      // Flow Diagram
      if (flowDiagramRef.current) {
        pdf.addPage();
        pdf.setTextColor(0, 59, 2);
        pdf.setFontSize(18);
        pdf.text('Diagrama de Flujo de Navegación', margin, 20);
        
        const canvas = await captureElement(flowDiagramRef.current);
        
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = contentWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        let yPosition = 30;
        let remainingHeight = imgHeight;
        let sourceY = 0;
        
        while (remainingHeight > 0) {
          const availableHeight = pageHeight - yPosition - margin;
          const heightToAdd = Math.min(remainingHeight, availableHeight);
          
          pdf.addImage(
            imgData,
            'PNG',
            margin,
            yPosition,
            imgWidth,
            heightToAdd,
            undefined,
            'FAST',
            0,
            sourceY
          );
          
          remainingHeight -= heightToAdd;
          sourceY += heightToAdd;
          
          if (remainingHeight > 0) {
            pdf.addPage();
            yPosition = margin;
          }
        }
      }

      // Component Diagram
      if (componentDiagramRef.current) {
        pdf.addPage();
        pdf.setTextColor(0, 59, 2);
        pdf.setFontSize(18);
        pdf.text('Arquitectura de Componentes', margin, 20);
        
        const canvas = await captureElement(componentDiagramRef.current);
        
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = contentWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        let yPosition = 30;
        let remainingHeight = imgHeight;
        let sourceY = 0;
        
        while (remainingHeight > 0) {
          const availableHeight = pageHeight - yPosition - margin;
          const heightToAdd = Math.min(remainingHeight, availableHeight);
          
          pdf.addImage(
            imgData,
            'PNG',
            margin,
            yPosition,
            imgWidth,
            heightToAdd,
            undefined,
            'FAST',
            0,
            sourceY
          );
          
          remainingHeight -= heightToAdd;
          sourceY += heightToAdd;
          
          if (remainingHeight > 0) {
            pdf.addPage();
            yPosition = margin;
          }
        }
      }

      // Save PDF
      pdf.save('AGROTOL-Graficos-Diagramas.pdf');
      toast.success('¡PDF descargado exitosamente!');
      
    } catch (error) {
      console.error('Error al generar PDF:', error);
      toast.error('Error al generar el PDF. Por favor, inténtalo de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="pt-20 bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/95 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block bg-[#F7D807] text-[#003B02] px-4 py-2 rounded-full mb-6">
              Arquitectura del Sitio
            </div>
            <h1 className="text-4xl md:text-6xl text-white mb-4">
              Gráficos y Diagramas
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Visualización de la estructura y flujo de navegación de AGROTOL
            </p>
          </div>
        </div>
      </div>

      {/* Sitemap */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#003B02] mb-4">
              Mapa del Sitio
            </h2>
            <p className="text-lg text-gray-600">
              Estructura jerárquica de todas las páginas
            </p>
          </div>
          <div ref={sitemapRef}>
            <Sitemap />
          </div>
        </div>
      </section>

      {/* Flow Diagram */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#003B02] mb-4">
              Diagrama de Flujo de Navegación
            </h2>
            <p className="text-lg text-gray-600">
              Recorrido del usuario a través de la aplicación
            </p>
          </div>
          <div ref={flowDiagramRef}>
            <FlowDiagram />
          </div>
        </div>
      </section>

      {/* Component Diagram */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#003B02] mb-4">
              Arquitectura de Componentes
            </h2>
            <p className="text-lg text-gray-600">
              Estructura de componentes React
            </p>
          </div>
          <div ref={componentDiagramRef}>
            <ComponentDiagram />
          </div>
        </div>
      </section>

      {/* Download Button */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/95 rounded-2xl p-12 text-center">
            <h3 className="text-3xl text-white mb-4">
              Descarga Todos los Gráficos
            </h3>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Obtén un documento PDF completo con el sitemap, diagramas de flujo y arquitectura de componentes
            </p>
            <button
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="inline-flex items-center gap-3 bg-[#F7D807] text-[#003B02] px-8 py-4 rounded-lg hover:bg-[#F7D807]/90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" strokeWidth={2} />
                  <span>Generando PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-6 h-6" strokeWidth={2} />
                  <span>Descargar PDF Completo</span>
                </>
              )}
            </button>
            <p className="text-white/60 text-sm mt-4">
              El archivo incluye portada y todos los diagramas en alta calidad
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
