import { cvOptions, navLinks, profile, socialLinks } from '../constants/index.js';

const Footer = () => {
  return (
    <footer className="w-container pb-10 pt-8">
      <div className="flex flex-col gap-8 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="display-font text-2xl font-extrabold text-[#F4F6FF]">{profile.alias}</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[#AEB4D6]">
            Backend-focused developer building Java, Spring Boot, SQL, and realtime systems.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-4 text-sm font-semibold text-[#AEB4D6]">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="focus-ring rounded-full px-2 py-1 transition-colors hover:text-[#4DF3FF]"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-3">
          {socialLinks.map((icon) => (
            <a
              key={icon.name}
              href={icon.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${icon.name} profile`}
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B0D1C] transition-colors hover:border-[#4DF3FF]/60 hover:bg-[#171A33]"
            >
              <img src={icon.icon} alt="" width="20" height="20" className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#AEB4D6] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4">
          {cvOptions.map((option) => (
            <a
              key={option.id}
              href={option.href}
              download={option.fileName}
              className="focus-ring rounded-full px-2 py-1 font-semibold text-[#F4F6FF] transition-colors hover:text-[#4DF3FF]"
            >
              {option.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="focus-ring rounded-full px-2 py-1 font-semibold text-[#4DF3FF] hover:underline"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
