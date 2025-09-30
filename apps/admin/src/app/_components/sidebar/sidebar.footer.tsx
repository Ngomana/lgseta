"use client";

// import { User } from "@athlon/types";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    SidebarMenuButton,
    Avatar,
    AvatarImage,
    AvatarFallback,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "@athlon/ui";
import { BotIcon, Settings, BellIcon, LogOut } from "lucide-react";
import SettingsUI from "../settings/settings.ui";
import { useState } from "react";
import AIModalUI from "../ai/ai.modal.ui";
import { UserOutput } from "@athlon/types";
import { useLogout } from "../auth/user.logout";

export default function NavFooterUI({ user }: { user: UserOutput }) {
    const [open, setOpen] = useState(false);
    const [aiOpen, setAIOpen] = useState(false);
    const handleLogout = useLogout();

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <SidebarMenuButton className="w-full flex items-center gap-3 rounded-md hover:bg-muted transition-colors">
                        <Avatar className="h-7 w-7 -ml-1.5 flex items-center justify-center rounded-full bg-blue-900">
                            <AvatarImage src="/avatars/me.jpg" alt="@you" />
                            <AvatarFallback className="text-white bg-transparent font-medium text-[0.75rem] ml-0.5">
                                {user?.full_name
                                    ?.split(" ")
                                    .map((n) => n[0])
                                    .join("") || "U"}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col text-xs">
                            <span>{user?.full_name}</span>
                            <span>{user?.email}</span>
                        </div>
                    </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    className="w-[14.75rem] text-sm p-3 mb-3 bg-white dark:bg-muted/50 shadow-lg rounded-md"
                    side="top"
                    align="start"
                >
                    <DropdownMenuItem className=" hover:cursor-pointer">
                        <Avatar className="h-8 w-8 rounded-md bg-blue-900 p-1.5">
                            <AvatarImage src="/avatars/me.jpg" alt="@you" />
                            <AvatarFallback className="text-white bg-transparent">
                                {user?.full_name
                                    ?.split(" ")
                                    .map((n) => n[0])
                                    .join("") || "U"}
                            </AvatarFallback>
                        </Avatar>

                        <div className="flex flex-col text-xs">
                            <span>{user.full_name}</span>
                            <span>{user.email}</span>
                        </div>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator className="my-1 border-b border-muted dark:border-gray-100" />

                    <DropdownMenuItem
                        onClick={() => setAIOpen(true)}
                        className="flex hover:cursor-pointer items-center px-2 py-1"
                    >
                        <BotIcon className="mr-2 h-4 w-4" />
                        <span>AI Assistant</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => setOpen(true)}
                        className="flex items-center  hover:cursor-pointer px-2 py-1"
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem className="flex items-center hover:cursor-pointer px-2 py-1">
                        <BellIcon className="mr-2 h-4 w-4" />
                        <span>Notifications</span>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator className="my-1 border-b border-muted dark:border-gray-100" />

                    {/* <DropdownMenuItem className="flex items-center hover:cursor-pointer px-2 py-1">
            <HelpCircle className="mr-2 h-4 w-4" />
            <span>Help</span>
          </DropdownMenuItem> */}
                    <DropdownMenuItem
                        onClick={handleLogout}
                        className="flex items-center hover:cursor-pointer px-2 py-1 text-red-600">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Logout</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <SettingsUI open={open} setOpen={setOpen} />
            <AIModalUI open={aiOpen} setOpen={setAIOpen} />
        </>
    );
}
