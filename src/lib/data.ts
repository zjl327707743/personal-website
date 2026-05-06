export const personalInfo = {
  name: "Carlo Zhao",
  title: "Full-Stack Developer",
  subtitle: "Building the future, one line of code at a time",
  email: "hello@carlozhao.dev",
  location: "China",
  description:
    "I'm a passionate full-stack developer with a love for crafting beautiful, performant web experiences. I specialize in modern JavaScript frameworks, cloud infrastructure, and creating intuitive user interfaces that blend cutting-edge technology with thoughtful design.",

  socials: {
    github: "https://github.com/carlozhao",
    linkedin: "https://linkedin.com/in/carlozhao",
    twitter: "https://twitter.com/carlozhao",
  },

  skills: [
    { name: "TypeScript", level: 95 },
    { name: "React", level: 92 },
    { name: "Next.js", level: 90 },
    { name: "Node.js", level: 88 },
    { name: "Python", level: 82 },
    { name: "PostgreSQL", level: 80 },
    { name: "Docker", level: 75 },
    { name: "AWS", level: 72 },
    { name: "GraphQL", level: 70 },
    { name: "Tailwind CSS", level: 93 },
    { name: "Go", level: 65 },
    { name: "Redis", level: 68 },
  ],

  experience: [
    {
      company: "Tech Corp",
      role: "Senior Full-Stack Developer",
      period: "2023 - Present",
      description:
        "Leading the development of cloud-native applications serving millions of users. Architecting microservices and mentoring junior developers.",
    },
    {
      company: "StartupXYZ",
      role: "Full-Stack Developer",
      period: "2021 - 2023",
      description:
        "Built the core product from the ground up using React, Node.js, and PostgreSQL. Implemented real-time features and optimized database queries.",
    },
    {
      company: "WebAgency",
      role: "Frontend Developer",
      period: "2019 - 2021",
      description:
        "Developed responsive web applications for diverse clients. Introduced TypeScript and modern React patterns to the team.",
    },
  ],

  projects: [
    {
      title: "CloudFlow",
      description:
        "A real-time workflow automation platform with drag-and-drop builder, supporting 50+ integrations and custom scripting.",
      tags: ["React", "Node.js", "Redis", "WebSocket"],
      link: "#",
      github: "#",
    },
    {
      title: "NeoDashboard",
      description:
        "Analytics dashboard visualizing millions of data points with sub-second query responses and interactive charts.",
      tags: ["Next.js", "D3.js", "Go", "ClickHouse"],
      link: "#",
      github: "#",
    },
    {
      title: "SyncSpace",
      description:
        "Collaborative document editor with real-time cursor presence, version history, and AI-powered suggestions.",
      tags: ["React", "Socket.io", "MongoDB", "OpenAI"],
      link: "#",
      github: "#",
    },
    {
      title: "DevMetrics",
      description:
        "Developer productivity analytics tool that aggregates git commits, PR reviews, and CI/CD pipeline data.",
      tags: ["TypeScript", "GraphQL", "PostgreSQL", "Docker"],
      link: "#",
      github: "#",
    },
  ],
} as const;
