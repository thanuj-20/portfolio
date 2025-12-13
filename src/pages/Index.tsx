import { Navbar } from "@/components/portfolio/Navbar";
import { AvatarIntro } from "@/components/portfolio/AvatarIntro";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { profile } from "@/data/profile";

const Index = () => {
  return (
    <>
      {/* SEO Meta */}
      <title>{`${profile.fullName} | ${profile.role}`}</title>
      <meta name="description" content={profile.bio.slice(0, 160)} />
      
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />
        <main>
          <AvatarIntro />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
