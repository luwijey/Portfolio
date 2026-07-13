import './Project.css';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from './Content.js';

function ProjectCards() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const dragMoved = useRef(false);

  const scrollToIndex = (index) => {
    const card = scrollRef.current.children[index];
    card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    const cardWidth = container.children[0].offsetWidth + 32;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    dragMoved.current = false;
    startX.current = e.pageX;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
    scrollRef.current.classList.add('dragging');
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const dx = e.pageX - startX.current;
    if (Math.abs(dx) > 5) dragMoved.current = true;
    scrollRef.current.scrollLeft = scrollLeftStart.current - dx;
  };

  const snapToNearest = () => {
    const container = scrollRef.current;
    const cardWidth = container.children[0].offsetWidth + 32;
    const nearest = Math.round(container.scrollLeft / cardWidth);
    scrollToIndex(nearest);
  };

  const stopDragging = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    scrollRef.current.classList.remove('dragging');
    if (dragMoved.current) snapToNearest();
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.75 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
        delay: i * 0.12
      }
    })
  };

  return (
    <section id="projects">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          I make Incredible <span className="highlight">Projects</span>
        </motion.h2>

        <div
          className="projects-scroll"
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {projects.map((p, i) => (
            <motion.div
              className="project-card"
              key={p.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25, ease: "easeOut" } }}
            >
              <div className="card-top">
                <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="card-tag">{p.category}</span>
              </div>

              <h3>{p.title}</h3>

              <div className="techstack">
                <span className="techstack-label">Techstack used</span>
                <p>{p.tags.join(', ')}</p>
              </div>

              <div className="preview">
                <img src={p.image} alt={p.title} draggable="false" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="dots">
          {projects.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === activeIndex ? 'active' : ''}`}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectCards;