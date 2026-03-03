import type { Project } from './types';

export const projects: Project[] = [
  {
    id: "1",
    title: "Vacuum Distillation",
    description: "Designed and programmed PLC logic to automate the distillation process for better efficiency and safety.",
    tags: ["PLC Programming", "Process Control", "Safety Systems"],
    featured: true,
  },
  {
    id: "2",
    title: "Vision Inspection",
    description: "Developed an automated system for product quality checking using sensors and vision technology.",
    tags: ["Vision Systems", "Quality Control", "Sensors"],
    featured: true,
  },
  {
    id: "3",
    title: "Ultrasonic Cleaning",
    description: "Implemented PLC-based control for an ultrasonic cleaning setup to ensure consistent performance.",
    tags: ["PLC Programming", "Ultrasonic Technology", "Process Control"],
    featured: true,
  },
  {
    id: "4",
    title: "Linear Robot",
    description: "Programmed and tested linear robot movements for precise and reliable industrial operations.",
    tags: ["Robotics", "Motion Control", "PLC Programming"],
    featured: true,
  },
  {
    id: "5",
    title: "Bespoke Machine Automation",
    description: "Worked on custom machine automation projects tailored to unique client requirements.",
    tags: ["Custom Automation", "System Design", "Integration"],
    featured: false,
  },
];
