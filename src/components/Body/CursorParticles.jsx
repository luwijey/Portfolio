import { useEffect, useRef } from 'react';
import './CursorParticles.css';

function CursorParticles() {
    const particlesRef = useRef(null);

    useEffect(() => {
        const container = particlesRef.current;
        const activeTimeouts = [];

        function handleMouseMove(e) {
            const mouseX = (e.clientX / window.innerWidth) * 100;
            const mouseY = (e.clientY / window.innerHeight) * 100;

            const particle = document.createElement('div');
            particle.className = 'cursor-particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${mouseX}%`;
            particle.style.top = `${mouseY}%`;
            particle.style.opacity = '0.6';

            container.appendChild(particle);

            const t = setTimeout(() => {
                particle.style.transition = 'all 2s ease-out';
                particle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
                particle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
                particle.style.opacity = '0';

                setTimeout(() => particle.remove(), 2000);
            }, 10);
            activeTimeouts.push(t);
        }

        document.addEventListener('mousemove', handleMouseMove);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            activeTimeouts.forEach(clearTimeout);
            if (container) container.innerHTML = '';
        };
    }, []);

    return <div className="cursor-particles-container" ref={particlesRef}></div>;
}

export default CursorParticles;