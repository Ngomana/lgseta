"use client";

import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  ScrollArea,
  Separator,
} from "@athlon/ui";
import { Bell, BellDotIcon, MessageCircle } from "lucide-react";

export default function NotificationsUI() {
  return (
    <Popover>
      <PopoverTrigger>
        <Bell className="hover:bg-gray-500 h-8 w-8 p-2 hover:rounded hover:cursor-pointer" />
      </PopoverTrigger>
      <PopoverContent className="p-0 mt-2 mr-1">
        <div className="px-4 py-6 bg-muted">
          <p className="text-gray-400 text-xs">Stay updated on your logged tickets</p>
          <div className="flex items-center mt-4">
            <Button className="text-[10px] px-2 bg-blue-500 text-white hover:bg-blue-600">
              Mark all as read
            </Button>
            <Button className="text-[10px] px-2 bg-white text-gray-800 hover:bg-gray-100 ml-2">
              Settings
            </Button>
          </div>
        </div>

        <Separator className="bg-white" />

        <div className="px-2 text-xs">
          <ScrollArea className="h-[250px] w-full">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="py-2 border-b border-gray-200 flex">
                  <div className="mr-2">
                    <BellDotIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white">New message received</p>
                    <p className="text-gray-500 py-1">
                      This is a preview of the message.
                    </p>
                    <p className="text-gray-400 text-xs">
                      Ticket #{i + 1} - Just now
                    </p>
                  </div>
                </div>
              ))}
          </ScrollArea>
        </div>

        <Separator className="" />

        <div className="p-4 text-center">
          <p className="text-sm text-gray-500">View all notifications</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
