import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology – Computer Science & Engineering",
    school: "Lovely Professional University",
    location: "Punjab, India",
    period: "August 2023 – Present",
    grade: "CGPA: 6.3",
  },
  {
    degree: "Intermediate (Class XII)",
    school: "Dhubri Govt Boys School",
    location: "Dhubri, Assam",
    period: "April 2020 – March 2022",
    grade: "Percentage: 78.6%",
  },
  {
    degree: "Matriculation (Class X)",
    school: "Plazbari Public High School",
    location: "Dhubri, Assam",
    period: "April 2018 – March 2020",
    grade: "Percentage: 87.1%",
  },
];

const Education = () => {
  return (
    <section id="education" className="relative py-24 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Academy</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-4 text-foreground">
            Training <span className="text-primary">Ground</span>
          </h2>
        </motion.div>

        <div className="relative mt-12 ml-4">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/30 to-transparent" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 * i }}
                className="relative pl-8"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-primary -translate-x-[3.5px] shadow-[0_0_10px_hsl(190_95%_50%/0.5)]" />

                <div className="card-cosmic rounded-xl p-5">
                  <h3 className="font-display text-sm font-bold text-foreground">{edu.degree}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                    <span className="font-body text-sm text-primary flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" /> {edu.school}
                    </span>
                    <span className="font-body text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {edu.location}
                    </span>
                    <span className="font-body text-sm text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {edu.period}
                    </span>
                  </div>
                  <p className="font-body text-sm text-accent mt-2 font-medium">{edu.grade}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
