"use client";

import React from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Label } from '@athlon/ui'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@athlon/ui'
import { Checkbox } from '@athlon/ui'
import { Textarea } from '@athlon/ui'
interface AddRoleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}
export function AddRoleDialog({ open, onOpenChange }: AddRoleDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Add New Role</DialogTitle>
          <DialogDescription>
            Create a new role with specific permissions. This will determine
            what users can access.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 px-6 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="roleName" className="text-right dark:text-white">
              Role Name
            </Label>
            <Input
              id="roleName"
              placeholder="Technical Lead"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right dark:text-white">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Role description and responsibilities"
              className="col-span-3 min-h-[80px]"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <Label className="text-right pt-2 dark:text-white">
              Permissions
            </Label>
            <div className="col-span-3 space-y-3 border rounded-md p-4 dark:border-slate-700">
              <div className="flex items-center space-x-2">
                <Checkbox id="viewTickets" />
                <Label htmlFor="viewTickets" className="dark:text-white">
                  View Tickets
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="createTickets" />
                <Label htmlFor="createTickets" className="dark:text-white">
                  Create Tickets
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="updateTickets" />
                <Label htmlFor="updateTickets" className="dark:text-white">
                  Update Tickets
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="deleteTickets" />
                <Label htmlFor="deleteTickets" className="dark:text-white">
                  Delete Tickets
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="manageUsers" />
                <Label htmlFor="manageUsers" className="dark:text-white">
                  Manage Users
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="viewReports" />
                <Label htmlFor="viewReports" className="dark:text-white">
                  View Reports
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="systemSettings" />
                <Label htmlFor="systemSettings" className="dark:text-white">
                  System Settings
                </Label>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create Role</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
