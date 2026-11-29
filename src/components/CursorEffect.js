'use client';
import { useEffect, useRef, useState } from 'react';

export default function CursorEffect() {
    const [isTouchDevice, setIsTouchDevice] = useState(false);
    const cursorRef = useRef(null);
    const glowRef = useRef(null);
    const mousePos = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });
    const cursorPos = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });
    const glowPos = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });

    useEffect(() => {
        setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);

        if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
            return;
        }

        const handleMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
        };

        const animate = () => {
            // Cursor follows mouse quickly
            cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.3;
            cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.3;

            // Glow follows slower (elastic lag effect)
            glowPos.current.x += (mousePos.current.x - glowPos.current.x) * 0.06;
            glowPos.current.y += (mousePos.current.y - glowPos.current.y) * 0.06;

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`;
            }

            if (glowRef.current) {
                glowRef.current.style.transform = `translate3d(${glowPos.current.x}px, ${glowPos.current.y}px, 0)`;
            }

            requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    if (isTouchDevice) {
        return null;
    }

    return (
        <>
            {/* Large gradient glow */}
            <div
                ref={glowRef}
                style={{
                    position: 'fixed',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.04) 40%, transparent 70%)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9998,
                    transform: 'translate3d(-50%, -50%, 0)',
                    filter: 'blur(100px)',
                    mixBlendMode: 'normal',
                    willChange: 'transform',
                }}
            />

            {/* Cursor dot */}
            <div
                ref={cursorRef}
                style={{
                    position: 'fixed',
                    width: '8px',
                    height: '8px',
                    background: 'rgba(16, 185, 129, 0.6)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    transform: 'translate3d(-50%, -50%, 0)',
                    boxShadow: '0 0 10px rgba(16, 185, 129, 0.4)',
                    willChange: 'transform',
                }}
            />
        </>
    );
}
