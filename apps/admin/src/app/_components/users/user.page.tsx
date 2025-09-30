"use client";

import React, { useState, useRef } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui'
import { Button } from '@athlon/ui'
import { Input } from '@athlon/ui'
import { Label } from '@athlon/ui'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@athlon/ui'
import {
  DownloadIcon,
  FilterIcon,
  PlusIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
  ShieldIcon,
  CheckCircleIcon,
  XCircleIcon,
  SettingsIcon,
  KeyIcon,
  LockIcon,
  UserPlusIcon,
  EyeIcon,
  EditIcon,
  TrashIcon,
  RefreshCwIcon,
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import { AddUserDialog } from './add.user.dialog'
import { AddRoleDialog } from './add.role.dialog'
import { AddPermissionDialog } from './add.permission.dialog'
import { EditUserDialog } from './edit.user.dialog'
import { EditRoleDialog } from './edit.role.dialog'
import { EditPermissionDialog } from './edit.permission.dailog'
import { ExportDialog } from '../shared/export.dialog'
import { FilterDialog, FilterOption } from '../shared/filter.dialog'
import { useRefresh } from '../../hooks/useRefresh'


export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false)
  const [isAddRoleDialogOpen, setIsAddRoleDialogOpen] = useState(false)
  const [isAddPermissionDialogOpen, setIsAddPermissionDialogOpen] =
    useState(false)
  const [isEditUserDialogOpen, setIsEditUserDialogOpen] = useState(false)
  const [isEditRoleDialogOpen, setIsEditRoleDialogOpen] = useState(false)
  const [isEditPermissionDialogOpen, setIsEditPermissionDialogOpen] =
    useState(false)
  const [filterDialogOpen, setFilterDialogOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('')
  const { isRefreshing, refresh } = useRefresh()
  const [exportDialog, setExportDialog] = useState({
    open: false,
    reportName: '',
    reportType: 'csv',
  })
  // Mock user data for editing
    const mockUser = {
      id: 'user-1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'admin',
      department: 'it',
      status: 'active' as const,
    }
  // Mock role data for editing
  const mockRole = {
    id: 'role-1',
    name: 'Administrator',
    description: 'Full system access',
    permissions: [
      'viewTickets',
      'createTickets',
      'updateTickets',
      'deleteTickets',
      'manageUsers',
      'viewReports',
      'systemSettings',
    ],
  }
  // Mock permission data for editing
  const mockPermission = {
    id: 'perm-1',
    name: 'Export Reports',
    key: 'reports.export',
    category: 'reports',
    description: 'Allows exporting of reports to CSV, PDF and Excel formats',
    assignedRoles: ['admin'],
  }
  const handleExport = (reportName: string) => {
    setExportDialog({
      open: true,
      reportName,
      reportType: 'csv',
    })
  }
  const handleOpenFilter = (filterName: string) => {
    setActiveFilter(filterName)
    setFilterDialogOpen(true)
  }
  const handleApplyFilters = (filters: Record<string, any>) => {
    console.log(`Applied filters to ${activeFilter}:`, filters)
    // Here you would apply the filters to the data
  }
  const userFilterOptions: FilterOption[] = [
    {
      id: 'role',
      label: 'Role',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Roles',
        },
        {
          value: 'admin',
          label: 'Administrator',
        },
        {
          value: 'manager',
          label: 'Support Manager',
        },
        {
          value: 'agent',
          label: 'Support Agent',
        },
        {
          value: 'user',
          label: 'End User',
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
          value: 'suspended',
          label: 'Suspended',
        },
        {
          value: 'inactive',
          label: 'Inactive',
        },
      ],
    },
    {
      id: 'department',
      label: 'Department',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Departments',
        },
        {
          value: 'it',
          label: 'IT',
        },
        {
          value: 'hr',
          label: 'HR',
        },
        {
          value: 'finance',
          label: 'Finance',
        },
        {
          value: 'marketing',
          label: 'Marketing',
        },
        {
          value: 'sales',
          label: 'Sales',
        },
      ],
    },
    {
      id: 'lastLogin',
      label: 'Last Login',
      type: 'select',
      options: [
        {
          value: 'today',
          label: 'Today',
        },
        {
          value: 'yesterday',
          label: 'Yesterday',
        },
        {
          value: 'thisWeek',
          label: 'This Week',
        },
        {
          value: 'lastWeek',
          label: 'Last Week',
        },
        {
          value: 'thisMonth',
          label: 'This Month',
        },
        {
          value: 'older',
          label: 'Older than a month',
        },
      ],
    },
  ]
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Users
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage users, roles, and permissions
        </p>
      </div>
      <Tabs defaultValue="users" className="w-full">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles & Groups</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>
        <TabsContent value="users" className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 w-full max-w-md">
              <div className="relative w-full">
                <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500 dark:text-slate-400" />
                <Input
                  type="search"
                  placeholder="Search users..."
                  className="pl-8 w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={filterRole} onValueChange={setFilterRole}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Administrators</SelectItem>
                  <SelectItem value="agent">Support Agents</SelectItem>
                  <SelectItem value="manager">Support Managers</SelectItem>
                  <SelectItem value="user">End Users</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={refresh}
                className={isRefreshing ? 'animate-pulse' : ''}
              >
                <RefreshCwIcon
                  className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
                />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </Button>
              <Button onClick={() => setIsAddUserDialogOpen(true)}>
                <UserPlusIcon className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg text-slate-900 dark:text-slate-50">
                    User Accounts
                  </CardTitle>
                  <CardDescription>
                    Manage user accounts and access
                  </CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenFilter('User Accounts')}
                  >
                    <FilterIcon className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleExport('User Accounts')}
                  >
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        User
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Email
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Role
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Last Login
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-medium dark:bg-teal-900/50 dark:text-teal-400">
                            JD
                          </div>
                          <span className="font-medium text-slate-900 dark:text-slate-50">
                            John Doe
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        john.doe@example.com
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
                          Administrator
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400">
                          <CheckCircleIcon className="h-4 w-4" />
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        2 hours ago
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EyeIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => setIsEditUserDialogOpen(true)}
                          >
                            <EditIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <TrashIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium dark:bg-blue-900/50 dark:text-blue-400">
                            JS
                          </div>
                          <span className="font-medium text-slate-900 dark:text-slate-50">
                            Jane Smith
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        jane.smith@example.com
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                          Support Manager
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400">
                          <CheckCircleIcon className="h-4 w-4" />
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        1 day ago
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EyeIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EditIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <TrashIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-medium dark:bg-amber-900/50 dark:text-amber-400">
                            MC
                          </div>
                          <span className="font-medium text-slate-900 dark:text-slate-50">
                            Michael Chen
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        michael.chen@example.com
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400">
                          Support Agent
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400">
                          <CheckCircleIcon className="h-4 w-4" />
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        3 hours ago
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EyeIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EditIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <TrashIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-medium dark:bg-red-900/50 dark:text-red-400">
                            AR
                          </div>
                          <span className="font-medium text-slate-900 dark:text-slate-50">
                            Alex Rodriguez
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        alex.rodriguez@example.com
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400">
                          Support Agent
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                          <XCircleIcon className="h-4 w-4" />
                          Suspended
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        2 days ago
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EyeIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EditIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <TrashIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-medium dark:bg-green-900/50 dark:text-green-400">
                            SJ
                          </div>
                          <span className="font-medium text-slate-900 dark:text-slate-50">
                            Sarah Johnson
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        sarah.johnson@example.com
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                          End User
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400">
                          <CheckCircleIcon className="h-4 w-4" />
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                        5 days ago
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EyeIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <EditIcon className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <TrashIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
                    <UserIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      Total Users
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                      254
                    </h3>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                    <UsersIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      Active Users
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                      238
                    </h3>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-teal-100 flex items-center justify-center dark:bg-teal-900/30">
                    <ShieldIcon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      Admins
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                      12
                    </h3>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center dark:bg-amber-900/30">
                    <KeyIcon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      New Signups
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                      24
                    </h3>
                    <p className="text-xs text-green-600 dark:text-green-400">
                      +8 this week
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="roles" className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 w-full max-w-md">
              <div className="relative w-full">
                <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500 dark:text-slate-400" />
                <Input
                  type="search"
                  placeholder="Search roles..."
                  className="pl-8 w-full"
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={refresh}
                className={isRefreshing ? 'animate-pulse' : ''}
              >
                <RefreshCwIcon
                  className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
                />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </Button>
              <Button onClick={() => setIsAddRoleDialogOpen(true)}>
                <PlusIcon className="mr-2 h-4 w-4" />
                Add Role
              </Button>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-slate-50">
                      Roles
                    </CardTitle>
                    <CardDescription>
                      Manage user roles and their permissions
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenFilter('Roles')}
                  >
                    <FilterIcon className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
                          <ShieldIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-50">
                            Administrator
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Full system access
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditRoleDialogOpen(true)}
                        >
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          User Management
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          System Settings
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Reports & Analytics
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Security Controls
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                      12 users with this role
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                          <UsersIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-50">
                            Support Manager
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Team and ticket management
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditRoleDialogOpen(true)}
                        >
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Ticket Management
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Agent Assignment
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Reports Access
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <XCircleIcon className="h-4 w-4 text-red-500 dark:text-red-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          System Settings
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                      8 users with this role
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center dark:bg-teal-900/30">
                          <UserIcon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-50">
                            Support Agent
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Ticket handling
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditRoleDialogOpen(true)}
                        >
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          View Tickets
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Update Tickets
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <XCircleIcon className="h-4 w-4 text-red-500 dark:text-red-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Delete Tickets
                        </span>
                      </div>
                      <div className="text-sm flex items-center gap-1.5">
                        <XCircleIcon className="h-4 w-4 text-red-500 dark:text-red-400" />
                        <span className="text-slate-700 dark:text-slate-300">
                          Admin Access
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                      42 users with this role
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-slate-50">
                      Groups
                    </CardTitle>
                    <CardDescription>
                      Manage user groups for organizational structure
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenFilter('Groups')}
                  >
                    <FilterIcon className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center dark:bg-indigo-900/30">
                          <UsersIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-50">
                            IT Department
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Technical support team
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditRoleDialogOpen(true)}
                        >
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        24 members
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Hardware Support
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Software Support
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center dark:bg-amber-900/30">
                          <UsersIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-50">
                            Customer Service
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Front-line support team
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditRoleDialogOpen(true)}
                        >
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        18 members
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Account Support
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Billing Inquiries
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center dark:bg-green-900/30">
                          <UsersIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900 dark:text-slate-50">
                            Product Team
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Product support specialists
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditRoleDialogOpen(true)}
                        >
                          <EditIcon className="mr-2 h-4 w-4" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        15 members
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Product A
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Product B
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="permissions" className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-slate-900 dark:text-slate-50">
              Permission Management
            </h2>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={refresh}
                className={isRefreshing ? 'animate-pulse' : ''}
              >
                <RefreshCwIcon
                  className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
                />
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </Button>
              <Button onClick={() => setIsAddPermissionDialogOpen(true)}>
                <PlusIcon className="mr-2 h-4 w-4" />
                Add Permission
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg text-slate-900 dark:text-slate-50">
                    Permission Matrix
                  </CardTitle>
                  <CardDescription>
                    Configure access permissions by role
                  </CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenFilter('Permission Matrix')}
                  >
                    <FilterIcon className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleExport('Permission Matrix')}
                  >
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b dark:border-slate-700">
                      <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Permission
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Administrator
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Support Manager
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        Support Agent
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                        End User
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        View Tickets
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        Create Tickets
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        Delete Tickets
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        Manage Users
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        View Reports
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                    </tr>
                    <tr className="border-b dark:border-slate-700">
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        System Settings
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-slate-50">
                        Audit Logs
                      </td>
                      <td className="py-3 px-4 text-center">
                        <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <XCircleIcon className="h-5 w-5 text-red-500 dark:text-red-400 mx-auto" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-slate-50">
                      Custom Permissions
                    </CardTitle>
                    <CardDescription>
                      Manage custom permission sets
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleOpenFilter('Custom Permissions')}
                  >
                    <FilterIcon className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                          <LockIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h3 className="font-medium text-slate-900 dark:text-slate-50">
                          Billing Access
                        </h3>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsEditPermissionDialogOpen(true)}
                      >
                        <EditIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                      Access to billing and payment information
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Finance Team
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Billing Support
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
                          <LockIcon className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h3 className="font-medium text-slate-900 dark:text-slate-50">
                          API Access
                        </h3>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsEditPermissionDialogOpen(true)}
                      >
                        <EditIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                      Access to API endpoints and integration management
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Developers
                      </div>
                      <div className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        Integration Team
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900 dark:text-slate-50">
                  Permission Activity
                </CardTitle>
                <CardDescription>Recent permission changes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 dark:bg-slate-700">
                      <SettingsIcon className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                        Support Agent permissions updated
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Added "Knowledge Base Edit" permission
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        2 hours ago by Admin User
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 dark:bg-slate-700">
                      <UserPlusIcon className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                        New role created: "Technical Lead"
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Includes 8 permissions
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Yesterday by Admin User
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 dark:bg-slate-700">
                      <ShieldIcon className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                        Permission policy updated
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Updated "Data Retention" permissions
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        3 days ago by Admin User
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      {/* Add Dialogs */}
      <AddUserDialog
        open={isAddUserDialogOpen}
        onOpenChange={setIsAddUserDialogOpen}
      />
      <AddRoleDialog
        open={isAddRoleDialogOpen}
        onOpenChange={setIsAddRoleDialogOpen}
      />
      <AddPermissionDialog
        open={isAddPermissionDialogOpen}
        onOpenChange={setIsAddPermissionDialogOpen}
      />
      {/* Edit Dialogs */}
      <EditUserDialog
        open={isEditUserDialogOpen}
        onOpenChange={setIsEditUserDialogOpen}
        user={mockUser}
      />
      <EditRoleDialog
        open={isEditRoleDialogOpen}
        onOpenChange={setIsEditRoleDialogOpen}
        role={mockRole}
      />
      <EditPermissionDialog
        open={isEditPermissionDialogOpen}
        onOpenChange={setIsEditPermissionDialogOpen}
        permission={mockPermission}
      />
      {/* Export Dialog */}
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
      {/* Filter Dialog */}
      <FilterDialog
        open={filterDialogOpen}
        onOpenChange={setFilterDialogOpen}
        title={`Filter ${activeFilter}`}
        description="Select the filters to apply"
        filterOptions={userFilterOptions}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  )
}
