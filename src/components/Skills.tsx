import { motion } from "framer-motion";

const skills = [
  { name: "Python", level: 85, category: "language" },
  { name: "Java", level: 75, category: "language" },
  { name: "Machine Learning", level: 70, category: "ml" },
  { name: "Data Structures & Algorithms", level: 80, category: "ml" },
  { name: "HTML & CSS", level: 80, category: "web" },
  { name: "Problem Solving", level: 85, category: "soft" },
  { name: "Critical Thinking", level: 80, category: "soft" },
  { name: "Leadership", level: 75, category: "soft" },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Tech Stack</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-4 text-foreground">
            Core <span className="text-primary">Systems</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 mt-12">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.06 * i }}
              className="card-cosmic rounded-xl p-4 flex items-center gap-4"
            >
              <span className="font-display text-xs font-semibold text-foreground w-56 shrink-0">
                {skill.name}
              </span>
              <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1 * i, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
              <span className="font-body text-sm text-muted-foreground w-10 text-right">
                {skill.level}%
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
