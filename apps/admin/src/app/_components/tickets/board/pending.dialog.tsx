"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
  RadioGroup,
  RadioGroupItem,
  Label,
  Textarea
} from '@athlon/ui';
import { CheckIcon, XIcon } from 'lucide-react';

interface PendingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  onCancel: () => void;
  solutionType: string;
  setSolutionType: (type: string) => void;
  solutionDetails: string;
  setSolutionDetails: (details: string) => void;
}

export function PendingDialog({
  open,
  onOpenChange,
  onConfirm,
  onCancel,
  solutionType,
  setSolutionType,
  solutionDetails,
  setSolutionDetails
}: PendingDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-slate-900 dark:text-white">
            Move Ticket to Pending
          </DialogTitle>
          <DialogDescription className="text-slate-500 dark:text-slate-400">
            Please confirm you've provided a solution to the user before
            moving this ticket to Pending status.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-slate-900 dark:text-white">
              Did you provide the user with a solution?
            </h4>
            <div className="flex items-center space-x-2">
              <RadioGroup
                value={solutionType}
                onValueChange={setSolutionType}
                className="flex flex-col space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="remote" id="remote" />
                  <Label htmlFor="remote">
                    Remote solution (solved directly)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="manual" id="manual" />
                  <Label htmlFor="manual">
                    Manual solution (user needs to implement)
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label
              htmlFor="solution-details"
              className="text-sm font-medium text-slate-900 dark:text-white"
            >
              Solution Details
            </Label>
            <Textarea
              id="solution-details"
              placeholder="Describe the solution you provided..."
              value={solutionDetails}
              onChange={(e) => setSolutionDetails(e.target.value)}
              className="min-h-[100px]"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              This information will be shared with the user.
            </p>
          </div>
        </div>
        
        <DialogFooter className="flex items-center justify-between">
          <Button variant="outline" onClick={onCancel}>
            <XIcon className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={!solutionDetails.trim()}
          >
            <CheckIcon className="mr-2 h-4 w-4" />
            Confirm & Move to Pending
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}