"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Label } from '@athlon/ui'
import { Checkbox } from '@athlon/ui'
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
import { XIcon } from 'lucide-react'
export interface FilterOption {
  id: string
  label: string
  type: 'select' | 'checkbox' | 'date' | 'text'
  options?: {
    value: string
    label: string
  }[]
}
interface FilterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  filterOptions: FilterOption[]
  onApplyFilters: (filters: Record<string, any>) => void
}
export function FilterDialog({
  open,
  onOpenChange,
  title,
  description,
  filterOptions,
  onApplyFilters,
}: FilterDialogProps) {
  const [filters, setFilters] = useState<Record<string, any>>({})
  const handleFilterChange = (id: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [id]: value,
    }))
  }
  const handleApply = () => {
    onApplyFilters(filters)
    onOpenChange(false)
  }
  const handleReset = () => {
    setFilters({})
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="py-4 space-y-4 px-6">
          {filterOptions.map((option) => (
            <div key={option.id} className="space-y-2">
              <Label htmlFor={option.id} className="dark:text-white">
                {option.label}
              </Label>
              {option.type === 'text' && (
                <Input
                  id={option.id}
                  value={filters[option.id] || ''}
                  onChange={(e) =>
                    handleFilterChange(option.id, e.target.value)
                  }
                  placeholder={`Filter by ${option.label.toLowerCase()}`}
                />
              )}
              {option.type === 'select' && option.options && (
                <Select
                  value={filters[option.id] || 'all'}
                  onValueChange={(value) =>
                    handleFilterChange(option.id, value === 'all' ? '' : value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={`Select ${option.label.toLowerCase()}`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {option.options.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              {option.type === 'checkbox' && option.options && (
                <div className="space-y-2">
                  {option.options.map((opt) => (
                    <div
                      key={opt.value}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={`${option.id}-${opt.value}`}
                        checked={
                          filters[option.id]?.includes(opt.value) || false
                        }
                        onCheckedChange={(checked) => {
                          const currentValues = filters[option.id] || []
                          if (checked) {
                            handleFilterChange(option.id, [
                              ...currentValues,
                              opt.value,
                            ])
                          } else {
                            handleFilterChange(
                              option.id,
                              currentValues.filter(
                                (v: string) => v !== opt.value,
                              ),
                            )
                          }
                        }}
                      />
                      <Label
                        htmlFor={`${option.id}-${opt.value}`}
                        className="dark:text-white"
                      >
                        {opt.label}
                      </Label>
                    </div>
                  ))}
                </div>
              )}
              {option.type === 'date' && (
                <Input
                  id={option.id}
                  type="date"
                  value={filters[option.id] || ''}
                  onChange={(e) =>
                    handleFilterChange(option.id, e.target.value)
                  }
                />
              )}
            </div>
          ))}
        </div>
        <DialogFooter className="flex justify-between">
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleReset}>
              Reset
            </Button>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply}>Apply Filters</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
