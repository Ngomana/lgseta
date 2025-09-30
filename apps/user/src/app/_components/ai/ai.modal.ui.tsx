"use client";

import { Dialog, DialogContent, DialogTitle, NavMain, SidebarProvider } from "@athlon/ui";
import { useState } from "react";
import AIChatUI from "./ai.chat.ui";
import AITicketUI from "./ai.ticket.ui";
import AITipsUI from "./ai.tips.ui";
import AINavUI from "./ai.nav.ui";
import { userNavMain } from "../../../../../../packages/ui/src/config/userNav";
import { NavigationBar } from "../sidebar/sidebar.ui";

const AIPages = {
  Chat: <AIChatUI />,
  Tips: <AITipsUI />,
};

export default function AIModalUI({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [selected, setSelected] = useState<keyof typeof AIPages>("Chat");
  return (
    <div className="">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTitle className="sr-only">AI Assistant</DialogTitle>
          <DialogContent
            className="max-w-5xl h-[85vh] p-0 overflow-hidden flex"
            style={{ maxWidth: "1000px" }}
          >
            <SidebarProvider className="h-full w-full">
              <AINavUI selected={selected} setSelected={setSelected}/>
                <div className="flex-grow ">
                    {AIPages[selected]}
                </div>
            </SidebarProvider>
          </DialogContent>
        </Dialog>
    </div>
  );
}
