import { useState } from 'react';
import { TreePine } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({ src, alt, className = '', loading = 'lazy' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-800 via-neutral-900 to-green-950 text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <TreePine className="w-10 h-10 text-green-500 mb-3 opacity-90" strokeWidth={1.5} />
        <p className="text-sm font-medium text-neutral-200 max-w-xs">{alt}</p>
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
