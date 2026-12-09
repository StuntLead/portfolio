"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { container } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
const sectionIds = sections.map((s) => s.id);

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const active = useActiveSection(sectionIds);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes.
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const isDark = resolvedTheme === "dark";

  // The new theme grows out of the button as a circle, when the browser supports view transitions.
  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  const href = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-9 w-9 place-items-center rounded-full text-graphite transition-colors hover:bg-surface hover:text-ink"
    >
      {mounted ? isDark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} /> : null}
    </button>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-sm transition-colors",
        scrolled || open ? "border-rule" : "border-transparent",
      )}
    >
      <div className={cn(container, "flex h-16 items-center justify-between gap-6")}>
        <Link href="/" className="font-medium tracking-tight hover:text-ledger">
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-meta md:flex">
          {sections.map((s) => (
            <Link
              key={s.id}
              href={href(s.id)}
              aria-current={active === s.id ? "true" : undefined}
              className={cn("transition-colors hover:text-ink", active === s.id ? "text-ink" : "text-graphite")}
            >
              {s.label}
            </Link>
          ))}
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-graphite transition-colors hover:text-ink">
              CV (PDF)
            </a>
          )}
          {themeButton}
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          {themeButton}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-full text-graphite hover:text-ink"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-rule bg-paper md:hidden">
          <ul className={cn(container, "flex flex-col py-3")}>
            {sections.map((s) => (
              <li key={s.id}>
                <Link href={href(s.id)} onClick={() => setOpen(false)} className="block py-2.5 text-lede font-serif">
                  {s.label}
                </Link>
              </li>
            ))}
            {profile.resumeUrl && (
              <li>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="block py-2.5 text-lede font-serif">
                  CV (PDF)
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
