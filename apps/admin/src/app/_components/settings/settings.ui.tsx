"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  SidebarProvider,
} from "@athlon/ui";
import React, { useState } from "react";
import SettingsNavUI from "./sidebar/settings.nav.ui";
import ThemeSettingsUI from "./theme.ui";
import NotificationsUI from "./notifications.ui";
import SecurityUI from "./security.ui";
import { UserProvider } from "../users/user.provider";
import ProfileUI from "./profile.ui";

const settingViews = {
  General: <ThemeSettingsUI />,
  Notifications: <NotificationsUI />,
  Security: <SecurityUI />,
  Profile: (
    <UserProvider>{({ user }) => <ProfileUI user={user} />}</UserProvider>
  ),
};

export default function SettingsUI({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [selected, setSelected] =
    useState<keyof typeof settingViews>("General");
  return (
    <div className="">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">Settings</DialogTitle>
        <DialogContent
          className="max-w-5xl h-[85vh] p-0 overflow-hidden flex"
          style={{ maxWidth: "1000px" }}
        >
          <SidebarProvider className="h-full w-full">
            <SettingsNavUI selected={selected} setSelected={setSelected} />
            <div className="flex-grow  h-full w-full max-w-full">
              {settingViews[selected]}
            </div>
          </SidebarProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
