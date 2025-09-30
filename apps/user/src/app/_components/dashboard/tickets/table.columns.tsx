"use client";

import { ColumnDef } from "@tanstack/react-table";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Checkbox,
} from "@athlon/ui";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { GetCommentDetails, GetTicketDetails } from "@athlon/types";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@athlon/ui";
import InitialProvider from "../../utils/initial.provider";
import TicketViewSheet from "./ticket.view.ui";
import { useState } from "react";
import AllUserCommentProvider from "../../utils/all.comment.provider";


export const columns: ColumnDef<GetTicketDetails, GetCommentDetails>[] = [
  {
    accessorKey: "ticketNumber",
    header: "Ticket No",
  },
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;
      const color =
        status === "Open"
          ? "bg-green-100 text-green-700 border-green-600"
          : status === "In Progress"
            ? "bg-yellow-100 text-yellow-700 border-yellow-600"
            : status === "Resolved"
              ? "bg-gray-100 text-gray-700 border-gray-600"
              : status === "Pending"
                ? "bg-orange-100 text-orange-700 border-orange-600"
                : status === "Closed"
                  ? "bg-gray-100 text-gray-700 border-gray-600"
                  : "bg-red-100 text-red-700 border-red-600";

      return (
        <span
          className={`px-2 py-1 border rounded text-sm font-medium ${color}`}
        >
          {status}
        </span>
      );
    },
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => {
      const priority = row.original.priority;
      const color =
        priority === "Urgent"
          ? "bg-red-100 text-red-700 border-red-600"
          : priority === "High"
            ? "bg-orange-100 text-orange-700 border-orange-600"
            : priority === "Medium"
              ? "bg-yellow-100 text-yellow-700 border-yellow-600"
              : "bg-blue-100 text-blue-700 border-blue-600";

      return (
        <span
          className={`px-2 py-1 border rounded text-sm font-medium ${color}`}
        >
          {priority}
        </span>
      );
    },
  },
  {
    accessorKey: "assigned_to",
    header: "Assigned To",
    cell: ({ row }) => {
      const assignedTo = row.original.assigned_to || "Unassigned";
      return (
        <div className="flex items-center gap-2">
          <Avatar className="w-7 h-7">
            <AvatarImage src="/avatars.me.jbg" alt="@you" />
            <AvatarFallback className="text-white bg-blue-700 ">
              {<InitialProvider user={assignedTo} />}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-slate-700 dark:text-slate-300 capitalize">
            {assignedTo}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "updated_at",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="h-8 p-0"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Updated At
        <ArrowUpDown className="" />
      </Button>
    ),
    cell: ({ row }) =>
      new Date(row.getValue("updated_at")).toLocaleDateString(),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const [open, setOpen] = useState(false);
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              <AllUserCommentProvider>
                {({ comment }) => (
                  <TicketViewSheet
                    open={open}
                    setOpen={setOpen}
                    ticket={row.original}
                    comments={comment}
                    trigger={
                      <p
                        className="text-white hover:text-white"
                        onClick={() => setOpen(true)}
                      >
                        View Details
                      </p>
                    }
                  />
                )}
              </AllUserCommentProvider>


            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
