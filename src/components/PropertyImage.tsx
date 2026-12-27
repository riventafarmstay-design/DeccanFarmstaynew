import {useState} from 'react';
import {Trees} from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function PropertyImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel = 'DeccanFarmstay',
}: PropertyImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F1EEE9] text-[#8C6D3F] p-6 text-center ${className}`}
      >
        <Trees className="w-8 h-8 mb-2 opacity-80" strokeWidth={1.5} />
        <span className="font-serif text-lg tracking-wide text-[#1A1A1A]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
