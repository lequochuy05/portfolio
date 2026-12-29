import { workExperiences } from '../constants/index.js';

const WorkExperience = () => {
  return (
    <section id="experience" className="w-container scroll-mt-24 py-16">
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#9A85FF]">
          Journey
        </p>
        <h2 className="display-font text-balance text-[clamp(40px,6.5vw,84px)] font-extrabold text-[#F4F6FF]">
          Experience
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {workExperiences.map((item) => (
          <article
            key={item.id}
            className="flex flex-col gap-4 rounded-[32px] border border-white/15 bg-[#0B0D1C] p-7 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className="display-font text-4xl font-extrabold tabular-nums"
                style={{ color: item.accent }}
                aria-hidden="true"
              >
                {item.step}
              </span>
              <span className="rounded-full border border-white/15 bg-[#171A33] px-3 py-1 text-xs font-semibold text-[#AEB4D6]">
                {item.duration}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="display-font text-2xl font-extrabold leading-tight text-[#F4F6FF]">
                {item.name}
              </h3>
              <p className="text-sm font-semibold" style={{ color: item.accent }}>
                {item.pos}
              </p>
            </div>

            <p className="text-[15px] leading-[1.7] text-[#AEB4D6]">{item.title}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
