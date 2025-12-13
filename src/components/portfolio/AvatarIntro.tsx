import { useState } from "react";
import avatarVideo from "@/assets/avathar.mp4";
import { ChatAssistant } from "./ChatAssistant";

export const AvatarIntro = () => {
  const [showPill, setShowPill] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section className="relative flex items-center justify-center min-h-screen bg-background">
      {/* Greeting */}
      <div className="absolute top-28 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground">
          Hi there! 👋
        </h1>
      </div>

      {/* Avatar Container */}
      <div className="flex items-center justify-center gap-6 mt-16 ml-32">
        <div
          className="relative overflow-hidden cursor-pointer"
          onMouseEnter={() => setShowPill(true)}
          onMouseLeave={() => setShowPill(false)}
          onClick={() => setIsChatOpen(true)}
        >
          <video
            src={avatarVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-[28rem] h-[28rem] object-contain"
          />
        </div>

        {/* Speech Bubble */}
        <div
          className={`px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700/60 text-sm text-slate-100 shadow-lg transition-all duration-300 ${
            showPill ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          }`}
        >
          I'm Thanuj's Assistant
        </div>
      </div>
      
      <ChatAssistant 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </section>
  );
};