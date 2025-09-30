"use client";

import React, { useState } from 'react'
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
interface RoleData {
  id: string
  name: string
  description: string
  permissions: string[]
}
interface EditRoleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  role?: RoleData
}
export function EditRoleDialog({
  open,
  onOpenChange,
  role,
}: EditRoleDialogProps) {
  const [roleData, setRoleData] = useState<RoleData>(
    role || {
      id: '',
      name: '',
      description: '',
      permissions: [],
    },
  )
  const handleChange = (field: keyof RoleData, value: string | string[]) => {
    setRoleData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }
  const handlePermissionToggle = (permission: string) => {
    const permissions = [...roleData.permissions]
    if (permissions.includes(permission)) {
      handleChange(
        'permissions',
        permissions.filter((p) => p !== permission),
      )
    } else {
      handleChange('permissions', [...permissions, permission])
    }
  }
  const handleSubmit = () => {
    // Here you would handle the role update
    console.log('Updated role:', roleData)
    onOpenChange(false)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Edit Role</DialogTitle>
          <DialogDescription>
            Update role details and permissions.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="roleName" className="text-right">
              Role Name
            </Label>
            <Input
              id="roleName"
              value={roleData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea
              id="description"
              value={roleData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="col-span-3 min-h-[80px]"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <Label className="text-right pt-2">Permissions</Label>
            <div className="col-span-3 space-y-3 border rounded-md p-4 dark:border-slate-700">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="viewTickets"
                  checked={roleData.permissions.includes('viewTickets')}
                  onCheckedChange={() => handlePermissionToggle('viewTickets')}
                />
                <Label htmlFor="viewTickets">View Tickets</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="createTickets"
                  checked={roleData.permissions.includes('createTickets')}
                  onCheckedChange={() =>
                    handlePermissionToggle('createTickets')
                  }
                />
                <Label htmlFor="createTickets">Create Tickets</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="updateTickets"
                  checked={roleData.permissions.includes('updateTickets')}
                  onCheckedChange={() =>
                    handlePermissionToggle('updateTickets')
                  }
                />
                <Label htmlFor="updateTickets">Update Tickets</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="deleteTickets"
                  checked={roleData.permissions.includes('deleteTickets')}
                  onCheckedChange={() =>
                    handlePermissionToggle('deleteTickets')
                  }
                />
                <Label htmlFor="deleteTickets">Delete Tickets</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="manageUsers"
                  checked={roleData.permissions.includes('manageUsers')}
                  onCheckedChange={() => handlePermissionToggle('manageUsers')}
                />
                <Label htmlFor="manageUsers">Manage Users</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="viewReports"
                  checked={roleData.permissions.includes('viewReports')}
                  onCheckedChange={() => handlePermissionToggle('viewReports')}
                />
                <Label htmlFor="viewReports">View Reports</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="systemSettings"
                  checked={roleData.permissions.includes('systemSettings')}
                  onCheckedChange={() =>
                    handlePermissionToggle('systemSettings')
                  }
                />
                <Label htmlFor="systemSettings">System Settings</Label>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" onClick={handleSubmit}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
