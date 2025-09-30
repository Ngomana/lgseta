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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import { Textarea } from '@athlon/ui'
interface PermissionData {
  id: string
  name: string
  key: string
  category: string
  description: string
  assignedRoles: string[]
}
interface EditPermissionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  permission?: PermissionData
}
export function EditPermissionDialog({
  open,
  onOpenChange,
  permission,
}: EditPermissionDialogProps) {
  const [permissionData, setPermissionData] = useState<PermissionData>(
    permission || {
      id: '',
      name: '',
      key: '',
      category: '',
      description: '',
      assignedRoles: [],
    },
  )
  const handleChange = (
    field: keyof PermissionData,
    value: string | string[],
  ) => {
    setPermissionData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }
  const handleSubmit = () => {
    // Here you would handle the permission update
    console.log('Updated permission:', permissionData)
    onOpenChange(false)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Edit Permission</DialogTitle>
          <DialogDescription>
            Update permission details and role assignments.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="permissionName" className="text-right">
              Permission Name
            </Label>
            <Input
              id="permissionName"
              value={permissionData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="permissionKey" className="text-right">
              Permission Key
            </Label>
            <Input
              id="permissionKey"
              value={permissionData.key}
              onChange={(e) => handleChange('key', e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Select
              value={permissionData.category}
              onValueChange={(value) => handleChange('category', value)}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tickets">Tickets</SelectItem>
                <SelectItem value="users">Users</SelectItem>
                <SelectItem value="reports">Reports</SelectItem>
                <SelectItem value="assets">Assets</SelectItem>
                <SelectItem value="knowledge">Knowledge Base</SelectItem>
                <SelectItem value="settings">Settings</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea
              id="description"
              value={permissionData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="col-span-3 min-h-[80px]"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="assignedRoles" className="text-right">
              Assign to Roles
            </Label>
            <Select
              value={permissionData.assignedRoles[0] || ''}
              onValueChange={(value) => handleChange('assignedRoles', [value])}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Administrator</SelectItem>
                <SelectItem value="manager">Support Manager</SelectItem>
                <SelectItem value="agent">Support Agent</SelectItem>
              </SelectContent>
            </Select>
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
