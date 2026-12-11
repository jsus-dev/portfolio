import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { links } from "@/data/profile";

const socials = [
  { label: "GitHub", href: links.github, icon: Github },
  { label: "LinkedIn", href: links.linkedin, icon: Linkedin },
  { label: "Email", href: links.email, icon: Mail },
  { label: "WhatsApp", href: links.whatsapp, icon: MessageCircle },
];

/** Fila de íconos redondos con las redes. */
function SocialLinks({ className, size = "md" }) {
  const box = size === "sm" ? "h-10 w-10" : "h-11 w-11";
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {socials.map(({ label, href, icon: Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                box,
                "flex items-center justify-center rounded-full border border-[var(--neutral-gray)] text-[var(--light-gray)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--blue-accent)] hover:text-white hover:bg-[var(--blue-accent)]/10"
              )}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default SocialLinks;
