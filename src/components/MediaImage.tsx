import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function MediaImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
  eager = true,
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EBF3FC] via-[#DCEAF9] to-[#F6FAFF] p-6 text-center text-[#0B192C]"
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B192C]/10 bg-white/80 text-[#1D4ED8] shadow-sm">
          <Wrench className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-display text-sm font-semibold text-[#0B192C]">{fallbackTitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
