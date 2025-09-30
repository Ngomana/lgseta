"use client";

import {
  BellIcon,
  icons,
  InfoIcon,
  KeySquareIcon,
  SettingsIcon,
  TicketCheckIcon,
  UserIcon,
} from "lucide-react";

// userNav.ts
export const settingsNavMain = [
  {
    title: "General",
    url: "/dashboard",
    icon: SettingsIcon,
    isActive: false,
  },
  {
    title: "Notifications",
    url: "#",
    icon: BellIcon,
  },
    {
    title: "Security",
    url: "#",
    icon: KeySquareIcon,
    isActive: false,
  },
  {
    title: "Profile",
    url: "#",
    icon: UserIcon,
  },
];
