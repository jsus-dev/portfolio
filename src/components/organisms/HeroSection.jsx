import { ArrowRight, ChevronDown, MapPin, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import profilePhoto from "../../assets/profile.webp";
import { profile } from "@/data/profile";
import Button from "../atoms/Button";
import SocialLinks from "../molecules/SocialLinks";
import { TypingAnimation } from "../ui/typing-animation";

function HeroSection() {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section id="home" className="hero-bg relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      <div className="container relative mx-auto grid items-center gap-14 px-6 md:px-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-[var(--light-gray)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Available for freelance & job opportunities
          </span>

          <p className="code mb-3 text-lg text-[var(--light-gray)] md:text-xl">Hi, I&apos;m</p>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
            {firstName} <span className="text-[var(--blue-accent)]">{rest.join(" ")}</span>
          </h1>

          <div className="code mt-4 h-10 text-2xl text-white md:h-12 md:text-3xl">
            <TypingAnimation words={profile.roles} loop pauseDelay={1600} className="leading-[inherit]" />
          </div>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--light-gray)]">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="#projects" variant="primary" size="lg" iconRight={ArrowRight}>
              View projects
            </Button>
            <Button href="#contact" variant="outline" size="lg" icon={MessageSquare}>
              Let&apos;s talk
            </Button>
          </div>

          <SocialLinks className="mt-10" />
        </motion.div>

        {/* Foto */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative order-1 mx-auto w-64 sm:w-80 lg:order-2 lg:w-[26rem]"
        >
          <div className="absolute inset-0 -z-0 scale-110 rounded-full bg-[var(--blue-accent)]/30 blur-3xl" aria-hidden="true" />
          <div className="absolute -inset-3 rounded-full border border-dashed border-[var(--blue-accent)]/40" aria-hidden="true" />
          <div className="relative aspect-square overflow-hidden rounded-full border-4 border-[var(--blue-accent)]/70 bg-[#1A1D27]">
            <img
              src={profilePhoto}
              alt={`Portrait of ${profile.name}`}
              className="h-full w-full object-cover object-[50%_25%]"
              fetchPriority="high"
            />
          </div>
          <div className="absolute -bottom-2 left-0 flex items-center gap-2 rounded-xl border border-white/10 bg-[#141720]/90 px-4 py-3 text-sm text-white shadow-xl backdrop-blur sm:left-2">
            <MapPin size={16} className="text-[var(--blue-light)]" aria-hidden="true" />
            {profile.location}
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[var(--light-gray)] transition-colors hover:text-white md:block"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}

export default HeroSection;
