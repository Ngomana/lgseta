"use client";

import { icons, InfoIcon, TicketCheckIcon } from "lucide-react";


// userNav.ts
export const userNavMain = [
  {
    title: "Tickets",
    url: "/dashboard/",
    icon: TicketCheckIcon,
    isActive: false,
    items: [
      {
        title: "Submit a Ticket",
        url: "/dashboard/",
      },
      {
        title: "All Tickets",
        url: "#",
      },
    ],
  },
  {
    title: "Knowledge Base",
    url: "/dashboard/knowledge-base",
    icon: InfoIcon,
    items: [
      {
        title: "Dashboard",
        url: "/dashboard/knowledge-base",
      },
      {
        title: "Quick Tips ",
        url: "#",
      },
      {
        title: "FAQ",
        url: "#",
      },
    ],
  },

];

