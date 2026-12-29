import CvDownloadMenu from '../components/CvDownloadMenu.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { profile } from '../constants/index.js';

const NAME_LINES = (() => {
  const raw = [['Le', 'Quoc'], ['Huy']];
  let index = 0;

  return raw.map((words) =>
    words.map((word) => ({
      word,
      letters: word.split('').map((letter) => {
        const delay = `${(index * 0.07).toFixed(2)}s`;
        const key = `${word}-${index}`;
        index += 1;
        return { letter, delay, key };
      }),
    })),
  );
})();

const Hero = ({ introRevealed = true }) => {
  return (
    <section
      className="w-container relative z-10 flex min-h-[min(100svh,860px)] flex-col justify-center gap-6 pb-12 pt-24 sm:gap-8 sm:pb-16 sm:pt-28"
    >
      <h1
        aria-label={profile.name}
        className="display-font text-[clamp(60px,13vw,184px)] font-extrabold text-[#F4F6FF]"
      >
        {NAME_LINES.map((words, lineIndex) => (
          <span key={lineIndex} className="block">
            {words.map(({ word, letters }, wordIndex) => (
              <span key={word} className="inline-block whitespace-nowrap">
                {letters.map(({ letter, delay, key }) => (
                  <span
                    key={key}
                    className={introRevealed ? 'hero-char hero-char-active' : 'hero-char'}
                    style={{ animationDelay: delay }}
                    aria-hidden="true"
                  >
                    {letter}
                  </span>
                ))}
                {wordIndex < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <h2 className="display-font text-[clamp(28px,3.6vw,48px)] font-extrabold text-[#4DF3FF]">
        Backend developer
      </h2>

      <p className="max-w-[490px] text-[17px] leading-[1.7] text-[#AEB4D6] sm:text-[18px]">
        I build Java and Spring Boot APIs, realtime flows, and SQL databases that hold up when the orders pile in.
      </p>

      <div className="flex flex-col flex-wrap items-stretch gap-4 sm:flex-row sm:items-center">
        <MagneticButton href="#work" variant="hot">
          Explore my work
        </MagneticButton>
        <CvDownloadMenu />
      </div>
    </section>
  );
};

export default Hero;
