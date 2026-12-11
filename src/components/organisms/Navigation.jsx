import { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/navbar";
import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import Button from "../atoms/Button";

const sectionIds = navItems.map((item) => item.href.slice(1));
// "Contact" va como botón destacado, no como link del menú de escritorio
const desktopItems = navItems.filter((item) => item.href !== "#contact");

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  return (
    <Navbar
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      maxWidth="xl"
      height="4.5rem"
      classNames={{
        base: "fixed top-0 bg-[#0f1117]/75 backdrop-blur-md border-b border-white/10",
        wrapper: "px-6 md:px-10",
      }}
    >
      <NavbarBrand>
        <a href="#home" aria-label="Go to top">
          <img src="/jsus_dev_logo.png" alt="jsus.dev" className="h-11 w-auto object-contain md:h-12" />
        </a>
      </NavbarBrand>

      <NavbarContent className="hidden gap-7 lg:flex" justify="center">
        {desktopItems.map((item) => {
          const isActive = active === item.href.slice(1);
          return (
            <NavbarItem key={item.href} isActive={isActive}>
              <a
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "code group relative py-2 text-sm transition-colors duration-300",
                  isActive ? "text-white" : "text-[var(--light-gray)] hover:text-white"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-0.5 bg-[var(--blue-accent)] transition-all duration-500 ease-out",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </a>
            </NavbarItem>
          );
        })}
      </NavbarContent>

      <NavbarContent justify="end" className="gap-3">
        <NavbarItem className="hidden sm:flex">
          <Button href="#contact" variant="primary" size="sm" icon={MessageSquare}>
            Let&apos;s talk
          </Button>
        </NavbarItem>
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="text-white lg:hidden"
        />
      </NavbarContent>

      {/* Menú del celular */}
      <NavbarMenu className="bg-[#0f1117]/95 pt-6">
        {navItems.map((item) => (
          <NavbarMenuItem key={item.href}>
            <a
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                "code block py-3 text-lg",
                active === item.href.slice(1) ? "text-[var(--blue-light)]" : "text-white"
              )}
            >
              {item.label}
            </a>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}

export default Navigation;
