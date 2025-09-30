"use client";

import {
  SidebarGroup,
  SidebarMenu,
  Collapsible,
  SidebarMenuItem,
  CollapsibleTrigger,
  SidebarMenuButton,
  CollapsibleContent,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@athlon/ui";
import { ChevronRight } from "lucide-react";

export function SettingsNavMain({
  items,
  selected,
  onSelect,
}: {
  items: {
    title: string;
    url: string;
    icon?: React.ComponentType<any>;
    isActive?: boolean;
  }[];
  selected: string;
  onSelect: (title: string) => void;
}) {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              onClick={() => onSelect(item.title)}
              tooltip={item.title}
              className={`hover:bg-muted transition-colors rounded-md ${
                selected === item.title ? "bg-muted text-foreground" : ""
              }`}
            >
              {item.icon && <item.icon />}
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
