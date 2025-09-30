"use client";

import { apiClient } from "../../providers.tanstack";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, Input } from "@athlon/ui";
import {
  FolderOpen,
  LaptopMinimalCheck,
  Pickaxe,
  TicketCheck,
} from "lucide-react";


export default function TicketCards() {
  const queryClient = useQueryClient();

  const {
    data: response,

  } = apiClient.ticket.fetchTicketsByUserId.useQuery();

  const tickets = response?.data || [];

  const safeTickets = Array.isArray(tickets) ? tickets : [];

  const openTickets = safeTickets.filter((t) => t.status === "Open").length;
  const inProgressTickets = safeTickets.filter(
    (t) => t.status === "In Progress"
  ).length;
  const resolvedTickets = safeTickets.filter((t) => t.status === "Resolved").length;
  const closedTickets = safeTickets.filter((t) => t.status === "Closed").length;

  return (
    <div className="">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 pb-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
            <FolderOpen />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openTickets}</div>
            <p className="text-xs text-muted-foreground">Awaiting response</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Pickaxe />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressTickets}</div>
            <p className="text-xs text-muted-foreground">Being worked on</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <LaptopMinimalCheck />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolvedTickets}</div>
            <p className="text-xs text-muted-foreground">Completed tickets</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <TicketCheck />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{safeTickets.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
