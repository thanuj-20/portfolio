import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { SectionWrapper } from "./SectionWrapper";
import { profile } from "@/data/profile";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: profile.linkedin,
    color: "hover:text-[#0A66C2]"
  },
  {
    name: "GitHub",
    icon: FiGithub,
    href: profile.github,
    color: "hover:text-foreground"
  },
  {
    name: "Email",
    icon: FiMail,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=thanuj2005reddy@gmail.com",
    color: "hover:text-primary"
  },
];

export const Contact = () => {
  return (
    <SectionWrapper id="contact" alternate>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="section-title mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, interesting projects, 
          or just having a chat about technology.
        </p>
        <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: "var(--gradient-primary)" }} />
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
            Connect with me
          </h3>
          
          <div className="flex justify-center gap-6">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 rounded-xl flex items-center justify-center bg-secondary border border-border/50 text-muted-foreground transition-all duration-300 ${link.color}`}
              >
                <link.icon size={24} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
