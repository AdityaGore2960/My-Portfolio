import { Briefcase, Github, ExternalLink } from "lucide-react";

const experiences = [
  {
    Name: "Co-Founder & Full Stack Developer",
    company: "DigitalKroft (Freelance Web & Software Services) • Remote",
    duration: "2025 – Present",
    desc: "Delivered 10+ full-stack web applications and client platforms for 10+ clients, handling end-to-end requirements, frontend and backend development, and deployment using React.js, Node.js, Express.js, MongoDB, and Firebase.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase"],
    github: "https://github.com/AdityaGore2960",
    live: "#",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 border-t-2 border-charcoal scroll-mt-20"
      aria-labelledby="experience-heading"
    >
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-3">
        03 — Technical Experience
      </p>
      <h2
        id="experience-heading"
        className="font-serif font-black text-charcoal leading-tight mb-12"
        style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
      >
        Explore my <span className="text-accent">work.</span>
      </h2>

      <div className="grid grid-cols-1 gap-7">
        {experiences.map((exp, idx) => (
          <article
            key={idx}
            className="group relative flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-gray-200 shadow-md rounded-xl p-7 hover:border-accent/30 hover:shadow-xl transition-all duration-300 bg-white w-full"
          >
            {/* Left content */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4 text-accent">
                <Briefcase size={20} />
                <span className="text-[10px] font-black uppercase tracking-[0.25em] px-2.5 py-1 rounded-sm bg-accent/10">
                  {exp.duration}
                </span>
              </div>

              <h3 className="font-sans font-black text-charcoal text-xl mb-1 group-hover:text-accent transition-colors duration-200">
                {exp.Name}
              </h3>
              <p className="text-sm font-bold text-mid-gray mb-3">{exp.company}</p>
              <p className="text-mid-gray text-sm leading-relaxed">{exp.desc}</p>
            </div>

            {/* Right: Stack pills + Links */}
            <div className="flex flex-col md:items-end gap-5 md:max-w-xs md:flex-shrink-0">
              <div className="flex flex-wrap md:justify-end gap-2">
                {exp.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-page-bg text-charcoal rounded-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={exp.github}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-4 py-2 border border-gray-200 rounded-md text-charcoal hover:border-accent hover:text-accent transition-all duration-300"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href={exp.live}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-4 py-2 bg-charcoal text-white rounded-md hover:bg-accent hover:shadow-md transition-all duration-300"
                >
                  <ExternalLink size={14} />
                  <span>Live</span>
                </a>
              </div>
            </div>

            {/* Hover accent bar */}
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
