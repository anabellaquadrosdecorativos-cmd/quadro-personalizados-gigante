import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface GalleryImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function GalleryImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: GalleryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#ECEAE4] text-[#57534E] px-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#D6D3CB] bg-[#F8F7F4]">
          <ImageIcon className="h-5 w-5 text-[#57534E]" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-lg text-[#171717]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#57534E]">
          Adicione a imagem em {src}
        </p>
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
