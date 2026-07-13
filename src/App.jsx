import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import AboutMe from './components/About/AboutMe.jsx';
import ProjectCards from './components/Projects/Project.jsx';
import Contact from './components/Contact/Contact.jsx';
import CursorParticles from './components/Body/CursorParticles.jsx';

function MyPortfolio() {

  return (

    <>
      <CursorParticles />
      <Navbar />
      <Hero
        greet="Hello, I'm"
        name="Louie Jay Castillo"
        creative="Creative"
        title="Web Developer"
      />
      <AboutMe />
      <ProjectCards />
      <Contact />
    </>
  );
}

export default MyPortfolio;