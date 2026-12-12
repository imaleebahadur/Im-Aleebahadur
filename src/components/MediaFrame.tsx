import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

/**
 * Resilient image component enforcing Zero-Broken-Image Policy:
 * - referrerPolicy="no-referrer"
 * - lazy loading for non-hero slots
 * - polished architectural fallback container if load fails
 */
export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClass = '',
  priority = false,
  fallbackLabel = 'Editorial Visual',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 border border-slate-200 text-slate-500 p-6 text-center ${aspectClass} ${className}`}
      >
        <ImageIcon className="w-7 h-7 mb-2 text-slate-400" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-600">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClass} ${className}`}
    />
  );
}
