import { ArrowUp } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import SocialLinks from "../molecules/SocialLinks";

function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container mx-auto flex flex-col items-center gap-8 px-6 md:px-10">
        <a href="#home" aria-label="Go to top">
          <img src="/jsus_dev_logo.png" alt="jsus.dev" className="h-14 w-auto" />
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="code text-sm text-[var(--light-gray)] transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks size="sm" className="justify-center" />
        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-[var(--light-gray)]/70 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#home" className="flex items-center gap-2 transition-colors hover:text-white">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
