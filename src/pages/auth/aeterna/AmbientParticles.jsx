import { useEffect, useRef } from 'react';

const createParticle = () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 1.35 + 0.35,
  speed: Math.random() * 0.22 + 0.06,
  phase: Math.random() * Math.PI * 2,
});

export default function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let particles = [];
    let frameId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(42, Math.max(18, Math.floor(window.innerWidth / 32)));
      particles = Array.from({ length: count }, createParticle);
    };

    const dot = (x, y, radius, color) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.y -= p.speed;
        p.phase += 0.012;
        if (p.y < -4) {
          p.y = window.innerHeight + 4;
          p.x = Math.random() * window.innerWidth;
        }
        const alpha = 0.16 + (Math.sin(p.phase) + 1) * 0.16;
        dot(p.x, p.y, p.r * 3.2, `rgba(108, 54, 255, ${alpha * 0.22})`);
        dot(p.x, p.y, p.r, `rgba(170, 140, 255, ${alpha})`);
      }
      if (!reduceMotion) frameId = requestAnimationFrame(draw);
    };

    resize();
    if (!reduceMotion) draw();
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas id="ambientCanvas" ref={canvasRef} aria-hidden="true" />;
}
