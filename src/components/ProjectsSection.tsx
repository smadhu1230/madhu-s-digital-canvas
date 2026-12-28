import { ArrowUpRight, ExternalLink, Github, Layers3 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import smartSpendImage from "@/assets/smartspend-dashboard.webp";
import eventAssistImage from "@/assets/eventassist-dashboard.webp";
import liveMusicImage from "@/assets/live-music.jpg";
import soilMoistureImage from "@/assets/soil-moisture1.jpg";
import movieticket from "@/assets/Movie-ticket.png";
import secureimage from "@/assets/Secure Image Encryption Research.jpg";

const filters = ["All work", "Full-stack", "AI / ML", "Web apps", "IoT", "Research"] as const;
type Filter = typeof filters[number];
type Category = Exclude<Filter, "All work">;
type Project = {
  id: number;
  categories: Category[];
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  projectType?: string;
  duration?: string;
  features?: string[];
  stack?: { label: string; technologies: string[] }[];
  contribution?: string;
};

const projects: Project[] = [
  {
    id: 5,
    categories: ["Full-stack", "Web apps"],
    title: "SmartSpend AI – Personal Budget Management System",
    description:
      "A full-stack personal finance application that simplifies income, expense and savings tracking with interactive dashboards, personalized spending insights and budget monitoring.",
    image: smartSpendImage,
    imageAlt: "SmartSpend AI personal finance dashboard showing transaction and insights navigation",
    tags: ["React", "TypeScript", "Java", "JDBC", "MySQL", "TiDB Cloud", "Docker"],
    liveUrl: "https://smartspend-ai-oqly.onrender.com/",
    githubUrl: "https://github.com/smadhu1230/SmartSpend-AI",
    featured: true,
    projectType: "Personal · Individual full-stack project",
    features: [
      "Track income, expenses, savings and overall balance from a unified dashboard.",
      "Add and manage financial transactions for convenient record keeping.",
      "Explore personalized spending insights and monitor budgets.",
      "Review financial summaries and reports through dedicated views.",
      "Connect a Java backend to local MySQL and an online TiDB Cloud database.",
    ],
    stack: [
      { label: "Frontend", technologies: ["React.js", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
      { label: "Backend", technologies: ["Core Java", "OOP", "JDBC", "HTTP APIs"] },
      { label: "Database", technologies: ["MySQL (local)", "TiDB Cloud (online)"] },
      { label: "Tools & version control", technologies: ["VS Code", "Lovable AI", "Postman", "Git", "GitHub"] },
      { label: "Deployment", technologies: ["Docker", "Render"] },
    ],
    contribution: "Developed as an individual personal project, combining frontend development, Java backend, database integration and cloud deployment.",
  },
  {
    id: 6,
    categories: ["Full-stack", "AI / ML", "Web apps"],
    title: "EventAssist AI – Intelligent Event Query Management System",
    description:
      "An AI-powered event support platform that uses NLP and machine learning to classify participant queries, route them to the appropriate committees, and support automated or manual responses.",
    image: eventAssistImage,
    imageAlt: "EventAssist AI administrative dashboard showing query status, category distribution and event support navigation",
    tags: ["React", "TypeScript", "Core Java", "NLP", "Naive Bayes", "MySQL", "REST API"],
    liveUrl: "https://eventassistai.onrender.com/",
    githubUrl: "https://github.com/smadhu1230/EventAssistAI",
    featured: true,
    projectType: "Personal · Individual full-stack AI/ML project",
    duration: "2 days (1 day development, 1 day deployment)",
    features: [
      "Automatically classify participant queries for conferences, hackathons, seminars and workshops.",
      "Implement Multinomial Naive Bayes with Laplace smoothing and confidence-based classification.",
      "Route queries to the appropriate committees and flag uncertain results for manual review.",
      "Support automated or manual responses through email integrations and FAQ management.",
      "Track pending and resolved queries, review queues and category distribution in an admin dashboard.",
    ],
    stack: [
      { label: "Frontend", technologies: ["React.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Vite"] },
      { label: "Backend", technologies: ["Core Java", "REST API", "JDBC"] },
      { label: "AI / ML", technologies: ["Natural Language Processing (NLP)", "Multinomial Naive Bayes", "Laplace Smoothing", "Confidence-based classification"] },
      { label: "Database", technologies: ["SQL", "MySQL", "TiDB Cloud"] },
      { label: "APIs & integrations", technologies: ["Gmail API", "Google OAuth 2.0", "JavaMail"] },
      { label: "Tools & version control", technologies: ["VS Code", "Git", "GitHub", "MySQL Workbench"] },
      { label: "Deployment", technologies: ["Docker", "Render", "TiDB Cloud"] },
    ],
    contribution: "Individual developer responsible for project ideation, AI model implementation, backend development, AI-assisted frontend development, database integration, testing, security configuration and cloud deployment.",
  },
  {
    id: 1,
    categories: ["Web apps"],
    title: "Live Music Web Application",
    description:
      "Music streaming platform with secure authentication, media uploads via Cloudinary, and admin dashboard. Improved performance by 30% through optimization.",
    image: liveMusicImage,
    tags: ["React", "Firebase", "Tailwind CSS", "Cloudinary"],
  },
  {
    id: 2,
    categories: ["Web apps"],
    title: "Movie Ticket Booking System",
    description:
      "Interactive web app for browsing movies, selecting showtimes, choosing seats, and booking tickets. Implemented validation to reduce booking errors.",
    image: movieticket,
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    categories: ["IoT"],
    title: "Soil Moisture Sensor System",
    description:
      "IoT-based system to monitor soil moisture levels in real-time and enable smart irrigation for sustainable agriculture.",
    image: soilMoistureImage,
    tags: ["IoT", "Arduino", "Sensors", "Embedded"],
  },
  {
    id: 4,
    categories: ["Research"],
    title: "Secure Image Encryption Research",
    description:
      "Published research on secure image encryption using computational ghost imaging and compressed sensing techniques.",
    image: secureimage,
    tags: ["Research", "Cryptography", "Image Processing"],
  },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All work");
  const reduceMotion = useReducedMotion();
  const visibleProjects = projects.filter(project => filter === "All work" || project.categories.some(category => category === filter));

  return (
    <section id="projects" className="py-24 selected-work">
      <div className="container">
        <div className="work-heading">
          <div>
            <p className="section-kicker">Featured work</p>
            <h2 className="section-title">Selected <span className="text-primary">projects.</span></h2>
            <p className="section-subtitle">Real-world applications spanning full-stack development, AI/ML, IoT and research.</p>
          </div>
          <a href="https://github.com/smadhu1230" target="_blank" rel="noopener noreferrer" className="text-link">Visit my GitHub <ArrowUpRight size={17}/></a>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map(item => <button type="button" key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={filter === item ? "selected" : ""}>{item}</button>)}
        </div>
        <p className="sr-only" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown</p>
        <motion.div layout={reduceMotion ? false : true} className="project-grid">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleProjects.map(project => (
              <motion.article key={project.id} className={`work-card group${project.featured ? " work-card-featured" : ""}`} layout={reduceMotion ? false : true}
                initial={reduceMotion ? false : { opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.2, 0.8, 0.2, 1] }}>
                <ProjectCard project={project}/>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectLinks({ project, inDialog = false }: { project: Project; inDialog?: boolean }) {
  if (!project.liveUrl && !project.githubUrl) return null;
  return (
    <div className={`project-link-group${inDialog ? " project-link-group-dialog" : ""}`}>
      {project.liveUrl && (
        <a className="project-action project-action-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo: ${project.title}`}>
          Live demo <ExternalLink size={16} aria-hidden="true"/>
        </a>
      )}
      {project.githubUrl && (
        <a className="project-action project-action-outline" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code: ${project.title}`}>
          <Github size={16} aria-hidden="true"/> Source code
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const imageAlt = project.imageAlt ?? project.title;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={`project-image${project.featured ? " project-image-dashboard" : ""}`} aria-label={`View details: ${project.title}`}>
          <img src={project.image} alt={imageAlt} loading="lazy" decoding="async"/>
          <span className="project-category">{project.featured ? "Featured project" : project.categories[0]}</span>
          <span className="project-image-arrow" aria-hidden="true"><ArrowUpRight size={23}/></span>
        </button>
      </DialogTrigger>
      <div className="project-content">
        {project.projectType && <p className="project-type"><Layers3 size={15} aria-hidden="true"/> {project.projectType}</p>}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-footer">
          <ProjectLinks project={project}/>
          <DialogTrigger asChild>
            <button type="button" className="text-link project-details">View project <ArrowUpRight size={16} aria-hidden="true"/></button>
          </DialogTrigger>
        </div>
      </div>
      <DialogContent className="media-dialog project-dialog max-w-[min(94vw,900px)]">
        <DialogTitle className="text-2xl font-display pr-8">{project.title}</DialogTitle>
        {project.projectType && <p className="project-type"><Layers3 size={16} aria-hidden="true"/> {project.projectType}{project.duration && <span className="project-duration"> · {project.duration}</span>}</p>}
        <img src={project.image} alt={imageAlt} className="w-full max-h-[45vh] object-contain rounded-xl bg-card"/>
        <DialogDescription className="text-base leading-relaxed">{project.description}</DialogDescription>
        <ProjectLinks project={project} inDialog/>
        {project.features && (
          <div className="project-dialog-section">
            <h4>Key features</h4>
            <ul className="project-feature-list">
              {project.features.map(feature => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        )}
        {project.stack ? (
          <div className="project-dialog-section">
            <h4>Technology stack</h4>
            <dl className="project-tech-grid">
              {project.stack.map(group => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd className="project-tags">{group.technologies.map(tech => <span key={tech}>{tech}</span>)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
        {project.contribution && (
          <div className="project-dialog-section">
            <h4>My contribution</h4>
            <p className="project-contribution">{project.contribution}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
