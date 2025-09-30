"use client";

import React, { useState } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import {
  SearchIcon,
  FilterIcon,
  DownloadIcon,
  PlusIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  XCircleIcon,
  MoreHorizontalIcon,
} from 'lucide-react'
import { Badge } from '@athlon/ui'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@athlon/ui'
import { Card, CardContent, CardHeader, CardTitle } from '@athlon/ui'
import { AddSoftwareDialog } from '../dialog/add.software.dialog'
import { mockSoftware } from '../../../lib/mock-data'

export function SoftwareInventory() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isAddSoftwareDialogOpen, setIsAddSoftwareDialogOpen] = useState(false)
  // Filter software based on search query
  const filteredSoftware = mockSoftware.filter(
    (software) =>
      software.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      software.publisher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      software.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )
  // Count software by status
  const softwareCounts = {
    total: mockSoftware.length,
    compliant: mockSoftware.filter((sw) => sw.status === 'Compliant').length,
    overLicensed: mockSoftware.filter((sw) => sw.status === 'Over-licensed')
      .length,
    underLicensed: mockSoftware.filter((sw) => sw.status === 'Under-licensed')
      .length,
    freeware: mockSoftware.filter((sw) => sw.status === 'Freeware').length,
  }
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Software
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{softwareCounts.total}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tracked applications
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliant</CardTitle>
            <CheckCircleIcon className="h-4 w-4 text-teal-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{softwareCounts.compliant}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Properly licensed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Under-licensed
            </CardTitle>
            <AlertTriangleIcon className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {softwareCounts.underLicensed}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Need additional licenses
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Free Software</CardTitle>
            <Badge variant="outline" className="bg-slate-100 dark:bg-slate-800">
              Free
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{softwareCounts.freeware}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No license required
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div className="relative w-full sm:w-96">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Search software..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm">
            <FilterIcon className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <DownloadIcon className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm" onClick={() => setIsAddSoftwareDialogOpen(true)}>
            <PlusIcon className="mr-2 h-4 w-4" />
            Add Software
          </Button>
        </div>
      </div>
      <div className="rounded-md border dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Software
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Publisher
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Version
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  Installed
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  Licensed
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-slate-500 dark:text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredSoftware.map((software) => (
                <tr
                  key={software.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 text-sm font-medium">
                    <div className="font-medium">{software.name}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {software.publisher}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {software.category}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {software.version}
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    {software.installedCount}
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    {software.licensedCount || 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <Badge
                      variant={
                        software.status === 'Compliant'
                          ? 'default'
                          : software.status === 'Under-licensed'
                            ? 'destructive'
                            : software.status === 'Over-licensed'
                              ? 'secondary'
                              : 'outline'
                      }
                    >
                      {software.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontalIcon className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Edit Software</DropdownMenuItem>
                        <DropdownMenuItem>
                          Update License Count
                        </DropdownMenuItem>
                        <DropdownMenuItem>View Installations</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <AddSoftwareDialog
        open={isAddSoftwareDialogOpen}
        onOpenChange={setIsAddSoftwareDialogOpen}
      />
    </div>
  )
}
