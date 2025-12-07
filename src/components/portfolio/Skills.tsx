import { motion } from "framer-motion";
import { FiLayout, FiServer, FiDatabase, FiCloud, FiCpu, FiTool } from "react-icons/fi";
import { SectionWrapper } from "./SectionWrapper";
import { skills } from "@/data/skills";

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  layout: FiLayout,
  server: FiServer,
  database: FiDatabase,
  cloud: FiCloud,
  brain: FiCpu,
  wrench: FiTool,
};

export const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="section-title mb-4">
          Technical <span className="gradient-text">Arsenal</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Technologies and tools I work with to build modern, scalable applications
        </p>
        <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: "var(--gradient-primary)" }} />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((category, index) => {
          const Icon = iconMap[category.icon] || FiCode;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card-hover p-6 group"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Icon size={24} />
                </div>
                <h3 className="font-semibold text-lg text-foreground">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tech-pill"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

// Adding FiCode fallback
import { FiCode } from "react-icons/fi";
