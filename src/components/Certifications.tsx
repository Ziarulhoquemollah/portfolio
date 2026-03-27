import { motion } from "framer-motion";
import certNptel from "@/assets/cert-nptel.png";
import certOop from "@/assets/cert-oop.png";
import certDsa from "@/assets/cert-dsa.png";

const certifications = [
  {
    title: "Privacy & Security in Online Social Media",
    issuer: "NPTEL / IIIT Hyderabad",
    date: "May 2025",
    image: certNptel,
  },
  {
    title: "Object Oriented Programming",
    issuer: "Lovely Professional University",
    date: "December 2024",
    image: certOop,
  },
  {
    title: "Data Structures & Algorithm using Python",
    issuer: "CSE Pathshala (EdTech)",
    date: "June – July 2025",
    image: certDsa,
  },
];

const training = [
  {
    title: "Data Structures and Algorithm using Python",
    org: "CSE Pathshala (EdTech Company)",
    date: "June 2025 – July 2025",
    details: [
      "Core data structures: Arrays, Linked Lists, Stacks, Queues, Hash Tables",
      "Searching & sorting algorithms: Binary Search, Merge Sort, Quick Sort",
      "Recursion, divide and conquer, greedy methods, dynamic programming",
    ],
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-24 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Credentials</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-4 text-foreground">
            Mission <span className="text-primary">Badges</span>
          </h2>
        </motion.div>

        {/* Training */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10"
        >
          <h3 className="font-display text-lg font-semibold text-primary mb-4">Training</h3>
          {training.map((t) => (
            <div key={t.title} className="card-cosmic rounded-2xl p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h4 className="font-display text-sm font-bold text-foreground">{t.title}</h4>
                <span className="font-body text-sm text-muted-foreground">{t.date}</span>
              </div>
              <p className="font-body text-sm text-primary/80 mb-3">{t.org}</p>
              <ul className="space-y-1">
                {t.details.map((d) => (
                  <li key={d} className="font-body text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">▹</span> {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Certificates */}
        <h3 className="font-display text-lg font-semibold text-primary mb-4 mt-10">Certifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="card-cosmic rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h4 className="font-display text-xs font-bold text-foreground leading-tight">
                  {cert.title}
                </h4>
                <p className="font-body text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                <p className="font-body text-xs text-primary/60 mt-0.5">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
