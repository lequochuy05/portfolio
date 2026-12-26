import { useEffect, useRef, useState } from 'react';

import { cvOptions } from '../constants/index.js';

const CvDownloadMenu = ({ containerClass = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className={`relative w-full sm:w-auto ${containerClass}`}>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="btn-dark w-full sm:w-auto"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls="cv-download-menu"
      >
        <svg
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span>Download CV</span>
        <svg
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div
          id="cv-download-menu"
          role="menu"
          aria-label="Choose CV version to download"
          className="absolute left-0 top-full z-30 mt-2 w-full rounded-2xl border border-white/10 bg-black-200/95 p-2 shadow-2xl backdrop-blur-xl sm:w-72"
        >
          {cvOptions.map((option) => (
            <a
              key={option.id}
              href={option.href}
              download={option.fileName}
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="focus-ring flex flex-col gap-0.5 rounded-xl px-4 py-3 transition-colors hover:bg-white/10"
            >
              <span className="text-sm font-semibold text-white">{option.label}</span>
              <span className="text-xs text-white-600">{option.subtitle}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default CvDownloadMenu;
