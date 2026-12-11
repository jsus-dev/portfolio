import { ChartColumn, Globe, Server, Smartphone } from "lucide-react";
import { services } from "@/data/profile";
import Reveal from "../molecules/Reveal";
import SectionTitle from "../molecules/SectionTitle";

// Si agregas un servicio con otro ícono, impórtalo arriba y súmalo aquí
const icons = { ChartColumn, Globe, Server, Smartphone };

function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-10">
        <Reveal>
          <SectionTitle
            eyebrow="What I do"
            title="How I can help"
            ghost="Services"
            subtitle="From the first sketch to a deployed product: these are the areas where I add the most value."
          />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[service.icon] || Globe;
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <article className="group h-full rounded-2xl border border-[var(--neutral-gray)] bg-[#141720] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--blue-accent)]/50">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--blue-accent)]/15 text-[var(--blue-light)] transition-colors duration-300 group-hover:bg-[var(--blue-accent)] group-hover:text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mb-3 text-xl font-semibold text-white">{service.title}</h3>
                  <p className="leading-relaxed text-[var(--light-gray)]">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
