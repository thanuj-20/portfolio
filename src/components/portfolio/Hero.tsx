import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Helper to compute common prefix length between two strings
  const commonPrefixLength = (a: string, b: string) => {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return i;
  };

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const phrases = profile.typingTexts;
    const current = phrases[phraseIndex];
    const next = phrases[(phraseIndex + 1) % phrases.length];

    // Typing speed (ms per char) with slight randomness for natural feel
    const typeDelay = () => 100 + Math.floor(Math.random() * 80);
    const deleteDelay = () => 45 + Math.floor(Math.random() * 40);

    if (!isDeleting) {
      // Typing mode
      if (displayText.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length + 1));
        }, typeDelay());
      } else {
        // Finished typing full phrase — pause before transitioning
        setIsPaused(true);
        timeout = setTimeout(() => {
          setIsPaused(false);
          // Prepare to delete down to common prefix with next phrase
          setIsDeleting(true);
        }, 1400);
      }
    } else {
      // Deleting mode — only delete down to common prefix with next phrase
      const targetLen = commonPrefixLength(current, next);
      if (displayText.length > targetLen) {
        timeout = setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length - 1));
        }, deleteDelay());
      } else {
        // Reach the shared prefix; switch to next phrase and resume typing
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  return (
    <section
      id="home"
      className="relative flex items-center justify-center overflow-hidden pt-24 min-h-screen bg-background"
    >
      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Portfolio Label */}
          <p className="tracking-[0.2em] text-xs md:text-sm uppercase text-primary font-semibold mb-6">
            Portfolio
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="gradient-text glow-text">{profile.name}</span>
          </h1>

          {/* Typing Effect Section */}
          <div className="h-16 md:h-20 mb-8 flex items-center justify-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary-soft flex items-center justify-center"
            >
              I am a&nbsp;
              <span className="text-primary">{displayText}</span>

              {/* Cursor: static while typing/deleting, blinking only during pauses */}
              <span
                className={"ml-3 inline-block w-[3px] h-8 bg-primary transition-all duration-150 " + (isPaused ? "animate-pulse" : "")}
                aria-hidden
              />
            </motion.h2>
          </div>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Building the future with code. Passionate about building innovative solutions 
            with modern technologies and AI.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
