import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { SectionWrapper } from "./SectionWrapper";
import { education } from "@/data/education";

export const Education = () => {
  return (
    <SectionWrapper id="education">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="section-title mb-4">
          <span className="gradient-text">Education</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          My academic background and achievements
        </p>
        <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: "var(--gradient-primary)" }} />
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-6">
        {education.map((edu, index) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="glass-card-hover p-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-primary/10 text-primary flex-shrink-0">
                <FiBookOpen size={28} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <h3 className="font-semibold text-lg text-foreground">{edu.degree}</h3>
                  <span className="text-primary font-medium">{edu.duration}</span>
                </div>
                <p className="text-muted-foreground">{edu.institution}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
