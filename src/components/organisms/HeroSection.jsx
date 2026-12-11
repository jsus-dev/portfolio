import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import profilePhoto from "../../assets/profile_complete.webp";
import { profile } from "@/data/profile";
import Button from "../atoms/Button";
import SocialLinks from "../molecules/SocialLinks";
import { TypingAnimation } from "../ui/typing-animation";

const ARCH_COLOR = "#2E261F";

function HeroSection() {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section id="home" className="hero-bg relative flex min-h-screen flex-col overflow-hidden pt-28 lg:pt-20">
      {/* Redes en vertical (solo escritorio) */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
        className="absolute top-1/2 left-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 xl:left-10 lg:flex"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--blue-accent)]" aria-hidden="true" />
        <span className="h-24 w-px bg-gradient-to-b from-[var(--blue-accent)]/60 to-[var(--neutral-gray)]" aria-hidden="true" />
        <SocialLinks className="flex-col" size="sm" />
      </motion.div>

      <div className="container relative mx-auto grid flex-1 gap-12 px-6 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8 lg:pl-24 xl:pl-28">
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="self-center lg:pb-16"
        >
          <p className="code mb-4 flex items-center gap-3 text-sm tracking-[0.25em] text-[var(--light-gray)] uppercase md:text-base">
            <span className="h-2 w-2 rounded-full bg-[var(--blue-accent)]" aria-hidden="true" />
            Hi, I&apos;m
          </p>

          <h1 className="text-6xl font-bold leading-[1] tracking-tight text-white md:text-7xl xl:text-8xl">
            {firstName} <span className="text-[var(--blue-accent)]">{rest.join(" ")}</span>
          </h1>

          <div className="code mt-5 h-9 text-xl text-[var(--blue-light)] md:h-10 md:text-2xl">
            <TypingAnimation words={profile.roles} loop pauseDelay={1600} className="leading-[inherit]" />
          </div>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--light-gray)]">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#projects" variant="primary" size="lg" iconRight={ArrowRight}>
              View projects
            </Button>
            <Button href="#contact" variant="outline" size="lg" icon={MessageSquare}>
              Let&apos;s talk
            </Button>
          </div>

          {/* Redes en horizontal (móvil / tablet) */}
          <SocialLinks className="mt-10 lg:hidden" />
        </motion.div>

        {/* Foto con arco */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="hero-photo relative mx-auto w-full max-w-[22rem] self-end sm:max-w-[26rem] lg:mx-0 lg:justify-self-end"
        >
          {/* Brillo azul detrás */}
          <div
            className="absolute inset-x-[10%] bottom-0 h-[70%] rounded-full bg-[var(--blue-accent)]/25 blur-3xl"
            aria-hidden="true"
          />

          {/* Contorno del arco */}
          <div
            className="absolute inset-x-[4%] bottom-0 h-[82%] rounded-t-full border border-b-0 border-[var(--blue-accent)]/30"
            aria-hidden="true"
          />

          {/* Arco */}
          <div
            className="absolute inset-x-[8%] bottom-0 h-[78%] overflow-hidden rounded-t-full"
            style={{ backgroundColor: ARCH_COLOR }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] to-transparent" />
          </div>

          {/* Puntos decorativos */}
          <div
            className="absolute top-[18%] right-0 h-24 w-24 bg-[radial-gradient(var(--blue-light)_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-40"
            aria-hidden="true"
          />

          <img
            src={profilePhoto}
            alt={`Portrait of ${profile.name}`}
            className="relative block w-full select-none"
            fetchPriority="high"
            draggable="false"
          />

          {/* Tarjeta: disponibilidad */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
            className="absolute right-0 bottom-[22%] flex items-center gap-3 rounded-xl border border-white/10 bg-[#141720]/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-4"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-[var(--light-gray)]">Available for</span>
              <span className="block text-sm font-semibold text-white">Freelance & Jobs</span>
            </span>
          </motion.div>

        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[var(--light-gray)] transition-colors hover:text-white lg:left-[40%] md:block"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}

export default HeroSection;
