import type { Profile, Experience, Education, NavLink } from './types';

export const profile: Profile = {
  name: "Prasanna Venkat Ramana I",
  title: "Automation Engineer",
  location: "Bengaluru, IN",
  email: "prasanna@logicmm.com",
  linkedin: "https://www.linkedin.com/in/logicmm/",
  cvLink: "https://drive.google.com/uc?export=download&id=1hsH8klrNQCrbIK6qKwUOyFefus7YPRL-",
  shortBio: "I help industries improve efficiency with automation by programming PLCs, designing HMIs, and building safe, reliable control systems.",
  fullBio: `Greetings! I'm Prasanna Venkat Ramana I, Automation Engineer Specialised in PLC from Salem, India, currently based in Bengaluru. My journey in Automation started in September 2024. Since then I've been exploring how technology can improve industrial processes.

My main expertise is in PLC programming, HMI development, and industrial communication systems. I have experience working with tools like TIA Portal, Studio 5000, Sysmac Studio, and Codesys. I enjoy creating automation solutions that reduce repetitive tasks and improve production cycle times while ensuring safety and reliability.

Beyond technical work, I enjoy learning from real-world projects and working with different teams. Every project gives me a chance to improve my skills and understand the industry better. For me, automation is not just about machines and codes—it's about building smarter systems that truly make a difference.`,
  expertise: [
    "PLC Programming",
    "HMI Development",
    "Industrial Communication",
    "Process Control",
    "Safety Systems",
    "Automation Design"
  ],
  tools: [
    "TIA Portal",
    "Studio 5000",
    "Sysmac Studio",
    "Codesys",
    "WinCC",
    "Factory Talk"
  ],
  availableForWork: true,
};

export const experiences: Experience[] = [
  {
    id: "1",
    company: "SKD Controls and Automation",
    position: "Automation Engineer (PLC)",
    duration: "Sept 2024 – Feb 2025",
    description: "I work on automating industrial processes using PLCs and HMIs. I create programs to control machines, help improve efficiency, and support project tasks like vacuum distillation and vision inspection and more.",
    current: true,
  },
];

export const education: Education[] = [
  {
    id: "1",
    degree: "B.Sc. (Computer Science)",
    institution: "",
    duration: "2021 - 2024",
    description: "Foundation in computer science principles, programming, and problem-solving.",
  },
  {
    id: "2",
    degree: "PG Diploma in Industrial Automation",
    institution: "",
    duration: "May 2024 – October 2025",
    description: "Specialized training in PLC programming, HMI development, and industrial control systems.",
  },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "What I do", href: "#services" },
  { label: "Contact", href: "#contact" },
];
