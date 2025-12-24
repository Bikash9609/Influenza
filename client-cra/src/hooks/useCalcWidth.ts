import { useEffect, useState } from 'react';

export function useCalcWidth({ percent }: { percent: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth - (window.innerWidth / 100) * percent);
    };

    handleResize(); // Initial calculation

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [percent]);

  return width;
}
