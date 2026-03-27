import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`mailto:ziarulhoquemollah905@gmail.com?subject=${subject}&body=${body}`);
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "ziarulhoquemollah905@gmail.com", href: "mailto:ziarulhoquemollah905@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91-8822157883", href: "tel:+918822157883" },
    { icon: MapPin, label: "Location", value: "Dhubri, Assam, India", href: "#" },
  ];

  return (
    <section id="contact" className="relative py-24 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Mission Control</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-4 text-foreground">
            <span className="text-primary">Contact</span>
          </h2>
          <p className="font-body text-muted-foreground text-lg mt-3 max-w-lg">
            Open a direct communication channel for collaboration, internships, or discussions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="card-cosmic rounded-xl p-4 flex items-center gap-4 hover:border-primary/40 transition-colors block"
              >
                <div className="p-2 rounded-lg bg-secondary">
                  <info.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display text-xs text-primary uppercase tracking-wider">{info.label}</p>
                  <p className="font-body text-sm text-foreground">{info.value}</p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-3 pt-4"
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
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-cosmic rounded-2xl p-6 space-y-4"
          >
            <div>
              <label className="font-display text-xs text-foreground uppercase tracking-wider block mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                required
              />
            </div>
            <div>
              <label className="font-display text-xs text-foreground uppercase tracking-wider block mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                required
              />
            </div>
            <div>
              <label className="font-display text-xs text-foreground uppercase tracking-wider block mb-1.5">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Transmit your message"
                rows={4}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-display text-sm font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Send Signal
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
