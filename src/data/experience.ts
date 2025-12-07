export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Tech Company",
    location: "San Francisco, CA",
    period: "Jan 2023 - Present",
    current: true,
    description: [
      "Led development of AI-powered features improving user engagement by 40%",
      "Architected microservices handling 10M+ daily requests",
      "Mentored junior developers and conducted code reviews"
    ]
  },
  {
    role: "Full Stack Developer",
    company: "Startup Inc",
    location: "Remote",
    period: "Jun 2021 - Dec 2022",
    description: [
      "Built and maintained React applications with TypeScript",
      "Implemented RESTful APIs using Node.js and Express",
      "Optimized database queries reducing load time by 60%"
    ]
  },
  {
    role: "Software Engineering Intern",
    company: "Big Tech Co",
    location: "Seattle, WA",
    period: "May 2020 - Aug 2020",
    description: [
      "Developed internal tools used by 500+ employees",
      "Participated in agile development sprints",
      "Contributed to open-source projects"
    ]
  }
];
