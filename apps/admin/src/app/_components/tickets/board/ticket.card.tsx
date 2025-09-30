"use client";

import React from 'react';
import { GetTicketDetails } from '@athlon/types';
import { Badge, Avatar, AvatarFallback, AvatarImage, Button, Card, CardTitle } from '@athlon/ui';
import { ClockIcon, AlertCircleIcon, MoreHorizontalIcon, ShieldIcon, AlertTriangleIcon, UserPlusIcon, UndoIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@athlon/ui';

interface TicketCardProps {
  ticket: GetTicketDetails;
  isGrayedOut: boolean;
  onDragStart: (e: React.DragEvent, ticketId: string) => void;
  onClick: (ticketId: string) => void;
  onEscalate?: (ticketId: string) => void;
  onReassign?: (ticketId: string) => void;
  onMoveToUnassigned?: (ticketId: string) => void;
  isRootUser: boolean;
}

export default function TicketCard({
  ticket,
  isGrayedOut,
  onDragStart,
  onClick,
  onEscalate,
  onReassign,
  onMoveToUnassigned,
  isRootUser
}: TicketCardProps) {
  // Priority badge variant based on your priority enum
  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case 'Urgent':
      case 'High':
        return 'destructive';
      case 'Medium':
        return 'default'; // You might want 'warning' if available
      case 'Low':
      default:
        return 'secondary';
    }
  };

  // Calculate SLA status based on ticket dates and priority
  const getSLAStatus = (ticket: GetTicketDetails) => {
    // This would use your priority table's response_time and resolution_time
    // For now, using simple logic - you'd implement based on your SLA requirements
    const createdAt = new Date(ticket.created_at);
    const now = new Date();
    const hoursElapsed = (now.getTime() - createdAt.getTime()) / (1000 * 60 * 60);

    // Simple SLA calculation - replace with your actual logic
    const slaHours = ticket.priority === 'Urgent' ? 1 :
      ticket.priority === 'High' ? 4 :
        ticket.priority === 'Medium' ? 8 : 24;

    if (hoursElapsed > slaHours) {
      return { status: 'breached', display: 'Overdue' };
    }

    const timeLeft = Math.ceil(slaHours - hoursElapsed);
    return { status: 'ok', display: `${timeLeft}h left` };
  };

  const slaStatus = getSLAStatus(ticket);

  return (
    <Card
      className={`group relative p-4 mb-2 cursor-pointer hover:bg-muted-foreground ${isGrayedOut ? 'opacity-50' : 'opacity-100'
        }`}
      onClick={() => onClick(ticket.id?.toString() || '')}
      draggable={!isGrayedOut} // Prevent dragging of grayed out tickets
      onDragStart={(e) => onDragStart(e, ticket.id?.toString() || '')}
    >
      <div className="flex justify-between items-start mb-2">
        <Badge variant={getPriorityVariant(ticket.priority || 'Low')}>
          {ticket.priority || 'Low'}
        </Badge>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          #{ticket.ticketNumber || ticket.id}
        </div>
      </div>

      <CardTitle className="font-medium text-sm mb-2 text-slate-900 dark:text-white">
        <h3>{ticket.title}</h3>
      </CardTitle>

      <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2">
        <span>{ticket.category}</span>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          <Avatar className="h-6 w-6">
            <AvatarImage />
            <AvatarFallback>
              {ticket.assigned_to ? ticket.assigned_to.charAt(0).toUpperCase() : '?'}
            </AvatarFallback>
          </Avatar>
        </div>

        <div className="flex items-center gap-1 text-xs">
          {slaStatus.status === 'breached' ? (
            <div className="flex items-center text-red-500">
              <AlertCircleIcon className="h-3 w-3 mr-1" />
              <span>{slaStatus.display}</span>
            </div>
          ) : (
            <div className="flex items-center text-green-500">
              <ClockIcon className="h-3 w-3 mr-1" />
              <span>{slaStatus.display}</span>
            </div>
          )}
        </div>
      </div>

      {/* Root user actions for grayed out tickets */}
      {isRootUser && isGrayedOut && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 hover:opacity-100">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full bg-slate-100 dark:bg-muted hover:bg-slate-200 dark:hover:bg-slate-600"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontalIcon className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-2" align="end">
              <div className="space-y-1">
                <h4 className="text-sm font-medium mb-2 flex items-center">
                  <ShieldIcon className="h-4 w-4 mr-1 text-blue-500" />
                  Root Actions
                </h4>
                {onEscalate && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-left font-normal"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEscalate(ticket.id?.toString() || '');
                    }}
                  >
                    <AlertTriangleIcon className="h-4 w-4 mr-2 text-amber-500" />
                    Escalate
                  </Button>
                )}
                {onReassign && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-left font-normal"
                    onClick={(e) => {
                      e.stopPropagation();
                      onReassign(ticket.id?.toString() || '');
                    }}
                  >
                    <UserPlusIcon className="h-4 w-4 mr-2 text-green-500" />
                    Reassign
                  </Button>
                )}
                {onMoveToUnassigned && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-left font-normal"
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveToUnassigned(ticket.id?.toString() || '');
                    }}
                  >
                    <UndoIcon className="h-4 w-4 mr-2 text-blue-500" />
                    Move to Unassigned
                  </Button>
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      )}
    </Card>
  );
}