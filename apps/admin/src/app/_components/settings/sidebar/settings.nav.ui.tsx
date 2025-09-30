"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@athlon/ui";
import { SettingsNavMain } from "./settings.nav.main";
import { settingsNavMain } from "./settings.nav.list";

type SettingsNavUIProps = {
  selected: "General" | "Notifications" | "Security" | "Profile";
  setSelected: (
    value: "General" | "Notifications" | "Security" | "Profile"
  ) => void;
};

export default function SettingsNavUI({
  selected,
  setSelected,
  ...props
}: SettingsNavUIProps & React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <span className="text-sm font-semibold px-2">Settings</span>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SettingsNavMain
          items={settingsNavMain}
          selected={selected}
          onSelect={(title) => {
            if (
              title === "General" ||
              title === "Notifications" ||
              title === "Security" ||
              title === "Profile"
            ) {
              setSelected(title);
            }
          }}
        />
      </SidebarContent>
    </Sidebar>
  );
}
