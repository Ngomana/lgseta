"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@athlon/ui";

import { TypeOf } from "zod";
import { aiNavMain } from "./ai.nav.list";
import { AINavMain } from "./ai.nav.main";
import { title } from "process";

type AINavProps = {
  selected: "Chat" | "Tips";
  setSelected: (value: "Chat" | "Tips") => void;
};

export default function AINavUI({
  selected,
  setSelected,
  ...props
}: AINavProps & React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <span className="text-sm font-semibold px-2">AI Assistance</span>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <AINavMain
          items={aiNavMain}
          selected={selected}
          onSelect={(title) => {
            if (title === "Chat" || title === "Tips") {
              setSelected(title);
            }
          }}
        />
      </SidebarContent>
    </Sidebar>
  );
}
