import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  tag: string;
  title: string;
  subtitle: string;
};

export default function SectionHeading({
  index,
  tag,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <Reveal className="text-center mb-14 sm:mb-20">
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-accent border border-accent/25 bg-accent/10 rounded-full px-4 py-1.5 mb-5">
        <span className="text-accent/70">{index}</span>
        {tag}
      </span>
      <h2 className="font-hero text-5xl sm:text-6xl lg:text-7xl text-white mb-4 tracking-wide leading-none">
        {title}
      </h2>
      <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
        {subtitle}
      </p>
    </Reveal>
  );
}
