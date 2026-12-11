import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/profile";
import Reveal from "../molecules/Reveal";
import SectionTitle from "../molecules/SectionTitle";

function Timeline({ title, icon: Icon, items }) {
  return (
    <div>
      <h3 className="mb-8 flex items-center gap-3 text-2xl font-semibold text-white">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--blue-accent)]/15 text-[var(--blue-light)]">
          <Icon size={20} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ol className="relative ml-5 border-l border-[var(--neutral-gray)]">
        {items.map((item) => (
          <li key={item.title + item.place} className="relative mb-8 pl-8 last:mb-0">
            <span
              className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--blue-accent)] bg-[#0f1117]"
              aria-hidden="true"
            />
            <span className="code text-sm text-[var(--blue-light)]">{item.period}</span>
            <h4 className="mt-1 text-lg font-semibold text-white">{item.title}</h4>
            <p className="text-[var(--light-gray)]">{item.place}</p>
            {item.description && (
              <p className="mt-2 leading-relaxed text-[var(--light-gray)]/80">{item.description}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 bg-[#0b0d12] py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-10">
        <Reveal>
          <SectionTitle eyebrow="Background" title="Experience & Education" ghost="Journey" />
        </Reveal>
        <div className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <Timeline title="Experience" icon={Briefcase} items={experience} />
          </Reveal>
          <Reveal delay={0.1}>
            <Timeline title="Education" icon={GraduationCap} items={education} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
