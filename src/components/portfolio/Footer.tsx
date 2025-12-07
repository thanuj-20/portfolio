import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/data/profile";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border/30 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left - Copyright */}
          <p className="text-muted-foreground text-sm">
            © 2025 Thanuj Reddy. All rights reserved.
          </p>

          {/* Center - Name */}
          <div className="text-xl font-bold">
            <span className="gradient-text">Thanuj Reddy</span>
          </div>
          {/* Right - Tagline */}
          <p className="text-muted-foreground text-sm">
            Always learning, always building.
          </p>
        </div>
      </div>
    </footer>
  );
};
