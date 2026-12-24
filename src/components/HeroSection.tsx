
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Code2,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/madhupic.jpeg";
import resume from "@/assets/RESUME Madhumitha S.pdf";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/madhumitha-s-18f/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/smadhu1230",
    icon: Github,
  },
  {
    name: "HackerRank",
    href: "https://www.hackerrank.com/profile/12282madhu",
    icon: Terminal,
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/o9F2OPfHYH/",
    icon: Code2,
  },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-28 pb-16"
    >
      {/* Background decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full border border-secondary/20 pointer-events-none" />

      <div className="absolute bottom-1/4 left-1/4 w-32 h-32 rounded-full border border-primary/10 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">

            <div className="motion-safe:animate-fade-up">

              <p className="text-secondary font-medium mb-4 tracking-widest uppercase text-sm">
                Welcome to my portfolio
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold mb-5 leading-tight">
                Hello, I'm
                <br />
                <span className="text-primary">
                  MADHUMITHA S
                </span>
              </h1>

              <p className="text-xl md:text-2xl font-medium text-foreground/90 mb-3">
                Software Developer
              </p>

              <p className="text-secondary text-sm md:text-base font-medium mb-6">
                AI Enthusiast · IEEE Student Leader
              </p>

              <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed text-base md:text-lg">
                ECE undergraduate passionate about software engineering,
                AI-driven applications, and building impactful digital
                solutions. Experienced in web development, Graphic designing,
                and technical leadership.
              </p>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start motion-safe:animate-fade-up">

              <Button size="lg" className="group glow-primary" asChild>
                <a href="#projects">
                  View Projects
                  <ArrowRight
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                    size={18}
                  />
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-muted-foreground/30 hover:border-primary"
                asChild
              >
                <a href={resume} download="Madhumitha_Resume.pdf">
                  <Download className="mr-2" size={18} />
                  Download CV
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-muted-foreground/30 hover:border-secondary"
                asChild
              >
                <a href="#contact">
                  Contact Me
                </a>
              </Button>

            </div>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-8">

              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}

            </div>

          </div>

          {/* Right - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center motion-safe:animate-fade-in">

            <div className="relative">

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl scale-95" />

              {/* Profile Photo */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-muted shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Madhumitha Saravanan"
                  className="w-full h-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>

              {/* Decorative Rings */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border border-secondary/40 motion-safe:animate-float pointer-events-none" />

              <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-full border border-primary/40 pointer-events-none" />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
