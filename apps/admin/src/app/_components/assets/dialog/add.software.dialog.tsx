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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import { Switch } from '@athlon/ui'

interface AddSoftwareDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddSoftwareDialog({
  open,
  onOpenChange,
}: AddSoftwareDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Add Software</DialogTitle>
          <DialogDescription>
            Add a new software application to the inventory
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              placeholder="Microsoft Office 365"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="publisher" className="text-right">
              Publisher
            </Label>
            <Input
              id="publisher"
              placeholder="Microsoft"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="productivity">Productivity</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="development">Development</SelectItem>
                <SelectItem value="communication">Communication</SelectItem>
                <SelectItem value="business">Business Intelligence</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="utility">Utility</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="version" className="text-right">
              Version
            </Label>
            <Input
              id="version"
              placeholder="2023.05.12"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="installedCount" className="text-right">
              Installed Count
            </Label>
            <Input
              id="installedCount"
              type="number"
              placeholder="0"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <div className="text-right">
              <Label htmlFor="isLicensed">Requires License</Label>
            </div>
            <div className="flex items-center space-x-2 col-span-3">
              <Switch id="isLicensed" />
              <Label htmlFor="isLicensed">Software requires licensing</Label>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="licensedCount" className="text-right">
              Licensed Count
            </Label>
            <Input
              id="licensedCount"
              type="number"
              placeholder="0"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="notes" className="text-right">
              Notes
            </Label>
            <Input
              id="notes"
              placeholder="Additional information"
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Add Software</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
