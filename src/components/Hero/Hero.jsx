import './Hero.css';
import { motion } from 'framer-motion';
import gradPic from '../../assets/images/gradPic.png';
import {
    FaGithub,
    FaLinkedin,
    FaFacebook,
    FaInstagram,
} from "react-icons/fa";

function Hero(info) {
    return (
        <section className="hero" id="hero">
            <div className="container hero-wrapper">
                <motion.div
                    className="hero-greeting-wrapper"
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <p className="hero-greeting">
                        {info.greet}
                    </p>
                    <h1 className="name">
                        {info.name}
                    </h1>
                </motion.div>

                <motion.div
                    className="hero-image"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
                >
                    <div className="glow"></div>
                    <img
                        src={gradPic}
                        alt="Louie Jay Castillo"
                    />
                </motion.div>

                <motion.div
                    className="hero-title-wrapper"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                >
                    <p className="title-head">
                        {info.creative}
                    </p>
                    <h1 className="title">
                        <span className="typewriter-text">
                            {info.title}
                        </span>
                    </h1>
                </motion.div>

                <motion.div
                    className="socMed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.45 }}
                >
                    <a
                        href="https://github.com/luwijey"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/castillo-louie-jay-d-55317a355/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="https://www.facebook.com/louiejay1117/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaFacebook />
                    </a>

                    <a
                        href="https://www.instagram.com/_ssupluwi/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <FaInstagram />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;