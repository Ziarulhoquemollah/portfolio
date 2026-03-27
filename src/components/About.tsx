import { motion } from "framer-motion";
import { Brain, Code2, Database, Terminal } from "lucide-react";
import profileImg from "../assets/IMG20231108112326.jpg"; // your image

const About = () => {
  const stats = [
    { icon: Brain, label: "ML & AI", desc: "Python, Data Structures, Algorithms" },
    { icon: Code2, label: "Development", desc: "Java, HTML, CSS, Full Stack" },
    { icon: Database, label: "Systems", desc: "Library Management, Timer Applications" },
    { icon: Terminal, label: "Problem Solving", desc: "DSA, Competitive Programming" },
  ];

  return (
    <section id="about" className="relative py-24 px-6 z-10">
      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <img
              src={profileImg}
              alt="Ziarul Hoque Mollah"
              className="w-64 h-64 object-cover rounded-2xl border-4 border-primary shadow-lg hover:scale-105 transition duration-300"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">About Me</span>

            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-4 text-foreground">
              Ziarul Hoque <span className="text-primary">Mollah</span>
            </h2>

            <p className="font-body text-muted-foreground text-lg mt-6 leading-relaxed">
              B.Tech Computer Science student at Lovely Professional University with a strong
              foundation in Python, Java, and web technologies. Passionate about Machine Learning
              and building systems that solve real-world problems. Currently exploring data
              structures, algorithms, and AI-driven software development.
            </p>

            {/* Contact Info */}
            <div className="mt-4 text-sm text-muted-foreground">
              <p>Email: ziarulhoquemollah906@gmail.com</p>
              <p>Mobile: +91-8822157883</p>
            </div>

            {/* CV Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">

              {/* View CV */}
              <a
                href="https://ap.wps.com/l/cbCaec1jMy5k8QtA"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-primary text-white rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
              >
                View CV
              </a>

              {/* Download CV */}
              <a
                href="https://ap.wps.com/l/cbCaec1jMy5k8QtA"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
              >
                Download CV
              </a>

            </div>

          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {stats.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="card-cosmic rounded-xl p-5 glow-card hover:scale-105 transition-transform duration-300"
            >
              <item.icon className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-display text-sm font-semibold text-foreground">
                {item.label}
              </h3>
              <p className="font-body text-muted-foreground text-sm mt-1">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
