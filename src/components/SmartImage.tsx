import { useState } from 'react';
import { Droplet } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F2E0CD] via-[#FAF6EE] to-[#D5C4B2] text-[#7D111B] p-6 text-center ${className}`}
      >
        <Droplet className="w-6 h-6 opacity-70" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-display italic text-lg text-[#231A0F]">
            {fallbackLabel}
          </span>
        )}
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
      className={className}
    />
  );
}
