import { Download, Linkedin } from "lucide-react";
import { about, links, profile } from "@/data/profile";
import Button from "../atoms/Button";
import Text from "../atoms/Text";
import Reveal from "../molecules/Reveal";
import SectionTitle from "../molecules/SectionTitle";
import { BorderBeam } from "../ui/border-beam";

// Pequeño bloque de código decorativo (mismo estilo que el README de GitHub)
function CodeCard() {
  const k = "text-[#c678dd]"; // keyword
  const p = "text-[#e5c07b]"; // property
  const s = "text-[#98c379]"; // string
  const c = "text-[#7f848e]"; // comment

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141720] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="code ml-3 text-xs text-[var(--light-gray)]">about-me.js</span>
      </div>
      <pre className="code overflow-x-auto p-6 text-[13px] leading-7 text-slate-200 md:text-sm">
        <code>
          <span className={c}>{"// who am I?"}</span>{"\n"}
          <span className={k}>const</span> jsus = {"{"}{"\n"}
          {"  "}<span className={p}>role</span>: <span className={s}>&quot;Systems &amp; Computer Eng. Student&quot;</span>,{"\n"}
          {"  "}<span className={p}>location</span>: <span className={s}>&quot;Chiclayo, Peru&quot;</span>,{"\n"}
          {"  "}<span className={p}>focus</span>: [<span className={s}>&quot;Web&quot;</span>, <span className={s}>&quot;Mobile&quot;</span>, <span className={s}>&quot;Data&quot;</span>],{"\n"}
          {"  "}<span className={p}>learning</span>: [<span className={s}>&quot;Flutter&quot;</span>, <span className={s}>&quot;React Native&quot;</span>],{"\n"}
          {"  "}<span className={p}>stack</span>: {"{"}{"\n"}
          {"    "}<span className={p}>frontend</span>: [<span className={s}>&quot;React&quot;</span>, <span className={s}>&quot;Vue&quot;</span>, <span className={s}>&quot;Tailwind&quot;</span>],{"\n"}
          {"    "}<span className={p}>backend</span>: [<span className={s}>&quot;Flask&quot;</span>, <span className={s}>&quot;FastAPI&quot;</span>, <span className={s}>&quot;Spring&quot;</span>],{"\n"}
          {"    "}<span className={p}>mobile</span>: [<span className={s}>&quot;Java&quot;</span>, <span className={s}>&quot;Kotlin&quot;</span>],{"\n"}
          {"  "}{"}"},{"\n"}
          {"  "}<span className={p}>openToWork</span>: <span className={k}>true</span>,{"\n"}
          {"}"};
        </code>
      </pre>
      {/* Brillo en el borde: lento y en azul para que no distraiga */}
      <BorderBeam duration={14} size={140} colorFrom="#3B82F6" colorTo="#60A5FA" />
    </div>
  );
}

function AboutMeSection() {
  return (
    <section id="about" className="scroll-mt-20 py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-10">
        <Reveal>
          <SectionTitle eyebrow="About me" title="Code, coffee & continuous learning" ghost="About" />
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <CodeCard />
          </Reveal>

          <Reveal delay={0.1} className="flex min-w-0 flex-col gap-6">
            {about.paragraphs.map((text) => (
              <Text key={text}>{text}</Text>
            ))}

            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:grid-cols-2">
              {about.info.map((item) => (
                <div key={item.label}>
                  <dt className="code text-xs uppercase tracking-widest text-[var(--light-gray)]/70">{item.label}</dt>
                  <dd className={item.highlight ? "mt-1 font-medium text-emerald-400" : "mt-1 font-medium text-white"}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid grid-cols-2 gap-4">
              {about.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <Text as="span" type="kpi" className="text-[var(--blue-accent)]">
                    {stat.value}
                  </Text>
                  <Text as="p" type="span" className="mt-1">
                    {stat.label}
                  </Text>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button href={links.linkedin} variant="outline" icon={Linkedin}>
                View LinkedIn
              </Button>
              <Button href={profile.cv} variant="primary" icon={Download} download={profile.cvFileName}>
                Download CV
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default AboutMeSection;
