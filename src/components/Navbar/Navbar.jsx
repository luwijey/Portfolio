import { motion } from 'framer-motion';
import './Navbar.css';
import { useEffect, useState } from 'react';

function Navbar() {
    const [activeSection, setActiveSession] = useState('hero');

    useEffect(() => {
        const sections = document.querySelectorAll('section[id]');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSession(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.4,
                rootMargin: '-80px 0px 0px 0px'
            }
        );
        sections.forEach((section) => observer.observe(section));
        return () => sections.forEach((section) => observer.unobserve(section));
    }, []);

    return (
        <motion.div
            className="navbar"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
        >
            <ul>
                <li>
                    <a href="#hero" className={activeSection === 'hero' ? 'active' : ''}>
                        Home
                    </a>
                </li>
                <li>
                    <a href="#about" className={activeSection === 'about' ? 'active' : ''}>
                        About
                    </a>
                </li>
                <li>
                    <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>
                        Projects
                    </a>
                </li>
                <li>
                    <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>
                        Contact
                    </a>
                </li>
            </ul>
        </motion.div>

    );
}

export default Navbar;  