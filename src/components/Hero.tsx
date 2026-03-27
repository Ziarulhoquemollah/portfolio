import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="section-badge mb-6">ML Engineer &bull; Developer</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold mt-6 tracking-tight"
        >
          <span className="text-foreground">Ziarul Hoque</span>
          <br />
          <span className="text-primary glow-text">Mollah</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          Aspiring ML Engineer passionate about building intelligent systems,
          data structures & algorithms, and crafting clean, scalable code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <a
            href="https://github.com/Ziarulmollah"
            target="_blank"
            rel="noopener noreferrer"
            className="card-cosmic p-3 rounded-full hover:border-primary/50 transition-colors"
          >
            <Github className="w-5 h-5 text-foreground" />
          </a>
          <a
            href="https://www.linkedin.com/in/ziarul-hoque-mollah-13-5290375"
            target="_blank"
            rel="noopener noreferrer"
            className="card-cosmic p-3 rounded-full hover:border-primary/50 transition-colors"
          >
            <Linkedin className="w-5 h-5 text-foreground" />
          </a>
          <a
            href="mailto:ziarulhoquemollah905@gmail.com"
            className="card-cosmic p-3 rounded-full hover:border-primary/50 transition-colors"
          >
            <Mail className="w-5 h-5 text-foreground" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16"
        >
          <a href="#about" className="inline-block animate-bounce">
            <ChevronDown className="w-6 h-6 text-muted-foreground" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
