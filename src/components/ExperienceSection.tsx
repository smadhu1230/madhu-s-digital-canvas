import { Briefcase } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "Internship Trainee",
    company: "Ashok Leyland",
    description: "Gained exposure to industrial workflows and technical processes.",
  },
  {
    id: 2,
    role: "Developer",
    company: "Infomatronics Project Services",
    description: "Developed a Movie Ticket Booking System with dynamic functionality.",
  },
  {
    id: 3,
    role: "IT Operations Intern",
    company: "Titan Company Limited",
    description: "Assisted in IT operations and system support.",
  },
  {
    id: 4,
    role: "UI/UX Intern",
    company: "CODTECH IT SOLUTIONS",
    description: "Designed user-friendly interfaces with strong focus on usability.",
  },
  {
    id: 5,
    role: "Web Development Intern",
    company: "CodeBind Technologies",
    description: "Built responsive web pages using core web technologies.",
  },
  {
    id: 6,
    role: "Web Developer Intern",
    company: "Codec Technologies India",
    description: "Implemented frontend features for web applications.",
  },
  {
    id: 7,
    role: "Web Developer Intern",
    company: "Tek Pyramid",
    description: "Developed applications using React, Firebase, and Cloudinary.",
  },
  {
    id: 8,
    role: "Frontend Developer Intern",
    company: "Askan Technologies",
    description: "Built responsive and optimized user interfaces.",
  },
  {
    id: 9,
    role: "IoT Training Program",
    company: "Acmegrade (IIT Bombay Mood Indigo)",
    description:
      "Hands-on internship focused on IoT — developed smart automation systems and a face recognition robot.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 experience-section">
      <div className="container experience-layout">
        <div className="experience-heading">
          <p className="section-kicker">My journey</p>
          <h2 className="section-title">Internships &amp; <span className="text-primary">experience.</span></h2>
          <p className="section-subtitle">Practical experience across web development, UI/UX design, IoT and IT operations.</p>
          <div className="experience-count reveal-item"><strong>{experiences.length}</strong><span>Internships &amp;<br/> training experiences</span></div>
        </div>
        <div className="experience-timeline">
          {experiences.map(exp => (
            <article className="experience-entry card-glow" key={exp.id}>
              <span className="timeline-marker" aria-hidden="true"><Briefcase size={19}/></span>
              <div><p className="experience-company">{exp.company}</p><h3>{exp.role}</h3><p>{exp.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
