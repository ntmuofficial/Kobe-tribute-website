
import React, { useRef, useEffect } from "react";
import { Particle, MouseState } from "../types";

const ParticleImage: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<(Particle & { 
    introTargetX: number; 
    introTargetY: number; 
    type: 'ball' | 'hoop' | 'drift' 
  })[]>([]);
  const mouse = useRef<MouseState>({ x: null, y: null, radius: 100 });
  
  // Animation state management
  const introPhase = useRef<'setup' | 'shooting' | 'burst' | 'forming'>('setup');
  const introTimer = useRef(0);
  
  // Dynamic offset for the "basketball" cluster
  const ballOffset = useRef({ x: 0, y: 0 });
  // Fix: ballVelocity should use vx and vy for velocity components to match physics logic
  const ballVelocity = useRef({ vx: 0, vy: 0 });

  const imageDataRef = useRef<ImageData | null>(null);
  const uintBufferRef = useRef<Uint32Array | null>(null);

  // Constants for physics and look
  const GAP = 1.5; 
  const FORCE = 5.0;
  const EASE = 0.08;      
  const FRICTION = 0.9;   
  const BRIGHTNESS_BOOST = 1.4; 
  const GRAVITY = 0.45;
  const BURST_STRENGTH = 25;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { 
      willReadFrequently: false,
      alpha: true 
    });
    if (!ctx) return;

    const init = () => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = "https://imgs.search.brave.com/WG1LJrINiO87gf3OqY463OiuzKxeEisCACj6D3hQK8s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQva29i/ZS1icnlhbnQtYmxh/Y2stYW5kLXdoaXRl/LXBvcnRyYWl0LW5w/ejdyZDc1b2Iwa2R1/aDUuanBn";
      
      img.onload = () => {
        const width = canvas.width;
        const height = canvas.height;
        const isMobile = window.innerWidth < 768;
        const ratio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        if (isMobile) {
          drawWidth = width * 0.95;
          drawHeight = drawWidth / ratio;
          if (drawHeight > height * 0.55) {
            drawHeight = height * 0.55;
            drawWidth = drawHeight * ratio;
          }
          offsetX = (width - drawWidth) / 2;
          offsetY = height * 0.05; 
        } else {
          drawHeight = height * 0.95;
          drawWidth = drawHeight * ratio;
          offsetX = (width * 0.08); 
          offsetY = (height - drawHeight) / 2;
        }

        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = width;
        tempCanvas.height = height;
        const tempCtx = tempCanvas.getContext('2d');
        if(!tempCtx) return;
        tempCtx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        const data = tempCtx.getImageData(0, 0, width, height);

        const particles: any[] = [];
        imageDataRef.current = ctx.createImageData(width, height);
        uintBufferRef.current = new Uint32Array(imageDataRef.current.data.buffer);

        // Define Hoop Location (Center-ish)
        const hoopCX = width / 2;
        const hoopCY = height * 0.45;
        
        // Define Ball Start Position
        const ballStartX = hoopCX + 150;
        const ballStartY = -100;

        ballOffset.current = { x: ballStartX, y: ballStartY };
        // Fix: initialize velocity with vx and vy properties
        ballVelocity.current = { vx: -2.5, vy: 0 };
        introPhase.current = 'setup';
        introTimer.current = 100; // time to form intro shapes

        const tempParticles = [];
        for (let y = 0; y < height; y += GAP) {
          for (let x = 0; x < width; x += GAP) {
            const ix = Math.floor(x);
            const iy = Math.floor(y);
            const i = (iy * width + ix) * 4;
            if (data.data[i + 3] > 120) {
              const r = Math.min(255, data.data[i] * BRIGHTNESS_BOOST);
              const g = Math.min(255, data.data[i + 1] * BRIGHTNESS_BOOST);
              const b = Math.min(255, data.data[i + 2] * BRIGHTNESS_BOOST);
              tempParticles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                baseX: x,
                baseY: y,
                vx: 0,
                vy: 0,
                density: Math.random() * 15 + 2,
                color: `rgb(${r},${g},${b})`,
                uintColor: (255 << 24) | (b << 16) | (g << 8) | r
              });
            }
          }
        }

        // Divide all available particles into Ball, Hoop, or Drift
        const total = tempParticles.length;
        const ballCount = Math.min(2800, Math.floor(total * 0.25));
        const hoopCount = Math.min(4500, Math.floor(total * 0.35));

        for (let i = 0; i < total; i++) {
          let targetX = tempParticles[i].x;
          let targetY = tempParticles[i].y;
          let type: 'ball' | 'hoop' | 'drift' = 'drift';

          if (i < ballCount) {
            // "Basketball" - clustered sphere particles
            const angle = Math.random() * Math.PI * 2;
            const tilt = Math.random() * Math.PI;
            const dist = Math.sqrt(Math.random()) * 50; 
            targetX = Math.cos(angle) * Math.sin(tilt) * dist;
            targetY = Math.cos(tilt) * dist;
            type = 'ball';
          } else if (i < ballCount + hoopCount) {
            // "Hoop" - sideways 2D structure
            type = 'hoop';
            const subIdx = i - ballCount;
            if (subIdx < hoopCount * 0.3) {
              // Backboard (Vertical Plane)
              const bw = 150, bh = 100;
              targetX = hoopCX - 130 + (subIdx % 40) * (bw / 40);
              targetY = hoopCY - 120 + Math.floor(subIdx / 40) * (bh / (hoopCount * 0.3 / 40));
            } else if (subIdx < hoopCount * 0.5) {
              // Rim (Sideways Ellipse)
              const angle = Math.random() * Math.PI * 2;
              targetX = hoopCX - 50 + Math.cos(angle) * 70;
              targetY = hoopCY + Math.sin(angle) * 20;
            } else {
              // Net (Dangling Mesh)
              const col = subIdx % 15;
              const row = Math.floor(subIdx / 15) % 25;
              const taper = (25 - row) / 25;
              targetX = (hoopCX - 100) + (col * (100 * taper) / 15) + (15 * (1-taper));
              targetY = hoopCY + 15 + (row * 3.5);
            }
          } else {
            // Ambient drift particles
            targetX = Math.random() * width;
            targetY = Math.random() * height;
            type = 'drift';
          }

          particles.push({
            ...tempParticles[i],
            introTargetX: targetX,
            introTargetY: targetY,
            type
          });
        }
        particlesRef.current = particles;
      };
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();

    let animationFrameId: number;
    
    const animate = () => {
      if (!imageDataRef.current || !uintBufferRef.current) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      const width = canvas.width;
      const height = canvas.height;
      const buf = uintBufferRef.current;
      buf.fill(0);
      
      const mX = mouse.current.x;
      const mY = mouse.current.y;
      const mRadius = mouse.current.radius;
      const mRadiusSq = mRadius * mRadius;

      const pArr = particlesRef.current;
      const len = pArr.length;

      // Animation Logic for Intro Phases
      if (introPhase.current === 'setup') {
        introTimer.current--;
        if (introTimer.current <= 0) {
          introPhase.current = 'shooting';
        }
      } else if (introPhase.current === 'shooting') {
        ballVelocity.current.vy += GRAVITY;
        ballOffset.current.x += ballVelocity.current.vx;
        ballOffset.current.y += ballVelocity.current.vy;

        // Detect passing through the hoop (center check)
        const hCX = width / 2 - 50;
        const hCY = height * 0.45;
        const dx = ballOffset.current.x - hCX;
        const dy = ballOffset.current.y - hCY;
        const distToHoop = Math.sqrt(dx * dx + dy * dy);

        // Simple collision/swish feel
        if (distToHoop < 40 && ballVelocity.current.vy > 0) {
           ballVelocity.current.vx *= 0.6;
           ballVelocity.current.vy *= 0.85;
        }

        // Trigger burst after falling enough
        if (ballOffset.current.y > height * 0.75) {
          introPhase.current = 'burst';
          introTimer.current = 25;
          for (let i = 0; i < len; i++) {
            const p = pArr[i];
            const px = p.x - ballOffset.current.x;
            const py = p.y - ballOffset.current.y;
            const d = Math.sqrt(px * px + py * py) || 1;
            p.vx = (px / d) * BURST_STRENGTH * (0.5 + Math.random());
            p.vy = (py / d) * BURST_STRENGTH * (0.5 + Math.random());
          }
        }
      } else if (introPhase.current === 'burst') {
        introTimer.current--;
        if (introTimer.current <= 0) {
          introPhase.current = 'forming';
        }
      }

      for (let i = 0; i < len; i++) {
        const p = pArr[i];
        
        if (introPhase.current === 'setup' || introPhase.current === 'shooting') {
          // Intro construction logic
          let tx = p.introTargetX;
          let ty = p.introTargetY;
          if (p.type === 'ball') {
            tx += ballOffset.current.x;
            ty += ballOffset.current.y;
          }
          // Swiftly move to designated intro targets
          p.vx += (tx - p.x) * 0.08;
          p.vy += (ty - p.y) * 0.08;
          p.vx *= 0.82;
          p.vy *= 0.82;
        } else if (introPhase.current === 'forming') {
          // Portrait reconstruction + Interaction
          if (mX !== null && mY !== null) {
            const dx = mX - p.x;
            const dy = mY - p.y;
            const dSq = dx * dx + dy * dy;

            if (dSq < mRadiusSq) {
              const d = Math.sqrt(dSq);
              const f = (mRadius - d) / mRadius;
              const pull = f * p.density * FORCE;
              p.vx -= (dx / d) * pull;
              p.vy -= (dy / d) * pull;
            }
          }
          // Seek original home
          p.vx += (p.baseX - p.x) * EASE;
          p.vy += (p.baseY - p.y) * EASE;
          p.vx *= FRICTION;
          p.vy *= FRICTION;
        } else if (introPhase.current === 'burst') {
          // Explosion dissipation
          p.vx *= 0.97;
          p.vy *= 0.97;
        }
        
        p.x += p.vx;
        p.y += p.vy;

        // Draw to buffer
        const x_int = p.x | 0; 
        const y_int = p.y | 0;
        if (x_int >= 0 && x_int < width && y_int >= 0 && y_int < height) {
          buf[y_int * width + x_int] = p.uintColor;
        }
      }

      ctx.putImageData(imageDataRef.current, 0, 0);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const move = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const touchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current.x = e.touches[0].clientX;
        mouse.current.y = e.touches[0].clientY;
      }
    };

    const leave = () => {
      mouse.current.x = null;
      mouse.current.y = null;
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("touchstart", touchMove, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: true });
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mouseleave", leave);
    window.addEventListener("touchend", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchstart", touchMove);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mouseleave", leave);
      window.removeEventListener("touchend", leave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="block w-full h-full cursor-crosshair" />;
};

export default ParticleImage;
