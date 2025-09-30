import { BotIcon, GraduationCap, Home, TicketIcon } from "lucide-react";


export const navigationItems = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    name: "Tickets",
    url: "/dashboard/tickets",
    icon: TicketIcon,
  },
  {
    name: "Knowledge Base",
    url: "/dashboard/knowledge",
    icon: GraduationCap,
  },
  {
    name: "AI Assistance",
    url: "#",
    icon: BotIcon,
  },
];
