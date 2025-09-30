"use client";

import React, { useState, useRef } from 'react'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import {
  SearchIcon,
  FilterIcon,
  DownloadIcon,
  PlusIcon,
  CalendarIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  MoreHorizontalIcon,
  RefreshCwIcon,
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
import { ExportDialog } from '../../shared/export.dialog'
import { FilterDialog, FilterOption } from '../../shared/filter.dialog'
import { useRefresh } from '../../../hooks/useRefresh'
import { mockLicenses } from '../../../lib/mock-data'

export function LicenseManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [exportDialog, setExportDialog] = useState({
    open: false,
    reportName: '',
    reportType: 'csv',
  })
  const [filterDialogOpen, setFilterDialogOpen] = useState(false)
  const { isRefreshing, refresh } = useRefresh()
  // Filter licenses based on search query
  const filteredLicenses = mockLicenses.filter(
    (license) =>
      license.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      license.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      license.type.toLowerCase().includes(searchQuery.toLowerCase()),
  )
  // License statistics
  const licenseStats = {
    total: mockLicenses.length,
    active: mockLicenses.filter((lic) => lic.status === 'Active').length,
    expiringSoon: mockLicenses.filter((lic) => lic.status === 'Expiring Soon')
      .length,
    warning: mockLicenses.filter((lic) => lic.status === 'Warning').length,
    totalCost: mockLicenses
      .reduce((sum, lic) => {
        const cost = parseFloat(lic.cost.replace('$', '').replace(',', ''))
        return sum + cost
      }, 0)
      .toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
      }),
  }
  const handleExport = () => {
    setExportDialog({
      open: true,
      reportName: 'License Inventory',
      reportType: 'csv',
    })
  }
  const handleApplyFilters = (filters: Record<string, any>) => {
    console.log('Applied license filters:', filters)
    // Here you would apply the filters to the license data
  }
  const licenseFilterOptions: FilterOption[] = [
    {
      id: 'vendor',
      label: 'Vendor',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Vendors',
        },
        {
          value: 'microsoft',
          label: 'Microsoft',
        },
        {
          value: 'adobe',
          label: 'Adobe',
        },
        {
          value: 'autodesk',
          label: 'Autodesk',
        },
        {
          value: 'salesforce',
          label: 'Salesforce',
        },
        {
          value: 'zoom',
          label: 'Zoom',
        },
      ],
    },
    {
      id: 'type',
      label: 'License Type',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Types',
        },
        {
          value: 'subscription',
          label: 'Subscription',
        },
        {
          value: 'perpetual',
          label: 'Perpetual',
        },
        {
          value: 'volume',
          label: 'Volume',
        },
      ],
    },
    {
      id: 'status',
      label: 'Status',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Statuses',
        },
        {
          value: 'active',
          label: 'Active',
        },
        {
          value: 'expiringSoon',
          label: 'Expiring Soon',
        },
        {
          value: 'warning',
          label: 'Warning',
        },
      ],
    },
    {
      id: 'expiryDate',
      label: 'Expiry Date',
      type: 'date',
    },
  ]
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Licenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{licenseStats.total}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total investment: {licenseStats.totalCost}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <CheckCircleIcon className="h-4 w-4 text-teal-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{licenseStats.active}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Healthy licenses
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <CalendarIcon className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {licenseStats.expiringSoon}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Need renewal
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Compliance Issues
            </CardTitle>
            <AlertCircleIcon className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{licenseStats.warning}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Over-allocated
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div className="relative w-full sm:w-96">
          <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Search licenses..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilterDialogOpen(true)}
          >
            <FilterIcon className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <DownloadIcon className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            className={isRefreshing ? 'animate-pulse' : ''}
          >
            <RefreshCwIcon
              className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
            />
            {isRefreshing ? '...' : 'Refresh'}
          </Button>
          <Button size="sm">
            <PlusIcon className="mr-2 h-4 w-4" />
            Add License
          </Button>
        </div>
      </div>
      <div className="rounded-md border dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  License
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Vendor
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                  Expiry
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  Quantity
                </th>
                <th className="px-4 py-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  Allocated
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
              {filteredLicenses.map((license) => (
                <tr
                  key={license.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 text-sm font-medium">
                    <div className="font-medium">{license.name}</div>
                    <div className="text-xs text-slate-500">{license.id}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {license.vendor}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {license.type}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                    {license.expiryDate !== 'N/A' ? (
                      <div className="flex items-center">
                        <CalendarIcon className="h-3.5 w-3.5 mr-1 text-slate-400" />
                        {license.expiryDate}
                      </div>
                    ) : (
                      'Perpetual'
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    {license.quantity}
                  </td>
                  <td className="px-4 py-3 text-sm text-center">
                    <span
                      className={
                        license.allocated > license.quantity
                          ? 'text-red-500 dark:text-red-400 font-medium'
                          : ''
                      }
                    >
                      {license.allocated}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <Badge
                      variant={
                        license.status === 'Active'
                          ? 'default'
                          : license.status === 'Expiring Soon'
                            ? 'destructive'
                            : license.status === 'Warning'
                              ? 'destructive'
                              : 'outline'
                      }
                    >
                      {license.status}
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
                        <DropdownMenuItem>Edit License</DropdownMenuItem>
                        <DropdownMenuItem>Manage Allocations</DropdownMenuItem>
                        <DropdownMenuItem>Renew License</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <ExportDialog
        open={exportDialog.open}
        onOpenChange={(open) =>
          setExportDialog({
            ...exportDialog,
            open,
          })
        }
        reportName={exportDialog.reportName}
        reportType={exportDialog.reportType}
      />
      <FilterDialog
        open={filterDialogOpen}
        onOpenChange={setFilterDialogOpen}
        title="Filter Licenses"
        description="Select the filters to apply to the license inventory"
        filterOptions={licenseFilterOptions}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  )
}
