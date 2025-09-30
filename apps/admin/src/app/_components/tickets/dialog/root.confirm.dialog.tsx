"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button
} from '@athlon/ui';
import { AlertTriangleIcon, CheckIcon, XIcon, ShieldIcon } from 'lucide-react';

interface PendingRootAction {
  ticketId: string;
  statusId: number;
  statusName: string;
  reason: string;
}

interface RootConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  onCancel: () => void;
  pendingAction: PendingRootAction | null;
}

export function RootConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  onCancel,
  pendingAction
}: RootConfirmDialogProps) {
  if (!pendingAction) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
            <ShieldIcon className="h-5 w-5 mr-2 text-blue-500" />
            Root Override Confirmation
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            You are about to perform an action that bypasses normal workflow restrictions.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangleIcon className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5" />
              <div className="space-y-2">
                <h4 className="font-medium text-amber-800 dark:text-amber-200">
                  Workflow Override Warning
                </h4>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  {pendingAction.reason}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-700 dark:text-slate-300">Ticket:</span>
              <span className="text-slate-900 dark:text-white">#{pendingAction.ticketId}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-700 dark:text-slate-300">Moving to:</span>
              <span className="font-medium text-slate-900 dark:text-white">{pendingAction.statusName}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              <strong>Impact:</strong> This action may disrupt the agent's workflow and could confuse 
              the user who logged this ticket. Please ensure this override is necessary for business reasons.
            </p>
          </div>
        </div>
        
        <DialogFooter className="flex items-center justify-between">
          <Button variant="outline" onClick={onCancel}>
            <XIcon className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            <CheckIcon className="mr-2 h-4 w-4" />
            Confirm Override
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}