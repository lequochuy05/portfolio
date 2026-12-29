import CustomCursor from './components/CustomCursor.jsx';
import IntroHeroStage from './components/IntroHeroStage.jsx';
import ParticleBackground from './components/ParticleBackground.jsx';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import About from './sections/About.jsx';
import Contact from './sections/Contact.jsx';
import WorkExperience from './sections/Experience.jsx';
import Footer from './sections/Footer.jsx';
import Navbar from './sections/Navbar.jsx';
import Projects from './sections/Projects.jsx';
import Toolbox from './sections/Toolbox.jsx';

const App = () => {
  return (
    <div className="relative min-h-screen bg-[#05060F] text-[#F4F6FF]">
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <ScrollProgressBar />
      <CustomCursor />
      <ParticleBackground />
      <Navbar />

      <main id="main-content" className="relative">
        <IntroHeroStage />

        <div data-shape="1" className="relative z-10">
          <Projects />
        </div>

        <div data-shape="2" className="relative z-10">
          <Toolbox />
          <About />
          <WorkExperience />
        </div>

        <div data-shape="3" className="relative z-10">
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default App;
