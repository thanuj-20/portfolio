import { motion } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";
import { profile } from "@/data/profile";

export const About = () => {
  return (
    <SectionWrapper id="about" alternate>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="section-title mb-4">About</h2>
        <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--gradient-primary)" }} />
      </motion.div>
      <div className="w-full">
        {/* Bio card - full width with improved paragraph spacing */}
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl p-8 md:p-12 glass-card border border-border/30"
          >
            {/* Split the long bio into readable paragraphs */}
            {[
              "I'm a Computer Engineering student based in Andhra Pradesh, India, with a deep passion for solving real-world problems through technology.",
              "My journey started with curiosity about how things work, which led me down paths of AI, blockchain, cloud, and full-stack web applications. Whether it's building decentralized platforms for transparency or creating agents for automation, I love crafting systems that make a difference.",
              "As a Google Cloud Arcade Facilitator, I'm constantly learning and experimenting with cutting-edge technologies. My recent projects span from blockchain-based donation platforms to agents based on goals — each one teaching me something new about what's possible.",
              "When I'm not coding, you'll find me exploring the latest in agentic AI systems, contributing to open-source projects, or brainstorming the next big idea. I believe in building with purpose, learning in public, and sharing knowledge with the community."
            ].map((text, idx) => (
              <p
                key={idx}
                className="mb-4 md:mb-6 text-base md:text-lg leading-relaxed text-muted-foreground max-w-[80ch] mx-auto"
              >
                {text}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};
