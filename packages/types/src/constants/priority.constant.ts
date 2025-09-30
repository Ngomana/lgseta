// constants/priority.constants.ts

export const TIME_UNITS = {
  MINUTES: "Minutes",
  HOURS: "Hours",
  DAYS: "Days",
} as const;

export type TimeUnit = typeof TIME_UNITS[keyof typeof TIME_UNITS];

export const PRIORITY_LEVELS = {
  URGENT: "Urgent",
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
} as const;

export type PriorityLevel = typeof PRIORITY_LEVELS[keyof typeof PRIORITY_LEVELS];

// Priority configuration with SLA times
export const PRIORITY_CONFIG = {
  [PRIORITY_LEVELS.URGENT]: {
    title: "Urgent",
    description: "System down, critical functionality unavailable, security breach",
    response_time: 15,
    response_unit: TIME_UNITS.MINUTES,
    resolution_time: 4,
    resolution_unit: TIME_UNITS.HOURS,
    color: "#dc2626", // Red
    sort_order: 1,
  },
  [PRIORITY_LEVELS.HIGH]: {
    title: "High", 
    description: "Major functionality impaired, significant business impact",
    response_time: 1,
    response_unit: TIME_UNITS.HOURS,
    resolution_time: 8,
    resolution_unit: TIME_UNITS.HOURS,
    color: "#ea580c", // Orange
    sort_order: 2,
  },
  [PRIORITY_LEVELS.MEDIUM]: {
    title: "Medium",
    description: "Minor functionality issues, workaround available",
    response_time: 4,
    response_unit: TIME_UNITS.HOURS,
    resolution_time: 2,
    resolution_unit: TIME_UNITS.DAYS,
    color: "#ca8a04", // Yellow
    sort_order: 3,
  },
  [PRIORITY_LEVELS.LOW]: {
    title: "Low",
    description: "Minor issues, feature requests, general questions",
    response_time: 8,
    response_unit: TIME_UNITS.HOURS,
    resolution_time: 5,
    resolution_unit: TIME_UNITS.DAYS,
    color: "#16a34a", // Green
    sort_order: 4,
  },
} as const;

// Helper function to get all priorities as array
export const getAllPriorities = () => {
  return Object.entries(PRIORITY_CONFIG).map(([key, config]) => ({
    id: key,
    ...config,
  }));
};

// Helper function to get priority by level
export const getPriorityByLevel = (level: PriorityLevel) => {
  return PRIORITY_CONFIG[level];
};

// Helper function to get priority color
export const getPriorityColor = (level: PriorityLevel) => {
  return PRIORITY_CONFIG[level].color;
};

// Helper function to format SLA time
export const formatSLATime = (time: number, unit: TimeUnit): string => {
  const unitText = unit.toLowerCase();
  return `${time} ${time === 1 ? unitText.slice(0, -1) : unitText}`;
};

// Function to seed priorities in database with default SLA times
// export const getPrioritySeedData = () => {
//   return Object.entries(PRIORITY_METADATA).map(([level, metadata]) => {
//     const defaultSLA = DEFAULT_SLA_CONFIG[level as PriorityLevel];
//     return {
//       title: level,
//       description: metadata.description,
//       response_time: defaultSLA.response_time,
//       response_unit: defaultSLA.response_unit,
//       resolution_time: defaultSLA.resolution_time,
//       resolution_unit: defaultSLA.resolution_unit,
//       color: metadata.color,
//       sort_order: metadata.sort_order,
//     };
//   });
// };