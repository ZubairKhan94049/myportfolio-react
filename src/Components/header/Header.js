import React, { useState, useCallback, useRef } from 'react';
import "./header.css";

const Header = () => {
    const [toggle, showMenu] = useState(false);
    const [ActiveNav, setActiveNav] = useState("#home");
    const [isAnimating, setIsAnimating] = useState(false);

    window.addEventListener("scroll", function () {
        const header = document.querySelector(".header");
        if (this.scrollY >= 80) header.classList.add("scroll-header");
        else header.classList.remove("scroll-header");
    });

    // Lightning bolt generator
    const drawLightning = (ctx, x1, y1, x2, y2, color, width, detail) => {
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
        drawLightning(ctx, x1, y1, mx, my, color, width, detail);
        drawLightning(ctx, mx, my, x2, y2, color, width * 0.85, detail);
    };

    const runTransition = useCallback((targetY) => {
        const canvas = document.createElement('canvas');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:100;pointer-events:none;';
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const totalDuration = 1100;
        const startTime = performance.now();
        let scrolled = false;

        const particles = [];
        for (let i = 0; i < 150; i++) {
            const angle = (Math.PI * 2 * i) / 150 + Math.random() * 0.3;
            const speed = 2 + Math.random() * 10;
            particles.push({
                x: cx, y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: Math.random() * 4 + 0.5,
                color: ['#00c8ff', '#8050ff', '#00ffa0', '#ff6060', '#ffcc00', '#ff50aa'][Math.floor(Math.random() * 6)],
                life: 1,
                type: Math.random() > 0.7 ? 'spark' : 'dot',
            });
        }

        const slices = [];
        for (let i = 0; i < 18; i++) {
            slices.push({
                y: Math.random() * canvas.height,
                h: Math.random() * 50 + 5,
                offset: (Math.random() - 0.5) * 80,
                color: Math.random() > 0.5 ? '0, 200, 255' : '130, 80, 255',
                speed: Math.random() * 2 + 1,
            });
        }

        const symbols = ['{', '}', '</', '/>', '=>', '()', '[]', '&&', '||', '==', '++', '::', 'fn', 'if', '0x', '01'];
        const codeChars = [];
        for (let i = 0; i < 40; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * Math.max(canvas.width, canvas.height);
            codeChars.push({
                x: cx + Math.cos(angle) * dist,
                y: cy + Math.sin(angle) * dist,
                targetX: cx + (Math.random() - 0.5) * 60,
                targetY: cy + (Math.random() - 0.5) * 60,
                char: symbols[Math.floor(Math.random() * symbols.length)],
                size: Math.random() * 16 + 10,
                opacity: 0,
                color: ['#00c8ff', '#8050ff', '#00ffa0'][Math.floor(Math.random() * 3)],
            });
        }

        const spiralPoints = [];
        for (let i = 0; i < 200; i++) {
            spiralPoints.push({
                baseAngle: i * 0.15,
                baseRadius: i * 2.5,
                size: Math.random() * 2 + 0.5,
                color: i % 3 === 0 ? '#00c8ff' : i % 3 === 1 ? '#8050ff' : '#00ffa0',
            });
        }

        const drawHexGrid = (opacity) => {
            const size = 30;
            const h = size * Math.sqrt(3);
            ctx.strokeStyle = `rgba(100, 180, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            for (let row = -1; row < canvas.height / h + 1; row++) {
                for (let col = -1; col < canvas.width / (size * 1.5) + 1; col++) {
                    const x = col * size * 1.5;
                    const y = row * h + (col % 2 === 0 ? 0 : h / 2);
                    ctx.beginPath();
                    for (let s = 0; s < 6; s++) {
                        const a = (Math.PI / 3) * s - Math.PI / 6;
                        const px = x + size * Math.cos(a);
                        const py = y + size * Math.sin(a);
                        if (s === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.closePath();
                    ctx.stroke();
                }
            }
        };

        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / totalDuration, 1);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const main = document.querySelector('.main');

            if (progress < 0.4) {
                const p1 = progress / 0.4;
                const shake = Math.sin(p1 * 30) * p1 * 4;
                main.style.transform = `translate(${shake}px, ${shake * 0.5}px) scale(${1 - p1 * 0.08})`;

                slices.forEach(s => {
                    const intensity = Math.sin(p1 * Math.PI) * (1 - p1 * 0.3);
                    const flicker = Math.random() > 0.3 ? 1 : 0;
                    ctx.fillStyle = `rgba(${s.color}, ${0.12 * intensity * flicker})`;
                    ctx.fillRect(s.offset * intensity * 3, s.y + Math.sin(elapsed * 0.01 * s.speed) * 10, canvas.width, s.h);
                });

                const split = Math.sin(p1 * Math.PI) * 12;
                main.style.textShadow = `${split}px 0 rgba(255,0,0,0.4), ${-split}px 0 rgba(0,255,255,0.4), 0 ${split * 0.5}px rgba(255,0,255,0.2)`;

                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(elapsed * 0.008);
                spiralPoints.forEach((sp) => {
                    const r = sp.baseRadius * (1 - p1 * 0.9);
                    const a = sp.baseAngle + elapsed * 0.003;
                    ctx.beginPath();
                    ctx.arc(Math.cos(a) * r, Math.sin(a) * r, sp.size * (1 + p1), 0, Math.PI * 2);
                    ctx.globalAlpha = p1 * 0.6;
                    ctx.fillStyle = sp.color;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                });
                ctx.restore();

                codeChars.forEach(cc => {
                    const t = Math.min(p1 * 1.5, 1);
                    const ease = t * t * (3 - 2 * t);
                    cc.opacity = p1 * 0.7;
                    ctx.font = `${cc.size}px 'Courier New', monospace`;
                    ctx.globalAlpha = cc.opacity;
                    ctx.fillStyle = cc.color;
                    ctx.fillText(cc.char, cc.x + (cc.targetX - cc.x) * ease, cc.y + (cc.targetY - cc.y) * ease);
                    ctx.globalAlpha = 1;
                });

                if (p1 > 0.3 && Math.random() > 0.5) {
                    for (let b = 0; b < Math.floor(p1 * 5); b++) {
                        const angle = Math.random() * Math.PI * 2;
                        const edgeDist = (1 - p1) * 400 + 100;
                        ctx.shadowColor = '#00c8ff';
                        ctx.shadowBlur = 15;
                        drawLightning(ctx, cx + Math.cos(angle) * edgeDist, cy + Math.sin(angle) * edgeDist, cx, cy, `rgba(100, 200, 255, ${p1 * 0.6})`, 2, 20);
                        ctx.shadowBlur = 0;
                    }
                }

                const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120 * p1 + 10);
                grad.addColorStop(0, `rgba(150, 200, 255, ${p1 * 0.7})`);
                grad.addColorStop(0.3, `rgba(130, 80, 255, ${p1 * 0.4})`);
                grad.addColorStop(0.6, `rgba(0, 200, 255, ${p1 * 0.2})`);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                main.style.opacity = String(1 - p1 * 0.95);

            } else if (progress < 0.55) {
                const p2 = (progress - 0.4) / 0.15;
                if (!scrolled) {
                    window.scrollTo({ top: targetY, behavior: 'auto' });
                    scrolled = true;
                    main.style.textShadow = 'none';
                }
                main.style.opacity = '0';
                main.style.transform = 'scale(0.95)';

                const hexOpacity = Math.sin(p2 * Math.PI) * 0.15;
                drawHexGrid(hexOpacity);

                const flash = Math.sin(p2 * Math.PI);
                for (let r = 0; r < 3; r++) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, 50 + r * 60 + p2 * 100, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(150, 200, 255, ${flash * 0.4 * (1 - r * 0.3)})`;
                    ctx.lineWidth = 3 - r;
                    ctx.stroke();
                }

                const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200 * flash + 20);
                grad.addColorStop(0, `rgba(255, 255, 255, ${flash * 0.6})`);
                grad.addColorStop(0.2, `rgba(150, 200, 255, ${flash * 0.4})`);
                grad.addColorStop(0.5, `rgba(130, 80, 255, ${flash * 0.2})`);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                if (flash > 0.3) {
                    for (let i = 0; i < 6; i++) {
                        const a = Math.random() * Math.PI * 2;
                        const r = Math.random() * 120 + 30;
                        ctx.shadowColor = '#ffffff';
                        ctx.shadowBlur = 20;
                        drawLightning(ctx, cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, `rgba(200, 220, 255, ${flash * 0.7})`, 1.5, 15);
                        ctx.shadowBlur = 0;
                    }
                }

            } else {
                const p3 = (progress - 0.55) / 0.45;
                if (!scrolled) {
                    window.scrollTo({ top: targetY, behavior: 'auto' });
                    scrolled = true;
                }

                for (let r = 0; r < 3; r++) {
                    const delay = r * 0.1;
                    const rp = Math.max(0, p3 - delay) / (1 - delay);
                    if (rp > 0) {
                        ctx.beginPath();
                        ctx.arc(cx, cy, rp * Math.max(canvas.width, canvas.height) * 0.8, 0, Math.PI * 2);
                        ctx.strokeStyle = `rgba(${['100, 180, 255', '130, 80, 255', '0, 255, 160'][r]}, ${(1 - rp) * 0.5})`;
                        ctx.lineWidth = 3 - r;
                        ctx.stroke();
                    }
                }

                particles.forEach(pt => {
                    pt.x += pt.vx; pt.y += pt.vy;
                    pt.vx *= 0.99; pt.vy *= 0.99;
                    pt.life = 1 - p3;
                    if (pt.life > 0) {
                        ctx.globalAlpha = pt.life * 0.9;
                        if (pt.type === 'spark') {
                            ctx.beginPath();
                            ctx.moveTo(pt.x, pt.y);
                            ctx.lineTo(pt.x - pt.vx * 6, pt.y - pt.vy * 6);
                            ctx.strokeStyle = pt.color;
                            ctx.lineWidth = pt.radius;
                            ctx.shadowColor = pt.color;
                            ctx.shadowBlur = 8;
                            ctx.stroke();
                            ctx.shadowBlur = 0;
                        } else {
                            ctx.beginPath();
                            ctx.arc(pt.x, pt.y, pt.radius * pt.life * 1.5, 0, Math.PI * 2);
                            ctx.fillStyle = pt.color;
                            ctx.shadowColor = pt.color;
                            ctx.shadowBlur = 10;
                            ctx.fill();
                            ctx.shadowBlur = 0;
                        }
                        ctx.globalAlpha = 1;
                    }
                });

                if (p3 < 0.4 && Math.random() > 0.6) {
                    const a = Math.random() * Math.PI * 2;
                    const r = p3 * 300 + 50;
                    ctx.shadowColor = '#8050ff';
                    ctx.shadowBlur = 12;
                    drawLightning(ctx, cx, cy, cx + Math.cos(a) * r, cy + Math.sin(a) * r, `rgba(130, 80, 255, ${(1 - p3 * 2) * 0.5})`, 1.5, 18);
                    ctx.shadowBlur = 0;
                }

                const ease = 1 - Math.pow(1 - p3, 3);
                const settleShake = p3 < 0.3 ? Math.sin(p3 * 40) * (1 - p3 / 0.3) * 2 : 0;
                const bounce = p3 < 0.7 ? ease : 1 + Math.sin((p3 - 0.7) / 0.3 * Math.PI) * 0.015;
                main.style.opacity = String(ease);
                main.style.transform = `translate(${settleShake}px, 0) scale(${0.92 + bounce * 0.08})`;
                main.style.textShadow = 'none';
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                main.style.opacity = '';
                main.style.transform = '';
                main.style.textShadow = '';
                canvas.remove();
                setIsAnimating(false);
            }
        };

        requestAnimationFrame(animate);
    // eslint-disable-next-line
    }, []);

    const navigateTo = useCallback((e, sectionId) => {
        e.preventDefault();
        if (isAnimating) return;

        const target = document.querySelector(sectionId);
        if (!target) return;

        setActiveNav(sectionId);
        setIsAnimating(true);
        showMenu(false);

        const targetY = target.offsetTop - 60;
        runTransition(targetY);
    }, [isAnimating, runTransition]);

    const navItems = [
        { id: '#home', icon: 'uil uil-estate', label: 'Home' },
        { id: '#skills', icon: 'uil uil-file-alt', label: 'Skills' },
        { id: '#services', icon: 'uil uil-briefcase-alt', label: 'Services' },
        { id: '#qualification', icon: 'uil uil-scenery', label: 'Portfolio' },
        { id: '#testimonials', icon: 'uil uil-message', label: 'Testimonials' },
    ];

    const navListRef = useRef(null);
    const itemRefs = useRef([]);
    const [sliderStyle, setSliderStyle] = useState({});

    const updateSlider = useCallback((index) => {
        const listEl = navListRef.current;
        const itemEl = itemRefs.current[index];
        if (!listEl || !itemEl) return;
        const listRect = listEl.getBoundingClientRect();
        const itemRect = itemEl.getBoundingClientRect();
        setSliderStyle({
            left: (itemRect.left - listRect.left) + 'px',
            top: (itemRect.top - listRect.top) + 'px',
            width: itemRect.width + 'px',
            height: itemRect.height + 'px',
        });
    }, []);

    React.useEffect(() => {
        const index = navItems.findIndex(item => item.id === ActiveNav);
        if (index >= 0) {
            requestAnimationFrame(() => updateSlider(index));
        }
    // eslint-disable-next-line
    }, [ActiveNav, updateSlider]);

    return (
        <header className="header">
            <nav className="nav container">
                <a href="#" className='nav_logo' onClick={(e) => navigateTo(e, '#home')}>
                    <span className="nav_logo_bracket">&lt;</span>
                    ZK
                    <span className="nav_logo_bracket">/&gt;</span>
                </a>

                <div className={toggle ? "nav_menu show_menu" : "nav_menu"}>
                    <div className="nav_terminal_bar">
                        <span className="nav_terminal_dot nav_terminal_dot--red"></span>
                        <span className="nav_terminal_dot nav_terminal_dot--yellow"></span>
                        <span className="nav_terminal_dot nav_terminal_dot--green"></span>
                        <span className="nav_terminal_title">navigation.js</span>
                    </div>
                    <ul className="nav_list" ref={navListRef}>
                        <div className="nav_slider" style={sliderStyle}></div>
                        {navItems.map((item, i) => (
                            <li className="nav_item" key={item.id}>
                                <a
                                    href={item.id}
                                    onClick={(e) => navigateTo(e, item.id)}
                                    className={ActiveNav === item.id ? "nav_link active_link" : "nav_link"}
                                    ref={el => itemRefs.current[i] = el}
                                >
                                    <i className={`${item.icon} nav_icon`}></i>
                                    <span className="nav_label">{item.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                    <i className="uil uil-times nav_close" onClick={() => showMenu(!toggle)}></i>
                </div>

                <div className="nav_toggle" onClick={() => showMenu(!toggle)}>
                    <i className="uil uil-apps nav_toggle"></i>
                </div>
            </nav>
        </header>
    );
};

export default Header;
