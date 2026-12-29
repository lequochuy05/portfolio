import { useEffect, useState } from 'react';

import { navLinks, profile } from '../constants/index.js';

const NavItems = ({ onClick = () => {}, mobile = false }) => (
  <ul className={mobile ? 'flex flex-col items-stretch gap-2' : 'flex items-center gap-7'}>
    {navLinks.map((item) => (
      <li key={item.id}>
        <a
          href={item.href}
          onClick={onClick}
          className={`focus-ring block rounded-full font-semibold text-[#F4F6FF] transition-colors hover:text-[#4DF3FF] ${
            mobile ? 'px-4 py-3 text-base hover:bg-white/5' : 'px-1 py-1 text-[15px]'
          }`}
        >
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

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header
      data-menu-open={isOpen ? 'true' : 'false'}
      className="site-navbar fixed inset-x-0 top-1 z-40 border-b border-white/[0.06] bg-[#05060F]/75 backdrop-blur-md"
    >
      <div className="w-container flex items-center justify-between py-4">
        <a
          href="#home"
          onClick={closeMenu}
          className="display-font focus-ring rounded-lg text-[24px] font-extrabold text-[#F4F6FF] transition-colors hover:text-[#4DF3FF]"
        >
          {profile.alias}
        </a>

        <button
          type="button"
          onClick={toggleMenu}
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] md:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <img
            src={isOpen ? '/assets/close.svg' : '/assets/menu.svg'}
            alt=""
            width="20"
            height="20"
            className="h-5 w-5"
          />
        </button>

        <nav className="hidden md:flex" aria-label="Primary navigation">
          <NavItems />
        </nav>
      </div>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0B0D1C]/95 backdrop-blur-xl md:hidden"
        >
          <nav className="w-container py-4" aria-label="Mobile navigation">
            <NavItems onClick={closeMenu} mobile />
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
