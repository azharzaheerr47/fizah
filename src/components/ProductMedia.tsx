import { useState } from 'react';
import type { CrochetMotif } from '../types/shop';
import { CrochetArtwork } from './CrochetArtwork';

interface ProductMediaProps {
  src?: string;
  alt: string;
  motif: CrochetMotif;
  colorHex?: string;
  accentHex?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  width?: number;
  height?: number;
}

export function ProductMedia({
  src,
  alt,
  motif,
  colorHex,
  accentHex,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
  width = 800,
  height = 600,
}: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#F5EEF0] ${className}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-out ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <CrochetArtwork
      motif={motif}
      colorHex={colorHex}
      accentHex={accentHex}
      label={alt}
      className={className}
    />
  );
}
