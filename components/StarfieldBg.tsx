
import React, { useRef, useEffect } from 'react';

const StarfieldBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars: { x: number; y: number; z: number; size: number }[] = [];
    const count = 400;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * canvas.width - canvas.width / 2,
          y: Math.random() * canvas.height - canvas.height / 2,
          z: Math.random() * canvas.width,
          size: Math.random() * 1.5
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      stars.forEach(s => {
        s.z -= 0.5;
        if (s.z <= 0) s.z = canvas.width;

        const sx = (s.x / s.z) * 1000 + centerX;
        const sy = (s.y / s.z) * 1000 + centerY;

        if (sx >= 0 && sx <= canvas.width && sy >= 0 && sy <= canvas.height) {
          const size = (1 - s.z / canvas.width) * 2;
          ctx.fillStyle = `rgba(255, 255, 255, ${1 - s.z / canvas.width})`;
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => window.removeEventListener('resize', resize);
  }, []);

  return <canvas ref={canvasRef} className="opacity-30" />;
};

export default StarfieldBg;
