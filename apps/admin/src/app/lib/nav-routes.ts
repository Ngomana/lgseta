import { BarChart3, ChartArea, GraduationCap, Home, Paperclip, ServerIcon, Ticket, TicketIcon, UserCog2, Users } from "lucide-react";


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
    name: "Assets",
    url: "/dashboard/assets",
    icon: ServerIcon,
  },
  {
    name: "Knowledge Base",
    url: "/dashboard/knowledge",
    icon: GraduationCap,
  },
  {
    name: "Reports",
    url: "/dashboard/reports",
    icon: ChartArea,
  },
  {
    name: "Users",
    url: "/dashboard/users",
    icon: UserCog2,
  },
];
