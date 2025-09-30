"use client";

import React, { useMemo } from 'react';
import { GetTicketDetails } from '@athlon/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Progress
} from '@athlon/ui';
import { CheckIcon, XIcon, UserIcon } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  avatar?: string;
  department?: string;
  permissions?: string[];
}

interface AssignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  onCancel: () => void;
  agents: Agent[];
  selectedAssignee: string | null;
  setSelectedAssignee: (id: string | null) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tickets: GetTicketDetails[];
}

export function AssignDialog({
  open,
  onOpenChange,
  onConfirm,
  onCancel,
  agents,
  selectedAssignee,
  setSelectedAssignee,
  activeTab,
  setActiveTab,
  tickets
}: AssignDialogProps) {
  // Calculate agent metrics for assignment
  const agentMetrics = useMemo(() => {
    return agents.map((agent) => {
      const agentTickets = tickets.filter(
        (t) => t.assigned_to && t.assigned_to === agent.id,
      );
      
      // Count tickets by status
      const ticketsByStatus = {
        open: agentTickets.filter((t) => t.status === 'Open').length,
        in_progress: agentTickets.filter((t) => t.status === 'In Progress').length,
        pending: agentTickets.filter((t) => t.status === 'Pending').length,
        resolved: agentTickets.filter((t) => t.status === 'Resolved').length,
        closed: agentTickets.filter((t) => t.status === 'Closed').length,
      };
      
      // Calculate load percentage (simple version - could be more sophisticated)
      const totalTickets = agentTickets.length;
      const activeTickets =
        ticketsByStatus.open +
        ticketsByStatus.in_progress +
        ticketsByStatus.pending;
      const loadPercentage = Math.min(
        Math.round((activeTickets / 10) * 100),
        100,
      ); // Assuming 10 tickets is 100% load
      
      return {
        agent,
        totalTickets,
        activeTickets,
        ticketsByStatus,
        loadPercentage,
      };
    }).sort((a, b) => a.loadPercentage - b.loadPercentage); // Sort by load, least loaded first
  }, [agents, tickets]);

  // Find suggested agent (the one with lowest load)
  const suggestedAgent = agentMetrics.length > 0 ? agentMetrics[0]?.agent : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-slate-900 dark:text-white">
            Assign Ticket
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            Select an agent to assign this ticket to. The system will show
            each agent's current workload.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full mt-2"
        >
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Agents</TabsTrigger>
            <TabsTrigger value="suggested">Suggested</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-4">
            <div className="max-h-[300px] overflow-y-auto space-y-3">
              {agentMetrics.map((data) => (
                <div
                  key={data.agent.id}
                  className={`p-4 border rounded-lg dark:border-slate-700 cursor-pointer ${
                    selectedAssignee === data.agent.id 
                      ? 'border-primary ring-2 ring-primary/20' 
                      : 'hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                  onClick={() => setSelectedAssignee(data.agent.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={data.agent.avatar} />
                        <AvatarFallback>
                          {data.agent.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium text-slate-900 dark:text-white">
                          {data.agent.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {data.agent.department || 'Support'}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        data.loadPercentage > 80
                          ? 'destructive'
                          : data.loadPercentage > 50
                            ? 'destructive'
                            : 'default'
                      }
                    >
                      {data.loadPercentage}% Load
                    </Badge>
                  </div>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-300">
                        Current tickets: {data.totalTickets}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        Active: {data.activeTickets}
                      </span>
                    </div>
                    <Progress value={data.loadPercentage} className="h-2" />
                    <div className="flex gap-2 mt-2">
                      <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs">
                        Open: {data.ticketsByStatus.open}
                      </div>
                      <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs">
                        In Progress: {data.ticketsByStatus.in_progress}
                      </div>
                      <div className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-xs">
                        Pending: {data.ticketsByStatus.pending}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="suggested">
            {suggestedAgent ? (
              <div className="p-4 border rounded-lg dark:border-slate-700 border-teal-200 bg-teal-50/50 dark:bg-teal-900/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
                    <UserIcon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-white">
                      Suggested Agent
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Based on current workload and ticket distribution
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 border rounded-lg dark:border-slate-700 bg-white dark:bg-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={suggestedAgent.avatar} />
                        <AvatarFallback>
                          {suggestedAgent.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium text-slate-900 dark:text-white">
                          {suggestedAgent.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {suggestedAgent.department || 'Support'}
                        </p>
                      </div>
                    </div>
                    <Badge variant="default">Recommended</Badge>
                  </div>
                  <div className="mt-2 space-y-2">
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      This agent has the lowest workload and is best
                      positioned to handle this ticket.
                    </div>
                    <Button
                      className="w-full mt-2"
                      onClick={() => setSelectedAssignee(suggestedAgent.id)}
                    >
                      Select Recommended Agent
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 text-center">
                <p className="text-slate-500 dark:text-slate-400">
                  No agents available for suggestion
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
        
        <DialogFooter className="flex items-center justify-between mt-4">
          <Button variant="outline" onClick={onCancel}>
            <XIcon className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={!selectedAssignee}>
            <CheckIcon className="mr-2 h-4 w-4" />
            Assign Ticket
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}