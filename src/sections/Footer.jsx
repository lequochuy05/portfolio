const Footer = () => {
  return (
    <footer className="c-space pt-8 pb-6 border-t border-white/10 flex justify-between items-center flex-wrap gap-5 mt-20 relative z-10">
      <div className="flex gap-4">
        {[
          { src: '/assets/github.svg', alt: 'github', href: 'https://github.com/lequochuy05' },
          { src: '/assets/facebook.svg', alt: 'Facebook', href: 'https://www.facebook.com/lqh205' }
        ].map((icon, idx) => (
          <a key={idx} href={icon.href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full flex justify-center items-center bg-black-200 border border-white/10 hover:bg-sky-400/10 hover:border-sky-400/30 transition-all cursor-pointer group">
            <img src={icon.src} alt={icon.alt} className="w-1/2 h-1/2 opacity-70 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
      </div>

      <p className="text-white-500 font-medium tracking-wide">
        © {new Date().getFullYear()} WucHuy.
      </p>
    </footer>
  );
};

export default Footer;
