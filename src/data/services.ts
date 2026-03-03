import type { Service } from './types';

export const services: Service[] = [
  {
    id: "1",
    title: "PLC Programming",
    description: "Expert programming for industrial control systems using industry-standard languages and platforms.",
    features: [
      "Ladder Logic and Structured Text programming",
      "Siemens, Allen Bradley, Omron, Delta, Festo PLCs",
      "Troubleshooting and testing automation systems",
      "Process optimization for better efficiency"
    ],
    icon: "Cpu",
  },
  {
    id: "2",
    title: "HMI Development",
    description: "Designing intuitive operator interfaces for effective machine control and monitoring.",
    features: [
      "Designing operator-friendly HMI screens",
      "Tools: WinCC, Factory Talk, NB-Designer, Proface, DIA Screen",
      "Real-time monitoring and control",
      "Alarms, data logging, and visualization"
    ],
    icon: "Monitor",
  },
  {
    id: "3",
    title: "Industrial Automation",
    description: "Complete automation solutions following international standards and best practices.",
    features: [
      "IEC 61131-3 standard-based control programming",
      "Process control and actuator integration",
      "Industrial communication setup",
      "Safety system implementation"
    ],
    icon: "Settings",
  },
  {
    id: "4",
    title: "Technical Skills",
    description: "Additional technical capabilities that complement automation engineering.",
    features: [
      "C and C++ programming",
      "Process control knowledge",
      "Hands-on with industrial safety practices",
      "Continuous learning from real-world projects"
    ],
    icon: "Code",
  },
];
