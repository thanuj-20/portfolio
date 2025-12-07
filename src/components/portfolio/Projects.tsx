import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import { SectionWrapper } from "./SectionWrapper";
import { projects } from "@/data/projects";

export const Projects = () => {
  return (
    <SectionWrapper id="projects" alternate>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="section-title mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A selection of projects that showcase my skills and passion for building
        </p>
        <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: "var(--gradient-primary)" }} />
      </motion.div>

      {/* Featured Projects */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="glass-card-hover p-6 flex flex-col h-full group"
          >
            {/* Project header */}
            <div className="flex items-start justify-end mb-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="GitHub repository"
                >
                  <FiGithub size={20} />
                </a>
              )}
            </div>

            {/* Content */}
            <h3 className="font-semibold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded text-xs font-medium border border-primary/30 text-primary bg-primary/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
