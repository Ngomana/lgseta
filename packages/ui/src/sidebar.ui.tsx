"use client";

import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "./sidebar";

import { NavQuick } from "./nav-quick";
import { AlarmClock, type LucideIcon } from "lucide-react";
import { NavUser } from "./nav-user";

// This is sample data.
const data = {
  user: {
    name: "Akani Mashimbye",
    email: "akanim@lgseta.org.za",
    avatar: "https://lgseta.org.za/wp-content/uploads/2023/03/LGSETA-Logo-horizontal-fc-on-white1.png",
  },
}

interface IProps {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavigationBarProps {
  navMain: IProps[];
}

export function NavigationBar({
  navMain,
}: NavigationBarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="-ml-0.5">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="bg-slate/50 text-sidebar-primary-foreground flex aspect-square items-center justify-center rounded-lg">
                  <img src="https://lgseta.org.za/wp-content/uploads/2023/03/LGSETA-Logo-horizontal-fc-on-white1.png" alt="Logo" className="size-32" />
                </div>
                {/* <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">LGSETA</span>
                  <span className="truncate text-xs">Creating Greater Impact</span>
                </div> */}
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavQuick quick={navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
