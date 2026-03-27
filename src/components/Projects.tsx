import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Library Management System",
    date: "August 2025",
    description:
      "Full-featured library system for managing books, users, and borrow/return flows. Built with Java and web technologies, it improved operation efficiency by 85% and reduced errors by 70%.",
    tech: ["HTML", "CSS", "Java Programming"],
    highlights: [
      "Managed 1,000+ book records seamlessly",
      "Intuitive UI for searching, issuing & generating reports",
      "Reduced manual record-keeping errors by 70%",
    ],
    github: "https://github.com/Ziarulmollah",
  },
  {
    title: "Cooking Timer",
    date: "April 2025",
    description:
      "Smart timer app to track multiple cooking durations with backend logic, alarm notifications, and preset durations. Improved cooking efficiency by 92% and reduced overcooking by 60%.",
    tech: ["HTML", "CSS", "Python Programming"],
    highlights: [
      "Custom timers with alarm notifications",
      "Preset cooking duration options",
      "Prevents overcooking with smart alerts",
    ],
    github: "https://github.com/Ziarulmollah",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Deployments</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-4 text-foreground">
            Mission <span className="text-primary">Log</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 mt-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="card-cosmic rounded-2xl p-6 sm:p-8 glow-card group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-body text-sm text-muted-foreground">{project.date}</span>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-cosmic p-2 rounded-lg hover:border-primary/50 transition-colors"
                >
                  <Github className="w-4 h-4 text-foreground" />
                </a>
              </div>

              <p className="font-body text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>

              <ul className="space-y-1 mb-5">
                {project.highlights.map((h) => (
                  <li key={h} className="font-body text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">▹</span> {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-display text-[0.65rem] tracking-wider uppercase px-3 py-1 rounded-full bg-secondary text-primary border border-primary/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
