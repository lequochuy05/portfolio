import { useState } from 'react';

import { navLinks, profile } from '../constants/index.js';

const NavItems = ({ onClick = () => {} }) => (
  <ul className="nav-ul">
    {navLinks.map((item) => (
      <li key={item.id} className="nav-li">
        <a href={item.href} className="nav-li_a" onClick={onClick}>
          {item.name}
        </a>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((current) => !current);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-4 z-50 flex justify-center px-4 sm:px-10">
      <div className="pointer-events-auto relative w-full max-w-5xl rounded-full border border-white/10 bg-black-200/80 shadow-[0_0_24px_rgba(56,189,248,0.14)] backdrop-blur-xl">
        <div className="mx-auto flex items-center justify-between px-5 py-3 sm:px-6">
          <a href="#home" className="focus-ring flex items-center gap-2 rounded-full px-2 py-1 text-xl font-extrabold text-neutral-200 transition-colors hover:text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sky-400 text-sm font-black text-black shadow-[0_0_20px_rgba(56,189,248,0.35)]">
              H
            </span>
            <span>{profile.alias}</span>
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            className="focus-ring flex rounded-full p-2 text-neutral-400 transition-colors hover:text-white sm:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <img src={isOpen ? '/assets/close.svg' : '/assets/menu.svg'} alt="" className="h-6 w-6" />
          </button>

          <nav className="hidden sm:flex" aria-label="Primary navigation">
            <NavItems />
          </nav>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`nav-sidebar pointer-events-auto ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        {isOpen && (
          <nav className="p-5" aria-label="Mobile navigation">
            <NavItems onClick={closeMenu} />
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
