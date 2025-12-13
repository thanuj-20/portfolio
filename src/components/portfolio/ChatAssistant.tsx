import { useState, useRef, useEffect } from "react";
import { FiX, FiSend } from "react-icons/fi";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
}

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChatAssistant = ({ isOpen, onClose }: ChatAssistantProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm Thanuj's assistant. Ask me anything about his skills, projects, or education.",
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    if (message.includes("skill") || message.includes("tech") || message.includes("technology")) {
      return "Thanuj specializes in React, TypeScript, Python, AI/ML, and cloud technologies like Google Cloud and Kubernetes.";
    }

    if (message.includes("project")) {
      return "Thanuj has built TranXact (Web3 donation platform), Optima-AI (dual-LLM chatbot), and TestLab-AI (ML experimentation tool).";
    }

    if (message.includes("tranxact")) {
      return "TranXact is a Web3-based decentralized donation platform that ensures transparency through blockchain technology.";
    }

    if (message.includes("optima") || message.includes("optima-ai")) {
      return "Optima-AI is a dual-LLM chatbot where two models compete and a judge picks the best answer for focused results.";
    }

    if (message.includes("testlab") || message.includes("testlab-ai")) {
      return "TestLab-AI enables structured machine learning experimentation with agent workflows and clean execution pipelines.";
    }

    if (message.includes("education") || message.includes("study") || message.includes("college")) {
      return "Thanuj is pursuing B.Tech in Computer Science and Engineering-AI at G.Pullaiah College (2023-2027).";
    }

    if (message.includes("certification") || message.includes("certificate")) {
      return "Thanuj holds certifications in Google Cloud, Oracle AI, AWS Solutions Architecture, and various programming languages.";
    }

    return "I'm not sure about that, but I can tell you about Thanuj's skills, projects, education, or certifications.";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isUser: true,
    };

    const botResponse: Message = {
      id: Date.now() + 1,
      text: getResponse(inputValue),
      isUser: false,
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background border border-border rounded-lg w-full max-w-md h-[500px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-white">Thanuj's Assistant</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg whitespace-pre-line ${
                  message.isUser
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about skills, projects, education..."
              className="flex-1 px-3 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <button
              onClick={handleSend}
              className="px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              <FiSend size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};