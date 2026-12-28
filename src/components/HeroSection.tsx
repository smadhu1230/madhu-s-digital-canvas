import { ArrowDown, ArrowRight, ArrowUpRight, Download, Github, Linkedin, Code2, Terminal, MapPin } from "lucide-react";
import profilePhoto from "@/assets/madhupic.jpeg";
import resume from "@/assets/RESUME Madhumitha S.pdf";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/madhumitha-s-18f/", icon: Linkedin },
  { name: "GitHub", href: "https://github.com/smadhu1230", icon: Github },
  { name: "HackerRank", href: "https://www.hackerrank.com/profile/12282madhu", icon: Terminal },
  { name: "LeetCode", href: "https://leetcode.com/u/o9F2OPfHYH/", icon: Code2 },
];

export default function HeroSection() {
  return (
    <section id="home" className="portfolio-hero">
      <div className="hero-grid-decoration" aria-hidden="true"/>
      <div className="hero-glow hero-glow-coral" aria-hidden="true"/>
      <div className="hero-glow hero-glow-cyan" aria-hidden="true"/>
      <div className="container hero-container">
        <div className="hero-layout">
          <div className="hero-content">
            <div className="hero-eyebrow hero-enter" style={{ animationDelay: "50ms" }}>
              <span className="status-dot" /> <span>Software developer · ECE undergraduate</span>
            </div>
            <h1 className="hero-name">
              <span className="hero-line"><span>Hi, I'm</span></span>
              <span className="hero-line hero-name-main"><span>Madhumitha</span></span>
              <span className="hero-line hero-name-accent"><span>Saravanan<span className="hero-period">.</span></span></span>
            </h1>
            <p className="hero-role hero-enter" style={{ animationDelay: "260ms" }}>AI enthusiast <span/> IEEE student leader <span/> Creative developer</p>
            <p className="hero-description hero-enter" style={{ animationDelay: "340ms" }}>
              ECE undergraduate passionate about software engineering, AI-driven applications and building impactful digital solutions. Experienced in web development, graphic design and technical leadership.
            </p>
            <div className="hero-actions hero-enter" style={{ animationDelay: "420ms" }}>
              <a className="hero-button hero-button-primary magnetic-action" href="#projects">Explore my work <ArrowRight size={19}/></a>
              <a className="hero-button hero-button-secondary magnetic-action" href={resume} download="Madhumitha_Resume.pdf"><Download size={18}/> Download CV</a>
              <a className="hero-contact" href="#contact">Contact <ArrowUpRight size={14}/></a>
            </div>
            <div className="hero-socials hero-enter" style={{ animationDelay: "500ms" }}>
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a href={href} key={name} target="_blank" rel="noopener noreferrer" title={name} aria-label={name}><Icon size={19}/></a>
              ))}
              <span className="hero-social-line"/>
              <span className="hero-location"><MapPin size={15}/> Chennai, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-orbit" aria-hidden="true"><i/><i/></div>
            <div className="portrait-frame">
              <div className="portrait-image">
                <img src={profilePhoto} alt="Madhumitha Saravanan" width={1254} height={1254} fetchPriority="high" />
              </div>
              <div className="portrait-caption">
                <div><strong>Madhumitha S.</strong><span>Developer &amp; designer</span></div>
                <span className="portrait-code" aria-hidden="true"><Code2 size={22}/></span>
              </div>
            </div>
            <div className="portrait-tag"><span className="status-dot"/> Engineering · Design · Leadership</div>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#projects" className="scroll-link"><span><ArrowDown size={17}/></span>Scroll to explore</a>
          <span className="hero-bottom-line"/>
          <span className="hero-location">Portfolio</span>
        </div>
      </div>
    </section>
  );
}
