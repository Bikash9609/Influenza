import React, { useState } from 'react';

import { LazyLoadImage } from 'react-lazy-load-image-component';

interface Props {
  src: string;
  alt: string;
}

export const SmartImage = ({ src, alt }: Props) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    setError(true);
  };

  return (
    <LazyLoadImage
      effect='blur'
      alt={alt}
      src={loading || error || !src ? '' : src} // use normal <img> attributes as props
      onLoadCapture={handleLoad}
      onError={handleError}
      placeholderSrc={''}
      height='max-content'
      width='100%'
    />
  );
};
