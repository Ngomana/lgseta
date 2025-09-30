"use client";

import React, { useState, useCallback } from 'react';
import { GetTicketDetails } from '@athlon/types';
import { useToast } from '@athlon/ui';
import { apiClient } from '../providers.tanstack';
import { usePermissions } from './use.permission';

interface PendingRootAction {
    ticketId: string;
    statusId: number;
    statusName: string;
    reason: string;
}

export function useTicketOperations(
    tickets: GetTicketDetails[],
    setTickets: React.Dispatch<React.SetStateAction<GetTicketDetails[]>>
) {
    const { success, error } = useToast();
    const { isRootAdmin } = usePermissions();

    // Pending dialog state
    const [pendingDialogOpen, setPendingDialogOpen] = useState(false);
    const [solutionType, setSolutionType] = useState<string>('remote');
    const [solutionDetails, setSolutionDetails] = useState<string>('');

    // Assign dialog state
    const [assignDialogOpen, setAssignDialogOpen] = useState(false);
    const [selectedAssignee, setSelectedAssignee] = useState<string | null>(null);
    const [activeAssignTab, setActiveAssignTab] = useState<string>('all');

    // Root confirmation dialog state
    const [rootConfirmDialogOpen, setRootConfirmDialogOpen] = useState(false);
    const [pendingRootAction, setPendingRootAction] = useState<PendingRootAction | null>(null);

    // Drag state
    const [draggedTicketId, setDraggedTicketId] = useState<string | null>(null);
    const [targetStatus, setTargetStatus] = useState<string | null>(null);

    // Real-time refresh for admin board (poll every 30 seconds)
    const { refetch: refetchTickets } = apiClient.ticket.fetchTicketsByUserId.useQuery(
        undefined,
        {
            refetchInterval: 30000, // 30 seconds
            refetchOnWindowFocus: true
        }
    );

    // TRPC mutations
    const updateTicketMutation = apiClient.ticket.updateTicketStatus.useMutation({
        onSuccess: () => {
            success("Ticket updated successfully");
        },
        onError: (e) => {
            error(e.message);
        }
    });

    const assignTicketMutation = apiClient.ticket.assignTicket.useMutation({
        onSuccess: () => {
            success("Ticket assigned successfully");
        },
        onError: (e: any) => {
            error(e.message);
        }
    });

    // Helper function to get status name from ID
    const getStatusNameFromId = useCallback((statusId: number): string => {
        const statusMap: { [key: number]: string } = {
            1: 'Open',
            2: 'In Progress', 
            3: 'Pending',
            4: 'Resolved',
            5: 'Closed'
        };
        return statusMap[statusId] || 'Open';
    }, []);

    // Check if status transition is allowed (from your business logic)
    const isTransitionAllowed = useCallback((
        currentStatus: string,
        targetStatus: string,
        userRole: string
    ): boolean => {
        const currentStatusId = currentStatus.toLowerCase().replace(' ', '_');
        
        // Root users can override, but we'll show confirmation dialogs
        if (userRole === 'root') {
            return true;
        }

        // Admin/Agent restrictions based on your business rules
        if (currentStatusId === 'Pending' && 
            (targetStatus === 'Resolved' || targetStatus === 'In Progress')) {
            return false; // Only users can do this
        }

        if (currentStatusId === 'Resolved' && targetStatus === 'Closed') {
            return false; // Only users can close resolved tickets
        }

        // Define status hierarchy for admins - no backward movement
        const statusHierarchy = ['Open', 'In Progress', 'Pending', 'Resolved', 'Closed'];
        const currentIndex = statusHierarchy.indexOf(currentStatusId);
        const targetIndex = statusHierarchy.indexOf(targetStatus);

        // Prevent backward movement for admin users (except specific allowed cases)
        if (targetIndex < currentIndex) {
            return false;
        }

        return true;
    }, []);

    // Helper to identify potentially disruptive transitions for root users
    const isDisruptiveTransition = useCallback((currentStatus: string, targetStatus: string): boolean => {
        const disruptivePatterns = [
            // Moving backwards in workflow
            { from: 'In Progress', to: 'Open' },
            { from: 'Resolved', to: 'In Progress' },
            { from: 'Closed', to: 'Resolved' },
            // Skipping normal workflow steps
            { from: 'Open', to: 'In Progress' },
            { from: 'Open', to: 'Resolved' },
            { from: 'In Progress', to: 'Closed' }
        ];

        return disruptivePatterns.some(pattern => 
            currentStatus === pattern.from && targetStatus === pattern.to
        );
    }, []);

    // Helper to get reason for transition
    const getTransitionReason = useCallback((currentStatus: string, targetStatus: string): string => {
        if (targetStatus === 'Open' && currentStatus !== 'Open') {
            return 'This will move the ticket back to the beginning of the workflow';
        }
        if (currentStatus === 'Resolved' && targetStatus !== 'Closed') {
            return 'This will reopen a resolved ticket and may confuse the user';
        }
        return 'This transition bypasses normal workflow steps';
    }, []);

    // Drag handlers
    const handleDragStart = useCallback((e: React.DragEvent, ticketId: string) => {
        e.dataTransfer.setData('ticketId', ticketId);
        setDraggedTicketId(ticketId);
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
    }, []);

    const handleDrop = useCallback((e: React.DragEvent, targetStatusId: string, statusId: number) => {
        e.preventDefault();
        const ticketId = e.dataTransfer.getData('ticketId');

        if (!ticketId) return;

        const ticket = tickets.find((t) => t.id?.toString() === ticketId);
        if (!ticket) return;

        const currentStatusId = ticket.status?.toLowerCase().replace(' ', '_') || 'Open';
        const userRole = isRootAdmin ? 'root' : 'admin';

        // Check if the transition is allowed
        if (!isTransitionAllowed(ticket.status || 'Open', targetStatusId, userRole)) {
            // Show different messages based on the scenario (from your snippet)
            if (
                currentStatusId === 'Pending' &&
                (targetStatusId === 'Resolved' || targetStatusId === 'In Progress')
            ) {
                error('Only the user can move tickets from Pending to Resolved or back to In Progress.');
            } else if (currentStatusId === 'Resolved' && targetStatusId === 'Closed') {
                error('Only the user can close a resolved ticket.');
            } else {
                error('This ticket transition is not allowed.');
            }
            return;
        }

        setDraggedTicketId(ticketId);
        setTargetStatus(targetStatusId);

        // Special cases that require dialogs
        if (targetStatusId === 'Open') {
            setAssignDialogOpen(true);
            return;
        }

        if (targetStatusId === 'Pending') {
            setPendingDialogOpen(true);
            return;
        }

        // Root user confirmation for potentially disruptive moves
        if (isRootAdmin && isDisruptiveTransition(currentStatusId, targetStatusId)) {
            setPendingRootAction({
                ticketId,
                statusId,
                statusName: getStatusNameFromId(statusId),
                reason: getTransitionReason(currentStatusId, targetStatusId)
            });
            setRootConfirmDialogOpen(true);
            return;
        }

        // Direct status update for allowed transitions
        updateTicketStatus(ticketId, statusId);
    }, [tickets, isTransitionAllowed, isRootAdmin, isDisruptiveTransition, getTransitionReason, getStatusNameFromId]);

    // Update ticket status
    const updateTicketStatus = useCallback(async (ticketId: string, newStatusId: number) => {
        try {
            await updateTicketMutation.mutateAsync({
                id: parseInt(ticketId),
                status_id: newStatusId,
                updated_at: new Date()
            });

            // Optimistically update local state
            setTickets(prev => prev.map(ticket =>
                ticket.id?.toString() === ticketId
                    ? { ...ticket, status: getStatusNameFromId(newStatusId) }
                    : ticket
            ));
        } catch (error) {
            console.error('Failed to update ticket status:', error);
        }
    }, [updateTicketMutation, setTickets, getStatusNameFromId]);

    // Pending dialog handlers
    const handlePendingConfirm = useCallback(async () => {
        if (!draggedTicketId || !solutionDetails.trim()) return;

        try {
            await updateTicketMutation.mutateAsync({
                id: parseInt(draggedTicketId),
                status_id: 3, // Pending status
                solution_type: solutionType,
                solution_details: solutionDetails,
                updated_at: new Date()
            });

            setTickets(prev => prev.map(ticket =>
                ticket.id?.toString() === draggedTicketId
                    ? { ...ticket, status: 'Pending' }
                    : ticket
            ));

            setPendingDialogOpen(false);
            setSolutionDetails('');
            setDraggedTicketId(null);
            setTargetStatus(null);
        } catch (error) {
            console.error('Failed to move ticket to pending:', error);
        }
    }, [draggedTicketId, solutionDetails, updateTicketMutation, setTickets]);

    const handlePendingCancel = useCallback(() => {
        setPendingDialogOpen(false);
        setDraggedTicketId(null);
        setTargetStatus(null);
        setSolutionDetails('');
        setSolutionType('remote');
    }, []);

    // Assign dialog handlers
    const handleAssignConfirm = useCallback(async () => {
        if (!draggedTicketId || !selectedAssignee) return;

        try {
            await assignTicketMutation.mutateAsync({
                id: parseInt(draggedTicketId),
                assigned_to: parseInt(selectedAssignee),
                assigned_by: 1, // This should be current user ID
                assigned_at: new Date()
            });

            setTickets(prev => prev.map(ticket =>
                ticket.id?.toString() === draggedTicketId
                    ? { ...ticket, assigned_to: selectedAssignee, status: 'Open' }
                    : ticket
            ));

            setAssignDialogOpen(false);
            setSelectedAssignee(null);
            setDraggedTicketId(null);
            setTargetStatus(null);
            setActiveAssignTab('all');
        } catch (error) {
            console.error('Failed to assign ticket:', error);
        }
    }, [draggedTicketId, selectedAssignee, assignTicketMutation, setTickets]);

    const handleAssignCancel = useCallback(() => {
        setAssignDialogOpen(false);
        setSelectedAssignee(null);
        setDraggedTicketId(null);
        setTargetStatus(null);
        setActiveAssignTab('all');
    }, []);

    // Root confirmation dialog handlers
    const handleRootConfirm = useCallback(async () => {
        if (!pendingRootAction) return;

        try {
            await updateTicketMutation.mutateAsync({
                id: parseInt(pendingRootAction.ticketId),
                status_id: pendingRootAction.statusId,
                updated_at: new Date()
            });

            setTickets(prev => prev.map(ticket =>
                ticket.id?.toString() === pendingRootAction.ticketId
                    ? { ...ticket, status: pendingRootAction.statusName }
                    : ticket
            ));

            success(`Ticket #${pendingRootAction.ticketId} moved to ${pendingRootAction.statusName}`);
            setRootConfirmDialogOpen(false);
            setPendingRootAction(null);
        } catch (error) {
            console.error('Failed to update ticket status:', error);
        }
    }, [pendingRootAction, updateTicketMutation, setTickets, success]);

    const handleRootCancel = useCallback(() => {
        setRootConfirmDialogOpen(false);
        setPendingRootAction(null);
        setDraggedTicketId(null);
        setTargetStatus(null);
    }, []);

    // Root user actions
    const handleEscalateTicket = useCallback((ticketId: string) => {
        success(`Ticket #${ticketId} has been flagged for escalation.`);
        // Add escalation logic here
    }, [success]);

    const handleReassignTicket = useCallback((ticketId: string) => {
        setDraggedTicketId(ticketId);
        setTargetStatus('assigned');
        setAssignDialogOpen(true);
    }, []);

    const handleMoveToUnassigned = useCallback(async (ticketId: string) => {
        try {
            await updateTicketMutation.mutateAsync({
                id: parseInt(ticketId),
                status_id: 1, // Open status
                updated_at: new Date()
            });

            setTickets(prev => prev.map(ticket =>
                ticket.id?.toString() === ticketId
                    ? { ...ticket, status: 'Open', assigned_to: undefined }
                    : ticket
            ));

            success(`Ticket #${ticketId} has been moved to unassigned.`);
        } catch (error) {
            console.error('Failed to move ticket to unassigned:', error);
        }
    }, [updateTicketMutation, setTickets, success]);

    return {
        // Dialog states
        pendingDialog: {
            open: pendingDialogOpen,
            setOpen: setPendingDialogOpen,
            solutionType,
            setSolutionType,
            solutionDetails,
            setSolutionDetails
        },
        assignDialog: {
            open: assignDialogOpen,
            setOpen: setAssignDialogOpen,
            selectedAssignee,
            setSelectedAssignee,
            activeTab: activeAssignTab,
            setActiveTab: setActiveAssignTab
        },
        rootConfirmDialog: {
            open: rootConfirmDialogOpen,
            setOpen: setRootConfirmDialogOpen,
            pendingAction: pendingRootAction
        },

        // Drag state
        draggedTicketId,
        targetStatus,

        // Handlers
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

        // Root user actions
        handleEscalateTicket,
        handleReassignTicket,
        handleMoveToUnassigned,

        // Utils
        isTransitionAllowed,
        refetchTickets
    };
}