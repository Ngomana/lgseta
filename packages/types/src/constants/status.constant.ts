// constants/status.constants.ts

export const TICKET_STATUSES = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  PENDING: "Pending",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
  OVERDUE: "Overdue",
} as const;

export type TicketStatus = typeof TICKET_STATUSES[keyof typeof TICKET_STATUSES];

// Status metadata (static - these don't change)
export const STATUS_METADATA = {
  [TICKET_STATUSES.OPEN]: {
    title: "Open",
    description: "New ticket that hasn't been assigned or started",
    color: "#3b82f6", // Blue
    is_default: true,
    disabled: false,
    sort_order: 1,
    is_final: false,
  },
  [TICKET_STATUSES.IN_PROGRESS]: {
    title: "In Progress",
    description: "Ticket is currently being worked on by an agent",
    color: "#f59e0b", // Amber
    is_default: false,
    disabled: false,
    sort_order: 2,
    is_final: false,
  },
  [TICKET_STATUSES.PENDING]: {
    title: "Pending",
    description: "Waiting for customer response or external dependency",
    color: "#8b5cf6", // Purple
    is_default: false,
    disabled: false,
    sort_order: 3,
    is_final: false,
  },
  [TICKET_STATUSES.RESOLVED]: {
    title: "Resolved",
    description: "Issue has been resolved and awaits customer confirmation",
    color: "#10b981", // Emerald
    is_default: false,
    disabled: false,
    sort_order: 4,
    is_final: false,
  },
  [TICKET_STATUSES.CLOSED]: {
    title: "Closed",
    description: "Ticket is completed and closed",
    color: "#6b7280", // Gray
    is_default: false,
    disabled: false,
    sort_order: 5,
    is_final: true,
  },
  [TICKET_STATUSES.OVERDUE]: {
    title: "Overdue",
    description: "Ticket has exceeded its SLA deadline",
    color: "#dc2626", // Red
    is_default: false,
    disabled: false,
    sort_order: 6,
    is_final: false,
  },
} as const;

// Helper function to get all statuses with metadata
export const getStatusMetadata = () => {
  return Object.entries(STATUS_METADATA).map(([key, config]) => ({
    status: key as TicketStatus,
    ...config,
  }));
};

// Helper function to get status metadata by status
export const getStatusMetadataByStatus = (status: TicketStatus) => {
  return STATUS_METADATA[status];
};

// Helper function to get status color
export const getStatusColor = (status: TicketStatus) => {
  return STATUS_METADATA[status].color;
};

// Helper function to check if status is final (closed states)
export const isStatusFinal = (status: TicketStatus): boolean => {
  return STATUS_METADATA[status].is_final;
};

// Helper function to get default status
export const getDefaultStatus = (): TicketStatus => {
  const defaultEntry = Object.entries(STATUS_METADATA).find(([_, config]) => config.is_default);
  return defaultEntry ? (defaultEntry[0] as TicketStatus) : TICKET_STATUSES.OPEN;
};

// Helper function to get active statuses (not disabled)
export const getActiveStatuses = () => {
  return Object.entries(STATUS_METADATA)
    .filter(([_, config]) => !config.disabled)
    .map(([key, config]) => ({
      status: key as TicketStatus,
      ...config,
    }))
    .sort((a, b) => a.sort_order - b.sort_order);
};

// Function to seed statuses in database
export const getStatusSeedData = () => {
  return Object.entries(STATUS_METADATA).map(([status, config]) => ({
    title: status,
    description: config.description,
    color: config.color,
    is_default: config.is_default,
    disabled: config.disabled,
    sort_order: config.sort_order,
  }));
};

// Business logic helpers
export const canTransitionTo = (fromStatus: TicketStatus, toStatus: TicketStatus): boolean => {
  // Define valid status transitions
  const validTransitions: Record<TicketStatus, TicketStatus[]> = {
    [TICKET_STATUSES.OPEN]: [TICKET_STATUSES.IN_PROGRESS, TICKET_STATUSES.PENDING, TICKET_STATUSES.CLOSED],
    [TICKET_STATUSES.IN_PROGRESS]: [TICKET_STATUSES.PENDING, TICKET_STATUSES.RESOLVED, TICKET_STATUSES.CLOSED, TICKET_STATUSES.OVERDUE],
    [TICKET_STATUSES.PENDING]: [TICKET_STATUSES.IN_PROGRESS, TICKET_STATUSES.RESOLVED, TICKET_STATUSES.CLOSED, TICKET_STATUSES.OVERDUE],
    [TICKET_STATUSES.RESOLVED]: [TICKET_STATUSES.CLOSED, TICKET_STATUSES.OPEN], // Can close or reopen
    [TICKET_STATUSES.CLOSED]: [TICKET_STATUSES.OPEN], // Can reopen if needed
    [TICKET_STATUSES.OVERDUE]: [TICKET_STATUSES.IN_PROGRESS, TICKET_STATUSES.CLOSED],
  };

  return validTransitions[fromStatus]?.includes(toStatus) ?? false;
};
// Zod schema for validation (matching your colleague's approach)
import { z } from "zod";

export const ticketStatusSchema = z.enum(Object.values(TICKET_STATUSES) as [string, ...string[]]);

export const ticketStatusUpdateDto = z.object({
  ticket_id: z.number(),
  status: ticketStatusSchema,
  description: z.string().optional(),
});

export type TicketStatusUpdateDto = z.infer<typeof ticketStatusUpdateDto>;