"use client";

import React, { useState, useMemo } from 'react';
import { GetTicketDetails, GetCommentDetails, UserOutput } from '@athlon/types';
import { Badge, ScrollArea, ScrollBar } from '@athlon/ui';
import TicketCard from './ticket.card';
import StatusColumn from './status.column';
import { PendingDialog } from './pending.dialog';
import { AssignDialog } from './assign.dialog';
import { RootConfirmDialog } from '../dialog/root.confirm.dialog';
import { TicketDetails } from '../view/ticket.details';
import { useTicketOperations } from '../../hooks/use.ticket.operations';
import { usePermissions } from '../../hooks/use.permission';

interface TicketsBoardClientProps {
  initialTickets: GetTicketDetails[];
  initialComments: GetCommentDetails[];
  users: UserOutput[];
}

export function TicketsBoard({
  initialTickets,
  initialComments,
  users,
}: TicketsBoardClientProps) {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [tickets, setTickets] = useState(initialTickets);

  // Permission-based UI control
  const { canAssignTickets, canUpdateAllTickets, canDeleteTickets, isAdmin, isRootAdmin } = usePermissions();

  // Ticket operations (drag/drop, status updates, etc.)
  const {
    pendingDialog,
    assignDialog,
    rootConfirmDialog,
    draggedTicketId,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handlePendingConfirm,
    handlePendingCancel,
    handleAssignConfirm,
    handleAssignCancel,
    handleRootConfirm,
    handleRootCancel,
    updateTicketStatus,
    handleEscalateTicket,
    handleReassignTicket,
    handleMoveToUnassigned,
    refetchTickets
  } = useTicketOperations(tickets, setTickets);

  // Create status columns based on user role
  const statusColumns = useMemo(() => {
    if (isRootAdmin) {
      // Root user sees all columns including assignment workflow
      return [
        {
          id: 'unassigned',
          label: 'Unassigned',
          statusId: 1,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Open' && !ticket.assigned_to,
          canDrop: true
        },
        {
          id: 'Open',
          label: 'Assigned',
          statusId: 1, // Still "Open" status but assigned
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Open' && !!ticket.assigned_to,
          canDrop: canAssignTickets
        },
        {
          id: 'In Progress',
          label: 'In Progress',
          statusId: 2,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'In Progress',
          canDrop: true
        },
        {
          id: 'Pending',
          label: 'Pending',
          statusId: 3,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Pending',
          canDrop: true
        },
        {
          id: 'Resolved',
          label: 'Resolved',
          statusId: 4,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Resolved',
          canDrop: true
        }
      ];
    } else {
      // Admin user sees simplified workflow without assignment
      return [
        {
          id: 'Open',
          label: 'Open',
          statusId: 1,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Open',
          canDrop: true
        },
        {
          id: 'In Progress',
          label: 'In Progress',
          statusId: 2,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'In Progress',
          canDrop: true
        },
        {
          id: 'Pending',
          label: 'Pending',
          statusId: 3,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Pending',
          canDrop: true
        },
        {
          id: 'Resolved',
          label: 'Resolved',
          statusId: 4,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Resolved',
          canDrop: true
        },
        {
          id: 'Closed',
          label: 'Closed',
          statusId: 5,
          statusFilter: (ticket: GetTicketDetails) =>
            ticket.status === 'Closed',
          canDrop: true
        }
      ];
    }
  }, [isRootAdmin, canAssignTickets]);

  // Group tickets by status
  const ticketsByStatus = useMemo(() => {
    return statusColumns.reduce((acc, column) => {
      acc[column.id] = tickets.filter(column.statusFilter);
      return acc;
    }, {} as Record<string, GetTicketDetails[]>);
  }, [tickets, statusColumns]);

  // Get agents for assignment (users with appropriate permissions)
  const safeUsers = Array.isArray(users) ? users : [];
  const availableAgents = useMemo(() => {
    return safeUsers.map(user => ({
      id: user.id.toString(),
      name: user.full_name || user.email || 'Unknown',
    }));
  }, [safeUsers]);

  // Determine if a ticket should be grayed out for root users
  const isTicketGrayedOut = (ticket: GetTicketDetails) => {
    if (!isRootAdmin) return false;
    const grayedStatuses = ['Open', 'In Progress', 'Pending', 'Resolved', 'Closed'];
    return grayedStatuses.includes(ticket.status || '');
  };

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex pb-6 gap-4">
        {statusColumns.map((column) => (
          <StatusColumn 
            key={column.id}
            id={column.id}
            label={column.label}
            statusId={column.statusId}
            tickets={ticketsByStatus[column.id] || []}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            canDrop={column.canDrop && canUpdateAllTickets}
            isGrayedOut={isTicketGrayedOut}
            onTicketClick={setSelectedTicket}
            onEscalate={handleEscalateTicket}
            onReassign={handleReassignTicket}
            onMoveToUnassigned={handleMoveToUnassigned}
            isRootUser={isRootAdmin}
          />
        ))}
      </div>

      {/* Dialogs */}
      <PendingDialog
        open={pendingDialog.open}
        onOpenChange={pendingDialog.setOpen}
        onConfirm={handlePendingConfirm}
        onCancel={handlePendingCancel}
        solutionType={pendingDialog.solutionType}
        setSolutionType={pendingDialog.setSolutionType}
        solutionDetails={pendingDialog.solutionDetails}
        setSolutionDetails={pendingDialog.setSolutionDetails}
      />

      <AssignDialog
        open={assignDialog.open}
        onOpenChange={assignDialog.setOpen}
        onConfirm={handleAssignConfirm}
        onCancel={handleAssignCancel}
        agents={availableAgents}
        selectedAssignee={assignDialog.selectedAssignee}
        setSelectedAssignee={assignDialog.setSelectedAssignee}
        activeTab={assignDialog.activeTab}
        setActiveTab={assignDialog.setActiveTab}
        tickets={tickets}
      />

      <RootConfirmDialog
        open={rootConfirmDialog.open}
        onOpenChange={rootConfirmDialog.setOpen}
        onConfirm={handleRootConfirm}
        onCancel={handleRootCancel}
        pendingAction={rootConfirmDialog.pendingAction}
      />

      <TicketDetails
        ticketId={selectedTicket}
        open={!!selectedTicket}
        onOpenChange={(open: boolean) => {
          if (!open) setSelectedTicket(null);
        }}
        comments={initialComments}
      />
      {/* <ScrollBar orientation="horizontal"/> */}
    </div>
  );
}