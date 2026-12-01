import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-light-surface-container flex flex-col items-center justify-center p-6 text-center gap-3 border-b border-light-outline-variant/50"
      >
        <BrandMark size={32} />
        <span className="font-headline text-base text-light-on-surface-variant">
          {title ?? 'Obra Arquitectónica'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
