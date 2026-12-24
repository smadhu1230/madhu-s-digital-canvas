
import {
  Code2,
  Brain,
  Users,
  Palette,
  GraduationCap,
} from "lucide-react";
import type { ReactNode } from "react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-secondary font-medium mb-2 tracking-wider uppercase text-sm">
            Get to know me
          </p>

          <h2 className="section-title">
            About <span className="text-primary">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Professional Biography */}
          <div className="space-y-6">

            <p className="text-foreground/85 leading-relaxed text-lg">
              I am an Electronics and Communication Engineering
              undergraduate at
              <span className="text-primary font-medium">
                {" "}Panimalar Engineering College, Chennai
              </span>
              <span className="text-secondary font-medium">
                {" "}(2023–2027)
              </span>.
            </p>

            <p className="text-foreground/75 leading-relaxed">
              With hands-on experience in software development,
              frontend technologies, UI/UX design, and IoT, I am
              passionate about building innovative and user-centric
              digital solutions. I am particularly interested in
              exploring artificial intelligence and emerging
              technologies to solve real-world challenges.
            </p>

            <p className="text-foreground/75 leading-relaxed">
              Beyond technology, I actively contribute to IEEE
              through leadership, technical initiatives, and community
              engagement. My journey combines engineering, creativity,
              research, and continuous learning with a commitment to
              creating meaningful impact.
            </p>

            {/* Professional Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">

              <QuickFact
                icon={<Code2 size={22} />}
                label="Career Focus"
                value="Software Engineering"
              />

              <QuickFact
                icon={<Brain size={22} />}
                label="Technical Interest"
                value="Artificial Intelligence"
              />

              <QuickFact
                icon={<Users size={22} />}
                label="Leadership"
                value="IEEE Student Leader"
              />

              <QuickFact
                icon={<Palette size={22} />}
                label="Creative Interest"
                value="Graphic & UI/UX Design"
              />

            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6">

            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-primary" size={28} />

              <h3 className="text-2xl font-display font-semibold">
                Education
              </h3>
            </div>

            <div className="relative border-l-2 border-muted pl-8 space-y-8">

              <TimelineItem
                year="2023 – 2027"
                title="B.E. Electronics and Communication Engineering"
                institution="Panimalar Engineering College, Chennai"
                description="Developing a strong foundation in electronics, communication systems, programming, and emerging technologies through academic learning, research, and practical projects."
                status="Pursuing"
              />

              <TimelineItem
                year="2021 – 2023"
                title="Higher Secondary Education"
                institution="Maharishi Vidya Mandir, Hosur, Tamil Nadu"
                description="Completed higher secondary education with a strong foundation in Mathematics, Science, and analytical problem-solving."
                status="Completed"
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/* Professional Highlight Card */
const QuickFact = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) => (
  <div className="group bg-card rounded-xl p-4 border border-border card-glow hover:border-primary/40 transition-all duration-300">

    <div className="flex items-center gap-3">

      <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-muted-foreground mb-1">
          {label}
        </p>

        <p className="text-sm font-semibold text-foreground">
          {value}
        </p>
      </div>

    </div>
  </div>
);

/* Education Timeline Card */
const TimelineItem = ({
  year,
  title,
  institution,
  description,
  status,
}: {
  year: string;
  title: string;
  institution: string;
  description: string;
  status: string;
}) => (
  <div className="relative">

    {/* Timeline Dot */}
    <div className="absolute -left-[41px] top-2 w-4 h-4 rounded-full bg-primary border-4 border-background" />

    <div className="bg-card rounded-xl p-6 border border-border card-glow hover:border-primary/30 transition-all duration-300">

      {/* Year and Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">

        <span className="text-secondary text-sm font-semibold">
          {year}
        </span>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            status === "Pursuing"
              ? "bg-secondary/10 text-secondary"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {status}
        </span>

      </div>

      <h4 className="text-lg font-semibold leading-snug">
        {title}
      </h4>

      <p className="text-primary text-sm font-medium mt-2">
        {institution}
      </p>

      <p className="text-foreground/70 text-sm leading-relaxed mt-3">
        {description}
      </p>

    </div>
  </div>
);

export default AboutSection;
