import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { SectionWrapper } from "./SectionWrapper";
import { certifications } from "@/data/certifications";

// Logo imports (using uploaded image filenames)
import googleCloudLogo from "@/assets/logos/google cloud.png";
import oracleLogo from "@/assets/logos/oracle.png";
import awsLogo from "@/assets/logos/aws.svg";
import geeksforGeeksLogo from "@/assets/logos/geeksforgeeks.jpeg";

const certLogos: Record<string, string> = {
  "google-cloud": googleCloudLogo,
  oracle: oracleLogo,
  aws: awsLogo,
  geeksforgeeks: geeksforGeeksLogo,
};

export const Certifications = () => {
  return (
    <SectionWrapper id="certifications" alternate>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="section-title mb-4">
          <span className="gradient-text">Certifications</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Professional certifications validating my expertise
        </p>
        <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: "var(--gradient-primary)" }} />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="glass-card-hover p-6 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10 text-primary flex-shrink-0">
                <img src={certLogos[cert.logo]} alt={cert.issuer} className="h-6 w-6 object-contain" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-muted-foreground text-sm">{cert.issuer}</p>
                <p className="text-muted-foreground text-sm mt-2">{cert.description}</p>
              </div>
              {/* Removed top-right external link icon; 'View Credential' button remains below */}
            </div>
            <div className="mt-4">
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-md text-sm hover:bg-primary/20 transition-colors"
              >
                View Credential
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
