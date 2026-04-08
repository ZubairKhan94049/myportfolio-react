import React, { useEffect, useRef } from 'react';
import './CodeBackground.css';

const CodeBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Floating code symbols
    const symbols = ['</', '/>', '{', '}', '()', '=>', '[]', '/*', '*/', '&&', '||', '!=', '==', '++', '--', '::'];
    const particles = [];
    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 14 + 10,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.3,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        opacity: Math.random() * 0.12 + 0.04,
        color: Math.random() > 0.5 ? '0, 200, 255' : '130, 100, 255',
      });
    }

    // Glowing orbs
    const orbs = [
      { x: canvas.width * 0.15, y: canvas.height * 0.3, radius: 200, color: 'rgba(60, 30, 150, 0.08)', dx: 0.3, dy: 0.2 },
      { x: canvas.width * 0.85, y: canvas.height * 0.7, radius: 250, color: 'rgba(0, 100, 200, 0.06)', dx: -0.2, dy: 0.15 },
      { x: canvas.width * 0.5, y: canvas.height * 0.5, radius: 180, color: 'rgba(100, 0, 200, 0.05)', dx: 0.15, dy: -0.25 },
    ];

    // Connection dots
    const dots = [];
    const dotCount = 60;
    for (let i = 0; i < dotCount; i++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw glowing orbs
      orbs.forEach((orb) => {
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(orb.x - orb.radius, orb.y - orb.radius, orb.radius * 2, orb.radius * 2);

        orb.x += orb.dx;
        orb.y += orb.dy;
        if (orb.x < 0 || orb.x > canvas.width) orb.dx *= -1;
        if (orb.y < 0 || orb.y > canvas.height) orb.dy *= -1;
      });

      // Draw connecting dots and lines
      dots.forEach((dot, i) => {
        dot.x += dot.speedX;
        dot.y += dot.speedY;

        if (dot.x < 0 || dot.x > canvas.width) dot.speedX *= -1;
        if (dot.y < 0 || dot.y > canvas.height) dot.speedY *= -1;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(100, 180, 255, 0.15)';
        ctx.fill();

        // Draw lines between nearby dots
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[j].x - dot.x;
          const dy = dots[j].y - dot.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(100, 180, 255, ${0.06 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      // Draw floating code symbols
      particles.forEach((p) => {
        ctx.font = `${p.size}px 'Courier New', monospace`;
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.fillText(p.symbol, p.x, p.y);

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="code-background" />;
};

export default CodeBackground;
