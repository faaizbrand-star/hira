import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  loading = 'lazy',
  fallbackTitle,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#5C564F] p-6 text-center select-none ${className}`}
      >
        <span className="font-serif text-xl tracking-[0.2em] text-[#161514]">
          {BRAND_CONFIG.name}
        </span>
        <span className="mt-2 text-xs text-[#5C564F] max-w-[180px] line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
