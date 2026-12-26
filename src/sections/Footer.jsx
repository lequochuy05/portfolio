import { cvOptions, navLinks, profile, socialLinks } from '../constants/index.js';

const Footer = () => {
  return (
    <footer className="c-space relative z-10 mt-20 border-t border-white/10 pb-6 pt-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xl font-black text-white">{profile.alias}</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-white-500">Backend-focused developer building reliable APIs, realtime systems, and clean user workflows.</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-3 text-sm text-white-500">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="focus-ring rounded-full px-3 py-2 transition-colors hover:text-white">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-4">
          {socialLinks.map((icon) => (
            <a key={icon.name} href={icon.href} target="_blank" rel="noreferrer" className="social-icon group" aria-label={`Open ${icon.name} profile`}>
              <img src={icon.icon} alt="" className="h-1/2 w-1/2 opacity-70 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm font-medium tracking-wide text-white-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-3">
          {cvOptions.map((option) => (
            <a
              key={option.id}
              href={option.href}
              download={option.fileName}
              className="focus-ring rounded-full px-3 py-1.5 text-white-600 transition-colors hover:text-white"
            >
              {option.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="focus-ring w-fit rounded-full px-3 py-2 text-sky-300 transition-colors hover:text-sky-200">
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
