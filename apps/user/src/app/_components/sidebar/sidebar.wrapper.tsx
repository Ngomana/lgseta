'use client';

import { NavigationBar } from "./sidebar.ui";
import { UserOutput } from "@athlon/types";

// Import your navigation items and convert them to serializable format
import { Home, TicketIcon, BotIcon, Database } from "lucide-react"; // Import your actual icons

// Create serializable navigation data
const navItems = [
  { name: "Dashboard", url: "/dashboard", icon: Home },
  { name: "My Tickets", url: "/dashboard/tickets", icon: TicketIcon },
  { name: "Knowledge Base", url: "/dashboard/knowledge", icon: Database },
  { name: "AI Assistance", url: "#", icon: BotIcon },
  // Add all your navigation items here
];

interface NavigationWrapperProps {
  user: UserOutput | null;
}

export function NavigationWrapper({ user }: NavigationWrapperProps) {
  // If no user, you might want to show a loading state or default
  if (!user) {
    return (
      <NavigationBar 
        navMain={navItems} 
        user={{} as UserOutput} // or handle this case appropriately
      />
    );
  }

  return (
    <NavigationBar navMain={navItems} user={user} />
  );
}