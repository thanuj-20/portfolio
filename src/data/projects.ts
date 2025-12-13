export interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
}

export const projects: Project[] = [
  {
    title: "TranXact",
    description:
      "TranXact is a Web3-based decentralized donation platform that connects donors and organizations through blockchain. It ensures transparency, trust, and accountability by tracking every donation and its purpose securely on-chain.",
    tags: [
      "TypeScript",
      "Blockchain",
      "Cosmos DB",
      "AI",
      "React",
      "Tailwind CSS",
      "API",
      "Cloud"
    ],
    github: "https://github.com/thanuj-20/TranXact"
  },
  {
    title: "Optima-AI",
    description:
      "Optima AI is a dual-LLM chatbot where two models generate answers simultaneously, and a judge picks the most accurate one. Users set a specific goal, and the system stays fully focused on that task, delivering precise, optimized, and distraction-free results.",
    tags: [
      "APIs",
      "LLMs",
      "JavaScript",
      "CSS",
      "HTML"
    ],
    github: "https://github.com/thanuj-20/Optima-AI"
  },
  {
    title: "TestLab-AI",
    description:
      "Bringing clarity to machine learning experiments by enabling structured experimentation, agent workflows, and clean execution pipelines.",
    tags: [
      "Agents",
      "Pipelines",
      "React",
      "Tailwind CSS"
    ],
    github: "https://github.com/thanuj-20/TestLab-AI"
  }
];
