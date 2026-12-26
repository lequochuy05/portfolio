import Button from '../components/Button.jsx';
import CvDownloadMenu from '../components/CvDownloadMenu.jsx';
import { heroStats, profile, techStack } from '../constants/index.js';

const terminalLines = [
  { key: 'service', value: 'Spring Boot API' },
  { key: 'database', value: 'PostgreSQL + MySQL' },
  { key: 'realtime', value: 'WebSocket events' },
  { key: 'status', value: 'Ready to build' },
];

const Hero = () => {
  const featuredStack = techStack.slice(0, 6);

  return (
    <section className="relative flex min-h-screen w-full scroll-mt-28 flex-col items-center justify-center gap-12 overflow-hidden c-space pb-20 pt-28 sm:pt-36 xl:flex-row xl:gap-16" id="home">
      <div className="absolute inset-x-5 top-28 -z-10 h-72 rounded-full bg-sky-400/10 blur-[120px]" />

      <div className="z-10 flex w-full flex-col gap-7 xl:w-[52%] xl:pr-4">
        <div className="flex w-fit items-center gap-3 rounded-full border border-sky-300/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-100 shadow-glow backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
          </span>
          {profile.availability}
        </div>

        <div className="space-y-5">
          <p className="text-2xl font-medium text-white sm:text-4xl">
            Hi, I am {profile.name} <span className="waving-hand">👋</span>
          </p>
          <h1 className="hero_tag text-left xl:!text-8xl">
            BACKEND <br /> DEVELOPER
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-white-600 sm:text-xl">
            I design reliable APIs, realtime workflows, and database-backed systems with Java, Spring Boot, SQL, and clean architecture — then connect them to polished user experiences.
          </p>
        </div>

        <div className="flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
          <Button href="#contact" name="Let's build together" isBeam containerClass="sm:min-w-52" />
          <a href="#work" className="btn-dark">
            View projects
            <span aria-hidden="true">↗</span>
          </a>
          <CvDownloadMenu />
        </div>

        <div className="grid max-w-2xl grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
          {heroStats.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md sm:block"
            >
              <p className="text-2xl font-black text-white sm:text-3xl">{item.value}</p>
              <p className="text-right text-sm leading-5 text-white-500 sm:mt-1 sm:text-left">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full xl:w-[48%]">
        <div className="absolute -left-10 top-10 h-48 w-48 rounded-full bg-indigo-400/20 blur-[90px]" />
        <div className="absolute -right-8 bottom-10 h-56 w-56 rounded-full bg-sky-400/20 blur-[100px]" />

        <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
          <div className="absolute inset-0 bg-hero-grid bg-[length:42px_42px] opacity-35" />
          <div className="absolute right-8 top-8 h-28 w-28 rounded-full bg-sky-300/10 blur-3xl" />

          <div className="relative space-y-5">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black-100/70 px-4 py-3">
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <p className="text-sm font-medium text-white-500">backend.system</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black-100/80 p-5 font-mono shadow-2xl">
              <p className="text-sm text-emerald-300">$ deploy portfolio-api --profile huy</p>
              <div className="mt-5 space-y-3">
                {terminalLines.map((line) => (
                  <div key={line.key} className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] px-4 py-3">
                    <span className="text-sm text-white-500">{line.key}</span>
                    <span className="text-right text-sm font-semibold text-sky-200">{line.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white-500">Core stack</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featuredStack.map((tech) => (
                    <span key={tech.name} className="rounded-full border border-white/10 bg-black-300/70 px-3 py-1.5 text-sm text-white-700">
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-sky-300/20 bg-sky-400/10 p-5">
                <p className="text-sm text-white-500">Based in</p>
                <p className="mt-2 text-2xl font-bold text-white">Da Nang</p>
                <p className="mt-1 text-sm text-sky-100">Vietnam · remote friendly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
