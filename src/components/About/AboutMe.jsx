import { motion } from 'framer-motion';
import './AboutMe.css'
import gradPic from '../../assets/images/gradPic.png';
import { MdOutlineArrowOutward } from "react-icons/md";
import {
    SiHtml5,
    SiPhp,
    SiMysql,
    SiJavascript,
    SiReact,
    SiBootstrap
} from 'react-icons/si';

function AboutMe() {
    const skills = [
        { icon: <SiHtml5 />, label: 'HTML5', color: '#E34F26' },
        { icon: <SiPhp />, label: 'PHP', color: '#777BB4' },
        { icon: <SiMysql />, label: 'MySQL', color: '#4479A1' },
        { icon: <SiJavascript />, label: 'JavaScript', color: '#F7DF1E' },
        { icon: <SiReact />, label: 'React', color: '#61DAFB' },
        { icon: <SiBootstrap />, label: 'Bootstrap 5', color: '#7952B3' },
    ];

    const skillsContainer = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.08 }
        }
    };

    const skillItem = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
    };

    return (
        <section className="about" id="about">
            <div className="container about-wrapper">
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <img
                        src={gradPic}
                        alt="Louie Jay Castillo"
                    />
                </motion.div>

                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 2, ease: "easeOut", delay: 0.15 }}
                >
                    <h2 className="about-heading">
                        Turning ideas into <span className="highlight">functional</span> web experiences
                    </h2>

                    <p className="about-text">
                        I'm Louie Jay, a web developer who enjoys building projects that solve real-world problems and create meaningful user experiences. I have a strong interest in both front-end and back-end development, allowing me to build complete, functional web applications from concept to deployment.                    </p>

                    <p className="about-text">
                        As a developer, I'm committed to continuous learning and always looking for opportunities to grow, collaborate, and contribute to projects that make a positive impact.
                    </p>

                    <div className="about-skills">
                        <span className="skills-label">Tech Stack</span>
                        <motion.div
                            className="skills-list"
                            variants={skillsContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.3 }}
                        >
                            {skills.map((skill) => (
                                <motion.span
                                    className="skill-badge"
                                    key={skill.label}
                                    style={{ '--skill-color': skill.color }}
                                    variants={skillItem}
                                >
                                    <span className="skill-icon">{skill.icon}</span>
                                    {skill.label}
                                </motion.span>
                            ))}
                        </motion.div>
                    </div>

                    <a href="#projects" className="about-btn">
                        View Projects
                        <MdOutlineArrowOutward />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

export default AboutMe;