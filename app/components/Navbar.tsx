
"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll(
      ".desktop-portfolio [data-nav-section]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(
              (entry.target as HTMLElement).dataset.navSection || "home"
            );
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "-20% 0px -65% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const linkClass = (section: string) =>
    active === section
      ? "relative text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-white"
      : "text-zinc-400 transition hover:text-white";

  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (section: string) => {
    if (section === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      setActive("home");
      closeMenu();
      return;
    }

    const targets = document.querySelectorAll(
      `[id="${section}"]`
    );

    const target = Array.from(targets).find(
      (element) => element.getClientRects().length > 0
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActive(section);
    }

    closeMenu();
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-transparent lg:border-zinc-900 lg:bg-black/40 lg:backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8 lg:py-5">

        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="hidden text-2xl font-bold tracking-wide text-white lg:block"
        >
          ROHAN THAKUR
        </button>

        <div className="hidden items-center gap-8 text-sm lg:flex">
          <button type="button" onClick={() => scrollToSection("about")} className={linkClass("about")}>About</button>
          <button type="button" onClick={() => scrollToSection("experience")} className={linkClass("experience")}>Experience</button>
          <button type="button" onClick={() => scrollToSection("skills")} className={linkClass("skills")}>Skills</button>
          <button type="button" onClick={() => scrollToSection("projects")} className={linkClass("projects")}>Projects</button>
          <button type="button" onClick={() => scrollToSection("certifications")} className={linkClass("certifications")}>Certifications</button>
          <button type="button" onClick={() => scrollToSection("contact")} className={linkClass("contact")}>Contact</button>

          <a
            href="/Rohan_Thakur_Resume___.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition hover:text-zinc-400"
          >
            View Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="ml-auto flex h-11 w-11 items-center justify-center text-4xl text-white drop-shadow-lg lg:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-zinc-800 bg-black/95 px-7 pb-7 pt-5 lg:hidden">
          <div className="flex flex-col gap-6 text-base text-white">
            <button type="button" className="text-left" onClick={() => scrollToSection("about")}>About</button>
            <button type="button" className="text-left" onClick={() => scrollToSection("experience")}>Experience</button>
            <button type="button" className="text-left" onClick={() => scrollToSection("skills")}>Skills</button>
            <button type="button" className="text-left" onClick={() => scrollToSection("projects")}>Projects</button>
            <button type="button" className="text-left" onClick={() => scrollToSection("certifications")}>Certifications</button>
            <button type="button" className="text-left" onClick={() => scrollToSection("contact")}>Contact</button>

            <a
              href="/Rohan_Thakur_Resume___.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              View Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
