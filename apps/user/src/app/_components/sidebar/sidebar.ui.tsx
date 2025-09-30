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
} from "@athlon/ui";

import { NavQuick } from "@athlon/ui";
import { AlarmClock, type LucideIcon } from "lucide-react";
import { UserOutput } from "@athlon/types";
import NavFooterUI from "./sidebar.footer";

interface IProps {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavigationBarProps {
  navMain: IProps[];
  user: UserOutput;
}

export function NavigationBar({
  navMain,
  user,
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
        {user && <NavFooterUI user={user} />}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
