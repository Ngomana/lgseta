"use client";

import React from 'react';
import { GetTicketDetails } from '@athlon/types';
import { Badge } from '@athlon/ui';
import TicketCard from './ticket.card';

interface StatusColumnProps {
  id: string;
  label: string;
  statusId: number;
  tickets: GetTicketDetails[];
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, targetStatus: string, statusId: number) => void;
  canDrop: boolean;
  isGrayedOut: (ticket: GetTicketDetails) => boolean;
  onTicketClick: (ticketId: string) => void;
  onEscalate?: (ticketId: string) => void;
  onReassign?: (ticketId: string) => void;
  onMoveToUnassigned?: (ticketId: string) => void;
  isRootUser: boolean;
}

export default function StatusColumn({
  id,
  label,
  statusId,
  tickets,
  onDragOver,
  onDrop,
  canDrop,
  isGrayedOut,
  onTicketClick,
  onEscalate,
  onReassign,
  onMoveToUnassigned,
  isRootUser
}: StatusColumnProps) {
  const handleDrop = (e: React.DragEvent) => {
    if (canDrop) {
      onDrop(e, id, statusId);
    }
  };

  return (
    <div
      className={`flex-shrink-0 w-72 rounded-lg border ${
        canDrop ? 'hover:border-primary dark:hover:border' : 'opacity-50'
      }`}
      onDragOver={canDrop ? onDragOver : undefined}
      onDrop={handleDrop}
    >
      <div className="p-3 font-medium border-b bg-muted-foreground dark:bg-muted rounded-t-lg flex items-center justify-between">
        <span className="text-muted dark:text-white">
          {label}
          {id === 'Open' && label === 'Assigned' && (
            <span className="ml-1 text-xs text-slate-500 dark:text-white">
              (Open tickets)
            </span>
          )}
        </span>
        <Badge variant="default">
          {tickets.length}
        </Badge>
      </div>
      
      <div className="p-2 max-h-[calc(100vh-280px)] overflow-y-auto">
        {tickets.length ? (
          tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              isGrayedOut={isGrayedOut(ticket)}
              onDragStart={(e, ticketId) => {
                e.dataTransfer.setData('ticketId', ticketId);
              }}
              onClick={onTicketClick}
              onEscalate={onEscalate}
              onReassign={onReassign}
              onMoveToUnassigned={onMoveToUnassigned}
              isRootUser={isRootUser}
            />
          ))
        ) : (
          <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
            No tickets
          </div>
        )}
      </div>
    </div>
  );
}