import agrotolLogo from 'figma:asset/1fbaff2fc41835f8a662eacc68229c41832b336f.png';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
  textColor?: string;
}

export function Logo({ size = 'md', className = '', showText = false, textColor = 'text-[#003B02]' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-20',
    xl: 'h-32'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl'
  };

  if (showText) {
    return (
      <div className="flex items-center gap-3">
        <img 
          src={agrotolLogo} 
          alt="AGROTOL - Empresas Colibrí" 
          className={`w-auto ${sizeClasses[size]} ${className}`}
        />
        <span className={`${textSizeClasses[size]} ${textColor} tracking-tight`}>
          AGROTOL
        </span>
      </div>
    );
  }

  return (
    <img 
      src={agrotolLogo} 
      alt="AGROTOL - Empresas Colibrí" 
      className={`w-auto ${sizeClasses[size]} ${className}`}
    />
  );
}
