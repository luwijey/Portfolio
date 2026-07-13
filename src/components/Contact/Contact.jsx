import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaTiktok, FaInstagram, FaFacebook, FaWhatsapp, FaFacebookMessenger } from 'react-icons/fa';
import { HiOutlineClipboardCopy } from 'react-icons/hi';
import './Contact.css';

function Contact() {
    const [copied, setCopied] = useState(false);
    const email = 'castillo.louiejay@gmail.com';

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="container contact" id="contact">
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                Contact Me
            </motion.h2>

            <motion.p
                className="subtitle"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
                Tell me about your next project.
            </motion.p>

            <motion.button
                className="copy-email-btn"
                onClick={handleCopy}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
                {copied ? 'Copied!' : 'Copy Email'} <HiOutlineClipboardCopy />
            </motion.button>

            <motion.div
                className="contact-columns"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            >
                <div className="contact-col">
                    <h4>Email</h4>
                    <p>{email}</p>
                    <h4>Location</h4>
                    <p>Montalban, Rizal, Philippines</p>
                </div>

                <div className="contact-col">
                    <h4>Write Me & We'll Talk</h4>
                    <a href="https://www.linkedin.com/in/castillo-louie-jay-d-55317a355/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
                    <a href="https://github.com/luwijey" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
                    <a href="https://www.instagram.com/_ssupluwi/" target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>
                    <a href="https://www.facebook.com/louiejay1117/" target="_blank" rel="noreferrer"><FaFacebook /> Facebook</a>
                </div>
            </motion.div>

            <footer>
                <p>All Rights Reserved By <span className="highlight">xPanther</span></p>
                <p>© 2026</p>
            </footer>
        </section>
    );
}

export default Contact;