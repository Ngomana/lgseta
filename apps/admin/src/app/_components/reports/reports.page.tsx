"use client";

import React, { useState, } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@athlon/ui'
import { Button } from '@athlon/ui'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@athlon/ui'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@athlon/ui'
import {
  BarChart3Icon,
  DownloadIcon,
  FileTextIcon,
  FilterIcon,
  RefreshCwIcon,
  ClockIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  ShieldIcon,
  FileIcon,
  UserIcon,
  ServerIcon,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts'
import { ExportDialog } from '../shared/export.dialog'
import { FilterDialog, FilterOption } from '../shared/filter.dialog'
import { useRefresh } from '../../hooks/useRefresh'
// Mock data for charts
const categoryData = [
  {
    name: 'Hardware',
    value: 38,
  },
  {
    name: 'Software',
    value: 27,
  },
  {
    name: 'Network',
    value: 22,
  },
  {
    name: 'Other',
    value: 13,
  },
]
const CATEGORY_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#a855f7']
const resolutionTimeData = [
  {
    name: 'Week 1',
    avg: 4.2,
  },
  {
    name: 'Week 2',
    avg: 3.8,
  },
  {
    name: 'Week 3',
    avg: 3.5,
  },
  {
    name: 'Week 4',
    avg: 3.2,
  },
]
const slaPerformanceData = [
  {
    name: 'Critical',
    value: 89.5,
  },
  {
    name: 'High',
    value: 92.3,
  },
  {
    name: 'Medium',
    value: 96.7,
  },
  {
    name: 'Low',
    value: 99.2,
  },
]
const SLA_COLORS = ['#ef4444', '#f97316', '#3b82f6', '#10b981']
const slaTrendData = [
  {
    name: 'Jan',
    value: 91,
  },
  {
    name: 'Feb',
    value: 92,
  },
  {
    name: 'Mar',
    value: 90,
  },
  {
    name: 'Apr',
    value: 93,
  },
  {
    name: 'May',
    value: 94,
  },
  {
    name: 'Jun',
    value: 95,
  },
]
const departmentComplianceData = [
  {
    name: 'IT',
    value: 98.2,
  },
  {
    name: 'Finance',
    value: 97.5,
  },
  {
    name: 'HR',
    value: 96.8,
  },
  {
    name: 'Operations',
    value: 95.4,
  },
]
const DEPT_COLORS = ['#14b8a6', '#3b82f6', '#a855f7', '#10b981']

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('last30days')
  const [exportDialog, setExportDialog] = useState({
    open: false,
    reportName: '',
    reportType: 'csv',
  })
  const [filterDialogOpen, setFilterDialogOpen] = useState(false)
  const [activeReport, setActiveReport] = useState('')
  const { isRefreshing, refresh } = useRefresh()
  const handleExport = (reportName: string) => {
    setExportDialog({
      open: true,
      reportName,
      reportType: 'csv',
    })
  }
  const handleOpenFilter = (reportName: string) => {
    setActiveReport(reportName)
    setFilterDialogOpen(true)
  }
  const handleApplyFilters = (filters: Record<string, any>) => {
    console.log(`Applied filters to ${activeReport}:`, filters)
    // Here you would apply the filters to the data
  }
  const filterOptions: FilterOption[] = [
    {
      id: 'date',
      label: 'Date Range',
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
          value: 'last7days',
          label: 'Last 7 Days',
        },
        {
          value: 'last30days',
          label: 'Last 30 Days',
        },
        {
          value: 'thisMonth',
          label: 'This Month',
        },
        {
          value: 'lastMonth',
          label: 'Last Month',
        },
        {
          value: 'custom',
          label: 'Custom Range',
        },
      ],
    },
    {
      id: 'agent',
      label: 'Agent',
      type: 'select',
      options: [
        {
          value: 'all',
          label: 'All Agents',
        },
        {
          value: 'john',
          label: 'John Doe',
        },
        {
          value: 'jane',
          label: 'Jane Smith',
        },
        {
          value: 'michael',
          label: 'Michael Chen',
        },
      ],
    },
    {
      id: 'category',
      label: 'Category',
      type: 'checkbox',
      options: [
        {
          value: 'hardware',
          label: 'Hardware',
        },
        {
          value: 'software',
          label: 'Software',
        },
        {
          value: 'network',
          label: 'Network',
        },
        {
          value: 'access',
          label: 'Access Request',
        },
      ],
    },
    {
      id: 'status',
      label: 'Status',
      type: 'checkbox',
      options: [
        {
          value: 'open',
          label: 'Open',
        },
        {
          value: 'inProgress',
          label: 'In Progress',
        },
        {
          value: 'resolved',
          label: 'Resolved',
        },
        {
          value: 'closed',
          label: 'Closed',
        },
      ],
    },
  ]
  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Reports
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          View and generate reports on helpdesk performance and metrics
        </p>
      </div>
      <div className="flex items-center justify-between">
        <Select defaultValue={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select date range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="last7days">Last 7 days</SelectItem>
            <SelectItem value="last30days">Last 30 days</SelectItem>
            <SelectItem value="last90days">Last 90 days</SelectItem>
            <SelectItem value="thisyear">This year</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="sm"
          onClick={refresh}
          className={isRefreshing ? 'animate-pulse' : ''}
        >
          <RefreshCwIcon
            className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`}
          />
          {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
        </Button>
      </div>
      <Tabs defaultValue="operational" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="operational">Operational</TabsTrigger>
          <TabsTrigger value="sla">SLA</TabsTrigger>
          <TabsTrigger value="audit">Audit-Ready</TabsTrigger>
        </TabsList>
        <TabsContent value="operational">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Total Tickets"
              value="842"
              change="+12.5%"
              trend="up"
              icon={<FileTextIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Avg Resolution Time"
              value="3.2 hours"
              change="-8.1%"
              trend="down"
              icon={<ClockIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="First Response"
              value="12 min"
              change="-5.3%"
              trend="down"
              icon={<BarChart3Icon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Open Tickets"
              value="124"
              change="+4.2%"
              trend="up"
              icon={<AlertTriangleIcon className="h-4 w-4 text-slate-500" />}
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900 dark:text-white">
                  Ticket Volume by Category
                </CardTitle>
                <CardDescription>
                  Distribution of tickets across categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`
                        }
                      >
                        {categoryData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              CATEGORY_COLORS[index % CATEGORY_COLORS.length]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [`${value}%`, 'Percentage']}
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: 'none',
                          borderRadius: '6px',
                          color: '#f8fafc',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Hardware (38%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Software (27%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Network (22%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-purple-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Other (13%)
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900 dark:text-white">
                  Resolution Time Trend
                </CardTitle>
                <CardDescription>
                  Average resolution time over period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={resolutionTimeData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="name" />
                      <YAxis
                        label={{
                          value: 'Hours',
                          angle: -90,
                          position: 'insideLeft',
                        }}
                      />
                      <Tooltip
                        formatter={(value) => [
                          `${value} hours`,
                          'Avg Resolution Time',
                        ]}
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: 'none',
                          borderRadius: '6px',
                          color: '#f8fafc',
                        }}
                      />
                      <Bar
                        dataKey="avg"
                        name="Avg Resolution Time"
                        fill="#3b82f6"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Week 1</span>
                  <span>Week 2</span>
                  <span>Week 3</span>
                  <span>Week 4</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-white">
                      Agent Performance
                    </CardTitle>
                    <CardDescription>
                      Ticket resolution metrics by agent
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        handleOpenFilter('Agent Performance Report')
                      }
                    >
                      <FilterIcon className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExport('Agent Performance Report')}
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
                          Agent
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Tickets Resolved
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Avg. Resolution Time
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Satisfaction Score
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Sarah Johnson
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          87
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2.4 hours
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          4.8/5.0
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Michael Chen
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          76
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          3.1 hours
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          4.6/5.0
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Alex Rodriguez
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          92
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2.8 hours
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          4.9/5.0
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Jamie Smith
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          65
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          3.7 hours
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          4.5/5.0
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="sla">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="SLA Compliance"
              value="94.7%"
              change="+2.3%"
              trend="up"
              icon={<CheckCircleIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Response SLA"
              value="98.2%"
              change="+1.5%"
              trend="up"
              icon={<ClockIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Resolution SLA"
              value="91.3%"
              change="+3.7%"
              trend="up"
              icon={<BarChart3Icon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="SLA Breaches"
              value="24"
              change="-8.5%"
              trend="down"
              icon={<AlertTriangleIcon className="h-4 w-4 text-slate-500" />}
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900 dark:text-white">
                  SLA Performance by Priority
                </CardTitle>
                <CardDescription>
                  Compliance rates across different ticket priorities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={slaPerformanceData}
                      layout="vertical"
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        opacity={0.2}
                        horizontal={false}
                      />
                      <XAxis type="number" domain={[80, 100]} />
                      <YAxis dataKey="name" type="category" width={80} />
                      <Tooltip
                        formatter={(value) => [`${value}%`, 'Compliance Rate']}
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: 'none',
                          borderRadius: '6px',
                          color: '#f8fafc',
                        }}
                      />
                      <Bar dataKey="value" name="Compliance Rate">
                        {slaPerformanceData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={SLA_COLORS[index % SLA_COLORS.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Critical (89.5%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      High (92.3%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Medium (96.7%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Low (99.2%)
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900 dark:text-white">
                  SLA Trend Analysis
                </CardTitle>
                <CardDescription>SLA compliance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={slaTrendData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="name" />
                      <YAxis domain={[85, 100]} />
                      <Tooltip
                        formatter={(value) => [`${value}%`, 'Compliance Rate']}
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: 'none',
                          borderRadius: '6px',
                          color: '#f8fafc',
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        name="SLA Compliance"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={{
                          r: 4,
                        }}
                        activeDot={{
                          r: 6,
                        }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-white">
                      Recent SLA Breaches
                    </CardTitle>
                    <CardDescription>
                      Details of SLA violations in the selected period
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenFilter('SLA Breaches Report')}
                    >
                      <FilterIcon className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExport('SLA Breaches Report')}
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
                          Ticket ID
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Priority
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          SLA Type
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Breach Duration
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          TKT-7842
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                            Critical
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Resolution
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          +2h 15m
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Jun 12, 2023
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          TKT-7901
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">
                            High
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Response
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          +45m
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Jun 14, 2023
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          TKT-8024
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">
                            High
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Resolution
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          +1h 30m
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Jun 17, 2023
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          TKT-8102
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                            Medium
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Response
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          +20m
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Jun 20, 2023
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="audit">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Compliance Score"
              value="96.2%"
              change="+1.8%"
              trend="up"
              icon={<ShieldIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Audit Logs"
              value="12,458"
              change="+842"
              trend="up"
              icon={<FileIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Policy Adherence"
              value="98.7%"
              change="+0.5%"
              trend="up"
              icon={<CheckCircleIcon className="h-4 w-4 text-slate-500" />}
            />
            <MetricCard
              title="Action Items"
              value="8"
              change="-3"
              trend="down"
              icon={<AlertTriangleIcon className="h-4 w-4 text-slate-500" />}
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-white">
                      Compliance by Department
                    </CardTitle>
                    <CardDescription>
                      Adherence to policies across departments
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <FilterIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={departmentComplianceData}
                      layout="vertical"
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        opacity={0.2}
                        horizontal={false}
                      />
                      <XAxis type="number" domain={[90, 100]} />
                      <YAxis dataKey="name" type="category" width={80} />
                      <Tooltip
                        formatter={(value) => [`${value}%`, 'Compliance Rate']}
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: 'none',
                          borderRadius: '6px',
                          color: '#f8fafc',
                        }}
                      />
                      <Bar dataKey="value" name="Compliance Rate">
                        {departmentComplianceData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={DEPT_COLORS[index % DEPT_COLORS.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-teal-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      IT (98.2%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Finance (97.5%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-purple-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      HR (96.8%)
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      Operations (95.4%)
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900 dark:text-white">
                  Security Compliance
                </CardTitle>
                <CardDescription>
                  Key security metrics and compliance scores
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Data Protection
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        98%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full dark:bg-slate-700">
                      <div
                        className="h-2 bg-teal-500 rounded-full"
                        style={{
                          width: '98%',
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Access Controls
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        95%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full dark:bg-slate-700">
                      <div
                        className="h-2 bg-teal-500 rounded-full"
                        style={{
                          width: '95%',
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Incident Response
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        97%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full dark:bg-slate-700">
                      <div
                        className="h-2 bg-teal-500 rounded-full"
                        style={{
                          width: '97%',
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        Documentation
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        92%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full dark:bg-slate-700">
                      <div
                        className="h-2 bg-teal-500 rounded-full"
                        style={{
                          width: '92%',
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-slate-900 dark:text-white">
                      Audit Log
                    </CardTitle>
                    <CardDescription>
                      System actions for compliance tracking
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenFilter('Audit Log Report')}
                    >
                      <FilterIcon className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExport('Audit Log Report')}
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
                          Timestamp
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          User
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Action
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          Resource
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-slate-900 dark:text-slate-50">
                          IP Address
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2023-06-21 14:32:45
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          admin@company.com
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          User Created
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          User: john.doe
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          192.168.1.105
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2023-06-21 13:45:12
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          sarah.johnson@company.com
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Permission Changed
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Role: Support Level 2
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          192.168.1.87
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2023-06-21 11:23:05
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          michael.chen@company.com
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Ticket Deleted
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Ticket: TKT-7523
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          192.168.1.92
                        </td>
                      </tr>
                      <tr className="border-b dark:border-slate-700">
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2023-06-21 10:18:37
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          system
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Backup Completed
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Database: Tickets
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          192.168.1.2
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          2023-06-21 09:05:18
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          alex.rodriguez@company.com
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          Settings Changed
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          SLA Policy: Critical
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-700 dark:text-slate-300">
                          192.168.1.110
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      <ExportDialog
        open={exportDialog.open}
        onOpenChange={(open: boolean) =>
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
        title={`Filter ${activeReport}`}
        description="Select the filters to apply to this report"
        filterOptions={filterOptions}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  )
}
// Metric Card Component
interface MetricCardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: React.ReactNode
}

function MetricCard({ title, value, change, trend, icon }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-x-4">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <h3 className="text-2xl font-bold tracking-tight mt-1 text-slate-900 dark:text-slate-50">
              {value}
            </h3>
            <p
              className={`text-xs font-medium mt-1 ${trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
            >
              {change}
            </p>
          </div>
          <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
