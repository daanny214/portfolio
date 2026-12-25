import Image from "next/image";
import { FileText, Github, Info, Linkedin, Mail, Play } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "../lib/site";

const marqueeTech = [
  "React Native",
  "Expo",
  "TypeScript",
  "Next.js",
  "Supabase",
  "PostgreSQL",
  "Python",
  "pandas",
  "FastAPI",
  "Git",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-black pt-24"
    >
      {/* Portrait on the right, fading into the dark like a film poster */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
        <Image
          src="/profile.png"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 58vw, 100vw"
          className="object-cover object-top opacity-45 md:opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/60" />
      </div>
      {/* Accent glow behind the name */}
      <div className="absolute -bottom-40 -left-40 w-160 h-160 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16 sm:pb-24">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-accent-soft text-sm font-semibold mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Available for freelance & full-time roles
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="font-hero text-[5.5rem] sm:text-[8rem] lg:text-[10rem] leading-[0.85] tracking-wide text-white">
            Daniel
            <br />
            <span className="text-accent">Isiyemi</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-5 text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-gray-200">
            Mobile & full-stack developer · {site.location}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-gray-400 leading-relaxed">
            I build mobile apps with React Native and Expo, the backends behind them, and lately
            AI tools that do real work for small businesses.
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-base font-bold text-black hover:bg-white/80 transition-colors"
            >
              <Play size={18} className="fill-black" />
              View Projects
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-bold text-black hover:bg-accent-strong transition-colors"
            >
              <FileText size={18} />
              View Resume
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-md bg-white/20 px-6 py-3 text-base font-bold text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
            >
              <Info size={18} />
              More Info
            </a>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-8 flex gap-3">
            {[
              { icon: Github, href: site.github, label: "GitHub" },
              { icon: Linkedin, href: site.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${site.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center rounded-md border border-white/15 text-gray-400 hover:text-accent hover:border-accent/60 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Tech marquee */}
      <div className="relative z-10 marquee overflow-hidden border-y border-white/5 bg-black/60 py-4 mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-10">
          {[...marqueeTech, ...marqueeTech].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-10 font-hero text-xl tracking-wider text-gray-500"
            >
              {tech}
              <span className="w-1.5 h-1.5 rotate-45 bg-accent/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
