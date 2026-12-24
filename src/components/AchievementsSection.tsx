
import { Trophy } from "lucide-react";
import projectexpo from "@/assets/projectexpo.jpg";
import rem from "@/assets/rem.jpg";
import iete from "@/assets/iete.jpeg";
import emerging from "@/assets/emerging.jpg";
import beststudent from "@/assets/beststudent.jpg";
import profach from "@/assets/profach.jpeg";
import newsletach from "@/assets/newsletach.jpeg";
import beststudvol from "@/assets/beststudvol.jpeg";
import indicon from "@/assets/indicon.jpeg";

const achievements = [
  {
    id: 9,
    title: "IEEE India Council Outstanding Student Volunteer Award",
    event: "IEEE India Council | INDICON 2026",
    date: "19 December 2026",
    description:
      "Recognized for outstanding student volunteering and contributions to IEEE. Presented during INDICON 2026 at Sri Sairam Engineering College, Chennai.",
    image: indicon,
  },
  {
    id: 8,
    title: "IEEE Best Student Volunteer Award 2025",
    event: "IEEE Madras Section | IEEE Awards Meet 2026",
    date: "16 August 2026",
    description:
      "Recognized for exceptional student volunteering, leadership, and contributions to the IEEE community.",
    image: beststudvol,
  },
  {
    id: 6,
    title: "Professional Achievement Award 2025",
    event: "IEEE Madras Section | Annual Meet 2026",
    date: "10 May 2026",
    description:
      "Honored with the Professional Achievement Award 2025 during the IEEE Madras Section Annual Meet 2026.",
    image: profach,
  },
  {
    id: 7,
    title: "Active Volunteer Award for Newsletter Contributions 2025",
    event: "IEEE Madras Section | Annual Meet 2026",
    date: "10 May 2026",
    description:
      "Recognized for active volunteering and valuable contributions to IEEE newsletter initiatives.",
    image: newsletach,
  },
  {
    id: 2,
    title: "Richard E. Merwin Scholarship",
    event: "IEEE Computer Society",
    description:
      "Awarded USD 1,000 for academic excellence and IEEE volunteering.",
    image: rem,
  },
  {
    id: 3,
    title: "ISF Best Student Volunteer Award 2025",
    event: "IETE Students Forum",
    description:
      "Recognized as the best student volunteer of 2025.",
    image: iete,
  },
  {
    id: 4,
    title: "Emerging Student Volunteer Award 2025",
    event: "IEEE",
    description:
      "Acknowledgment for impactful early-career volunteering.",
    image: emerging,
  },
  {
    id: 5,
    title: "Best Student Volunteer Award",
    event: "2024 & 2025",
    description:
      "Awarded two consecutive years for outstanding contributions.",
    image: beststudent,
  },
  {
    id: 1,
    title: "Best Project Award",
    event: "Circuit Lab Project Expo 2K24",
    description:
      "Developed an Automatic Street Light System.",
    image: projectexpo,
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-secondary font-medium mb-2 tracking-wider uppercase text-sm">
            Recognitions
          </p>

          <h2 className="section-title">
            <span className="text-primary">Achievements</span> & Awards
          </h2>

          <p className="section-subtitle mx-auto mt-4">
            Recognitions for technical excellence, professional
            achievements, leadership, and contributions to the
            engineering community.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {achievements.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden card-glow hover:border-primary/50 transition-all duration-300"
            >

              {/* Award Image */}
              <div className="relative h-56 overflow-hidden bg-background">

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300 pointer-events-none" />

              </div>

              {/* Award Content */}
              <div className="p-6 flex-1">

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-lg text-primary shrink-0">
                    <Trophy size={22} />
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-lg font-display font-semibold leading-snug group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-secondary text-xs font-medium mt-2 leading-relaxed">
                      {item.event}
                    </p>

                    {item.date && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.date}
                      </p>
                    )}

                    <p className="text-foreground/75 text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>

                  </div>
                </div>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
