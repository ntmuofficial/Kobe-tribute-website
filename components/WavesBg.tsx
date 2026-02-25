import React, { useRef, useEffect } from 'react';

declare global {
  interface Window {
    VANTA: any;
  }
}

const WavesBg: React.FC = () => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    let timeoutId: any;

    const initVanta = () => {
      if (vantaRef.current && window.VANTA && window.VANTA.WAVES) {
        if (vantaEffect.current) vantaEffect.current.destroy();
        
        vantaEffect.current = window.VANTA.WAVES({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          // Using a more visible grey for the waves
          color: 0x151515, 
          shininess: 60.00,
          waveHeight: 25.00,
          waveSpeed: 0.80,
          zoom: 0.75 
        });
      } else {
        // Retry after a short delay if VANTA is not ready
        timeoutId = setTimeout(initVanta, 100);
      }
    };

    initVanta();

    const handleResize = () => {
      if (vantaEffect.current) {
        vantaEffect.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div 
      ref={vantaRef} 
      className="absolute inset-0 w-full h-full opacity-100" 
      style={{ background: '#000' }}
    />
  );
};

export default WavesBg;