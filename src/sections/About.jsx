import { Suspense, useState, lazy } from 'react';

import Button from '../components/Button.jsx';

const Globe = lazy(() => import('react-globe.gl'));

const techList = [
  { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Tailwind', icon: 'assets/tailwindcss.png' },
  { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
  { name: 'ReactJS', icon: 'assets/react.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'JWT', icon: 'https://cdn.worldvectorlogo.com/logos/jwt-3.svg' },
  { name: 'WebSocket', icon: 'https://cdn.worldvectorlogo.com/logos/websocket.svg' },
];

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('wuchuy05.dev@gmail.com');
    setHasCopied(true);

    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="flex flex-col gap-16 md:gap-24 h-full max-w-6xl mx-auto">

        {/* Block 1: Introduction */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
          <div className="w-full md:w-5/12 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-sky-400/50 p-2 shadow-[0_0_40px_rgba(56,189,248,0.15)]">
              <img src="assets/avt.png" alt="avt" className="w-full h-full object-cover rounded-full bg-black-200" />
            </div>
          </div>
          <div className="w-full md:w-7/12 flex flex-col gap-6 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-white font-generalsans">Who I Am?</h2>
            <div className="h-1 w-20 bg-sky-400 rounded-full mx-auto md:mx-0"></div>
            <p className="text-white-600 text-lg md:text-xl leading-relaxed">
              I am a third-year Information Technology student at <strong className="text-white">Vietnam - Korea University (VKU)</strong>. I love solving problems and building things through code.
            </p>
            <p className="text-white-600 text-lg md:text-xl leading-relaxed">
              Programming isn&apos;t just my profession — it&apos;s my passion. I enjoy exploring new technologies and enhancing my skills.
            </p>
          </div>
        </div>

        {/* Block 2: Skills & Tech Stack */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20">
          <div className="w-full md:w-5/12 flex justify-center relative">
            <div className="absolute inset-0 bg-sky-400/20 blur-[100px] rounded-full"></div>
          </div>
          <div className="w-full md:w-7/12 flex flex-col gap-6 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-white font-generalsans">Tech Stack</h2>
            <div className="h-1 w-20 bg-indigo-400 rounded-full mx-auto md:mx-0"></div>
            <p className="text-white-600 text-lg md:text-xl leading-relaxed">
              I specialize in building robust backend systems and beautiful frontend interfaces, using a modern stack.
            </p>
            <div className="flex flex-wrap gap-3 mt-2 justify-center md:justify-start">
              {techList.map(({ name, icon }) => (
                <div key={name} className="flex items-center gap-2 px-5 py-2.5 bg-black-200 border border-white/10 shadow-lg rounded-full text-white-800 text-sm font-medium tracking-wide">
                  <img src={icon} alt={name} className="w-5 h-5 object-contain" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Block 3: Location & Contact */}
        <div className="flex flex-col md:flex-row items-center gap-10 bg-black-200/50 p-6 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden mt-10 shadow-2xl">
          <div className="w-full md:w-1/2 z-10 flex flex-col gap-6 sm:items-start items-center text-center sm:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-white font-generalsans">Location</h2>
            <p className="text-white-600 text-lg md:text-xl">
              Based in Da Nang, Vietnam
            </p>

            <div className="space-y-3 mt-4 w-full flex flex-col sm:items-start items-center">
              <p className="text-white-500 font-medium tracking-widest uppercase text-sm">Say Hello</p>
              <div className="copy-container bg-black-300 w-fit px-6 py-4 rounded-xl border border-white/10 transition-all hover:bg-black-400 shadow-lg" onClick={handleCopy}>
                <img src={hasCopied ? 'assets/tick.svg' : 'assets/copy.svg'} alt="copy" className="w-5 h-5" />
                <p className="lg:text-xl md:text-lg font-medium text-white">wuchuy05.dev@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center h-[300px] md:h-[400px] relative z-10 scale-[1.2] md:scale-125 transform translate-y-10 md:translate-y-16">
            <Suspense fallback={<div className="text-white">Loading globe...</div>}>
              <Globe
                height={400}
                width={400}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[{ lat: 16.0544, lng: 108.2022, text: 'Da Nang, Vietnam', color: 'white', size: 100 }]}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
