import { useState } from 'react';

interface SiteImageProps {
  /** File name of the photo stored with the site, e.g. "hero-home.jpg" */
  name: string;
  /** Remote address used only when the local copy is not available */
  fallbackSrc: string;
  alt: string;
  title?: string;
  className?: string;
}

/**
 * Renders a photo from the site's own images folder first.
 * If that copy is not present (for example in a live preview build),
 * it quietly falls back to the remote address.
 */
export default function SiteImage({ name, fallbackSrc, alt, title, className }: SiteImageProps) {
  const localSrc = `${__BASE_PATH__}images/${name}`;
  const [src, setSrc] = useState(localSrc);
  const [usedFallback, setUsedFallback] = useState(false);

  const handleError = () => {
    if (usedFallback || src === fallbackSrc) return;
    setUsedFallback(true);
    setSrc(fallbackSrc);
  };

  return (
    <img
      src={src}
      alt={alt}
      title={title}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}