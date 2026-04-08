import React, { useEffect, useRef } from 'react';
import profileImg from '../../assets/MyImage.png';

const ProfileImage = () => {
    const canvasRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const size = 350;
        canvas.width = size;
        canvas.height = size;
        const cx = size / 2;
        const cy = size / 2;
        const radius = 130;

        // Orbiting energy particles
        const orbitParticles = [];
        for (let i = 0; i < 30; i++) {
            orbitParticles.push({
                angle: Math.random() * Math.PI * 2,
                speed: 0.005 + Math.random() * 0.015,
                distance: radius + 15 + Math.random() * 25,
                size: Math.random() * 3 + 1,
                color: ['#00c8ff', '#8050ff', '#00ffa0'][Math.floor(Math.random() * 3)],
                trail: [],
            });
        }

        // Electric arc points
        const arcCount = 3;
        const arcs = [];
        for (let i = 0; i < arcCount; i++) {
            arcs.push({
                angle: (Math.PI * 2 * i) / arcCount,
                speed: 0.008 + Math.random() * 0.005,
                length: 0.4 + Math.random() * 0.3,
            });
        }

        // Floating code symbols around image
        const symbols = ['{', '}', '</>', '=>', '()', '[ ]', '&&', '::'];
        const floatingSymbols = [];
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8;
            floatingSymbols.push({
                baseAngle: angle,
                distance: radius + 40 + Math.random() * 20,
                char: symbols[i],
                size: 11 + Math.random() * 4,
                speed: 0.003 + Math.random() * 0.004,
                bobSpeed: 0.02 + Math.random() * 0.02,
                bobAmount: 5 + Math.random() * 8,
                color: ['#00c8ff', '#8050ff', '#00ffa0'][Math.floor(Math.random() * 3)],
            });
        }

        // Lightning bolt drawer
        const drawLightning = (x1, y1, x2, y2, color, width, detail) => {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < detail) {
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = color;
                ctx.lineWidth = width;
                ctx.stroke();
                return;
            }
            const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * dist * 0.4;
            const my = (y1 + y2) / 2 + (Math.random() - 0.5) * dist * 0.4;
            drawLightning(x1, y1, mx, my, color, width, detail);
            drawLightning(mx, my, x2, y2, color, width * 0.85, detail);
        };

        let frame = 0;
        let animationId;

        const draw = () => {
            frame++;
            ctx.clearRect(0, 0, size, size);

            // Outer glow pulse
            const pulse = 0.5 + Math.sin(frame * 0.03) * 0.3;
            const outerGlow = ctx.createRadialGradient(cx, cy, radius - 10, cx, cy, radius + 40);
            outerGlow.addColorStop(0, 'transparent');
            outerGlow.addColorStop(0.5, `rgba(0, 200, 255, ${0.08 * pulse})`);
            outerGlow.addColorStop(0.8, `rgba(130, 80, 255, ${0.05 * pulse})`);
            outerGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = outerGlow;
            ctx.fillRect(0, 0, size, size);

            // Rotating ring
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(frame * 0.005);
            ctx.beginPath();
            ctx.arc(0, 0, radius + 12, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(100, 180, 255, ${0.15 + pulse * 0.1})`;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([8, 15]);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            // Second counter-rotating ring
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(-frame * 0.003);
            ctx.beginPath();
            ctx.arc(0, 0, radius + 22, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(130, 80, 255, ${0.1 + pulse * 0.08})`;
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 20]);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            // Electric arcs orbiting
            arcs.forEach(arc => {
                arc.angle += arc.speed;
                if (frame % 3 === 0) {
                    const startAngle = arc.angle;
                    const endAngle = arc.angle + arc.length;
                    const steps = 8;
                    for (let s = 0; s < steps; s++) {
                        const a1 = startAngle + (endAngle - startAngle) * (s / steps);
                        const a2 = startAngle + (endAngle - startAngle) * ((s + 1) / steps);
                        const r = radius + 8 + Math.sin(frame * 0.05 + s) * 5;
                        const x1 = cx + Math.cos(a1) * r;
                        const y1 = cy + Math.sin(a1) * r;
                        const x2 = cx + Math.cos(a2) * r;
                        const y2 = cy + Math.sin(a2) * r;
                        ctx.shadowColor = '#00c8ff';
                        ctx.shadowBlur = 12;
                        drawLightning(x1, y1, x2, y2, `rgba(100, 200, 255, 0.6)`, 1.5, 8);
                        ctx.shadowBlur = 0;
                    }
                }
            });

            // Orbiting particles with trails
            orbitParticles.forEach(p => {
                p.angle += p.speed;
                const wobble = Math.sin(frame * 0.02 + p.angle * 3) * 8;
                const x = cx + Math.cos(p.angle) * (p.distance + wobble);
                const y = cy + Math.sin(p.angle) * (p.distance + wobble);

                p.trail.push({ x, y });
                if (p.trail.length > 8) p.trail.shift();

                // Draw trail
                p.trail.forEach((t, idx) => {
                    const alpha = (idx / p.trail.length) * 0.4;
                    const s = p.size * (idx / p.trail.length);
                    ctx.beginPath();
                    ctx.arc(t.x, t.y, s, 0, Math.PI * 2);
                    ctx.fillStyle = p.color;
                    ctx.globalAlpha = alpha;
                    ctx.fill();
                });
                ctx.globalAlpha = 1;

                // Draw particle
                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 8;
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            // Floating code symbols
            floatingSymbols.forEach(s => {
                const angle = s.baseAngle + frame * s.speed;
                const bob = Math.sin(frame * s.bobSpeed) * s.bobAmount;
                const x = cx + Math.cos(angle) * (s.distance + bob);
                const y = cy + Math.sin(angle) * (s.distance + bob);

                ctx.font = `${s.size}px 'Courier New', monospace`;
                ctx.fillStyle = s.color;
                ctx.globalAlpha = 0.3 + Math.sin(frame * 0.02 + s.baseAngle) * 0.15;
                ctx.fillText(s.char, x - s.size / 2, y + s.size / 3);
                ctx.globalAlpha = 1;
            });

            // Random spark flashes
            if (Math.random() > 0.92) {
                const sparkAngle = Math.random() * Math.PI * 2;
                const sparkR = radius + 5;
                const sx = cx + Math.cos(sparkAngle) * sparkR;
                const sy = cy + Math.sin(sparkAngle) * sparkR;
                const ex = sx + (Math.random() - 0.5) * 30;
                const ey = sy + (Math.random() - 0.5) * 30;
                ctx.shadowColor = '#ffffff';
                ctx.shadowBlur = 15;
                drawLightning(sx, sy, ex, ey, 'rgba(200, 230, 255, 0.8)', 1.5, 6);
                ctx.shadowBlur = 0;
            }

            animationId = requestAnimationFrame(draw);
        };

        draw();

        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="home_img_wrapper">
            <canvas ref={canvasRef} className="home_img_canvas" />
            <img ref={imgRef} src={profileImg} alt="Profile" className="home_img" />
        </div>
    );
};

export default ProfileImage;
