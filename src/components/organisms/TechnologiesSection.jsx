import { technologies } from "@/data/profile";
import TechnologyCard from "../molecules/TechnologyCard";
import Reveal from "../molecules/Reveal";
import SectionTitle from "../molecules/SectionTitle";
import { Marquee } from "../ui/marquee";

function TechnologiesSection() {
  const half = Math.ceil(technologies.length / 2);
  const firstRow = technologies.slice(0, half);
  const secondRow = technologies.slice(half);

  return (
    <section id="stack" className="scroll-mt-20 bg-[#0b0d12] py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-10">
        <Reveal>
          <SectionTitle
            eyebrow="Tech stack"
            title="Languages & tools"
            ghost="Stack"
            align="center"
            subtitle="The technologies I've used in academic, personal and professional projects."
          />
        </Reveal>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-2 overflow-hidden">
        <Marquee pauseOnHover repeat={2} className="[--duration:45s]">
          {firstRow.map((tech) => (
            <TechnologyCard key={tech.name} technology={tech} />
          ))}
        </Marquee>
        <Marquee pauseOnHover reverse repeat={2} className="[--duration:45s]">
          {secondRow.map((tech) => (
            <TechnologyCard key={tech.name} technology={tech} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-[#0b0d12]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-[#0b0d12]" />
      </div>
    </section>
  );
}

export default TechnologiesSection;
