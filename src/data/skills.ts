import type { Skill } from './types';

export const skills: Skill[] = [
  // PLC Platforms
  { id: "1", name: "Siemens S7-1200/1500", category: "plc", level: 90 },
  { id: "2", name: "Allen Bradley ControlLogix", category: "plc", level: 85 },
  { id: "3", name: "Omron NX/NJ Series", category: "plc", level: 80 },
  { id: "4", name: "Delta DVP/AS Series", category: "plc", level: 85 },
  { id: "5", name: "Festo CPX/CEC", category: "plc", level: 75 },
  
  // HMI Platforms
  { id: "6", name: "Siemens WinCC", category: "hmi", level: 90 },
  { id: "7", name: "Factory Talk View", category: "hmi", level: 85 },
  { id: "8", name: "NB-Designer", category: "hmi", level: 80 },
  { id: "9", name: "Proface GP-Pro EX", category: "hmi", level: 75 },
  { id: "10", name: "DIA Screen", category: "hmi", level: 80 },
  
  // Programming Languages
  { id: "11", name: "Ladder Logic (LD)", category: "programming", level: 95 },
  { id: "12", name: "Structured Text (ST)", category: "programming", level: 85 },
  { id: "13", name: "Function Block (FBD)", category: "programming", level: 80 },
  { id: "14", name: "C / C++", category: "programming", level: 70 },
  
  // Tools & Software
  { id: "15", name: "TIA Portal", category: "tools", level: 90 },
  { id: "16", name: "Studio 5000", category: "tools", level: 85 },
  { id: "17", name: "Sysmac Studio", category: "tools", level: 80 },
  { id: "18", name: "Codesys", category: "tools", level: 85 },
  { id: "19", name: "Delta WPLSoft/ISPSoft", category: "tools", level: 80 },
  
  // Communication Protocols
  { id: "20", name: "PROFINET", category: "communication", level: 85 },
  { id: "21", name: "EtherNet/IP", category: "communication", level: 80 },
  { id: "22", name: "Modbus TCP/RTU", category: "communication", level: 90 },
  { id: "23", name: "OPC UA", category: "communication", level: 75 },
];

export const plcBrands = [
  "Siemens",
  "Allen Bradley",
  "Omron",
  "Delta",
  "Festo",
];
