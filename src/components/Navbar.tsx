import { ArrowUpRight, Menu, X, ChevronDown, Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Certifications", href: "#certifications" },
  { name: "Hackathons", href: "#hackathons" },
  { name: "Achievements", href: "#achievements" },
  { name: "Leadership", href: "#volunteering" },
  { name: "Coding profiles", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const primaryLinks = navLinks.slice(0, 4);
const extraLinks = navLinks.slice(4, -1);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "#home";
      const marker = Math.min(250, window.innerHeight * 0.35);
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = `#${section.id}`;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80) current = "#contact";
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setMoreOpen(false);
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setMoreOpen(false); setIsOpen(false);
      }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenus = () => { setIsOpen(false); setMoreOpen(false); };
  const link = ({ name, href }: typeof navLinks[number]) => (
    <a key={href} href={href} className={`portfolio-nav-link ${active === href ? "is-active" : ""}`} aria-current={active === href ? "location" : undefined} onClick={closeMenus}>{name}</a>
  );

  return (
    <header ref={header} className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-nav">
        <a href="#home" onClick={closeMenus} className="brand-mark" aria-label="Madhumitha home">
          <span className="brand-monogram" aria-hidden="true">M<span>.</span></span>
          <span className="brand-name">Madhu<span>mitha</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {primaryLinks.map(link)}
          <div className="more-nav">
            <button type="button" className={`portfolio-nav-link ${extraLinks.some(item => item.href === active) ? "is-active" : ""}`} onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen} aria-controls="more-navigation">
              More <ChevronDown size={14} className={moreOpen ? "rotate-180" : ""} />
            </button>
            {moreOpen && <div className="more-panel" id="more-navigation">{extraLinks.map(link)}</div>}
          </div>
        </nav>
        <div className="nav-actions">
          <a href="https://github.com/smadhu1230" target="_blank" rel="noreferrer" aria-label="GitHub" className="nav-social"><Github size={19}/></a>
          <a href="https://www.linkedin.com/in/madhumitha-s-18f/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="nav-social"><Linkedin size={19}/></a>
          <a href="#contact" className="nav-cta" onClick={closeMenus}>Let's talk <ArrowUpRight size={16}/></a>
        </div>
        <button type="button" className="mobile-toggle" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24}/> : <Menu size={24}/>}
        </button>
      </div>
      {isOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav">{navLinks.map(link)}</nav>}
      <div className="reading-progress" aria-hidden="true"><span/></div>
    </header>
  );
};

export default Navbar;
