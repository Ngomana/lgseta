export interface TicketAIResponses {
    title: string;
    category: "Account Management" | "Email & Communication" | "Software & Applications" | "Hardware & Equipment" | "Network & Connectivity" | "Security & Access" | "Other";
    subcategory: string;
    priority: "Low" | "Medium" | "High" | "Critical";
    suggested_tags?: string[];
}

export interface MessageAIResponse {
    response: string;
    isITRelated: boolean;
    category: "Account Management" | "Email & Communication" | "Software & Applications" | "Hardware & Equipment" | "Network & Connectivity" | "Security & Access" | "Other";
}

export interface AITipsResponse {
    id: string;
    title: string;
    content: string;
    category: "hardware" | "software" | "network" | "access" | "other" | "non-it";
    icon: string;
    color: string; // e.g., "bg-blue-500", "bg-green-500", etc.
}

// =========================
// Types
// =========================
export type RawAIClassification = {
    title: string;
    base_category_title:
    | "Bug Report"
    | "Feature Request"
    | "Technical Support"
    | "Change Request"
    | "Asset Ticket";
    subcategory_title:
    | "Account Management"
    | "Email & Communication"
    | "Network & Connectivity"
    | "Software & Applications"
    | "Hardware & Equipment"
    | "Security & Access"
    | "Other";
    priority_title: "Urgent" | "High" | "Medium" | "Low";
    suggested_tags?: string[];
};

export type CreateTicketWithAIInput = {
    description: string;
    createdAt?: Date;
    updatedAt?: Date;
};

export type CreateTicketWithAIResult = {
    ticketId: number;
    ticketNumber: string; // replace with your inferred Drizzle type, e.g. typeof ticketTable.$inferSelect
    ai: RawAIClassification;
};
